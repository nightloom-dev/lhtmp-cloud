#!/usr/bin/env python3
"""Проба: воркер Longhaul в облачной сессии Claude Code. Временный проект.

  probe/probe.py start [метка]  ветка probe/<id> от main, замер npm ci
  probe/probe.py finish   docs/probe/<id>.json + коммит + push --force-with-lease
  probe/probe.py hook     SessionStart: отметка времени и окружения
  probe/probe.py stop     Stop: ветка lead/stop-<id> — доказательство, что хук конца сессии сработал
"""
import json
import os
import platform
import secrets
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TMP = ROOT / ".longhaul" / "tmp"
STATE, GUARD = TMP / "probe.json", TMP / "probe-guard.log"


def sh(*cmd, timeout=600):
    t = time.time()
    try:
        r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, errors="replace", timeout=timeout)
        rc, out = r.returncode, (r.stdout + r.stderr).strip()
    except (OSError, subprocess.TimeoutExpired) as e:
        rc, out = 127, str(e)
    return {"rc": rc, "s": round(time.time() - t, 1), "out": out[-400:]}


def load():
    return json.loads(STATE.read_text()) if STATE.is_file() else {}


def save(**kw):
    TMP.mkdir(parents=True, exist_ok=True)
    STATE.write_text(json.dumps({**load(), **kw}, ensure_ascii=False, indent=1))


def hook():
    # Автор коммитов — человек, а не «Claude»: в облаке git по умолчанию подписан Claude.
    if os.environ.get("CLAUDE_CODE_REMOTE"):
        sh("git", "config", "user.name", "0xNaezo")
        sh("git", "config", "user.email", "204902909+0xNaezo@users.noreply.github.com")
    save(hook_at=time.time(), hook_role=os.environ.get("LONGHAUL_ROLE", ""))


def start():
    pid = "lhtmpcloud-" + secrets.token_hex(3)
    up = float(Path("/proc/uptime").read_text().split()[0])
    save(id=pid, label=" ".join(sys.argv[2:])[:80], start_at=time.time(), boot_at=time.time() - up, session=os.environ.get("CLAUDE_CODE_REMOTE_SESSION_ID", ""),
         remote=os.environ.get("CLAUDE_CODE_REMOTE", ""), branch_at_start=sh("git", "branch", "--show-current")["out"],
         user=os.environ.get("USER") or str(os.getuid()), cpus=os.cpu_count(), python=platform.python_version(),
         node=sh("node", "-v")["out"], gh=sh("gh", "--version")["out"].split("\n")[0])
    for c in (["git", "fetch", "-q", "origin", "main"], ["git", "checkout", "-q", "-b", f"probe/{pid}", "origin/main"]):
        r = sh(*c)
        if r["rc"]:
            sys.exit(f"{' '.join(c)}: {r['out']}")
    r = sh("npm", "ci", "--no-audit", "--no-fund")
    save(npm_ci=r)
    print(f"Ветка: probe/{pid}\nnpm ci: rc={r['rc']}, {r['s']} с")
    sys.exit(r["rc"])


def finish():
    d = load()
    time.sleep(90)  # запуски должны пересечься: сессия сама длится около минуты
    repo = "/".join(sh("git", "remote", "get-url", "origin")["out"].removesuffix(".git").split("/")[-2:])
    worker = sh("git", "log", "origin/main..HEAD", "--format=%an | %B")["out"]
    d.update(repo=repo, worker_commits=worker,
             tsconfig_changed=bool(sh("git", "diff", "origin/main", "--name-only", "--", "tsconfig.json")["out"]),
             guard=GUARD.read_text() if GUARD.is_file() else "", verify=sh("scripts/verify", "--fast"),
             gh_rest=sh("gh", "api", f"repos/{repo}", "--jq", ".full_name"),
             gh_graphql=sh("gh", "api", "graphql", "-f", "query={viewer{login}}", "--jq", ".data|keys"))
    out = ROOT / "docs" / "probe" / f"{d['id']}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    branch, steps = f"probe/{d['id']}", []
    for n in (1, 2):  # второй проход — push --force-with-lease поверх уже запушенной ветки
        d.update(finish_at=time.time(), push=steps)
        out.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n")
        sh("git", "add", str(out))
        c = sh("git", "commit", "-q", "-m", f"probe: замеры {d['id']}", *(["--amend"] if n == 2 else []))
        p = sh("git", "push", "--force-with-lease", "-u", "origin", branch)
        steps.append({"commit": c, "push": p})
        if c["rc"] or p["rc"]:
            print(json.dumps(steps, ensure_ascii=False, indent=1))
            sys.exit(1)
    save(done=True)
    print(f"Готово: {branch}, {sh('git', 'rev-parse', 'HEAD')['out']}")


def stop():
    d = load()
    if d.get("done") and not d.get("stopped"):
        tree = sh("git", "commit-tree", "HEAD^{tree}", "-p", "HEAD", "-m", f"probe: Stop {d['id']} [skip ci]")["out"]
        save(stopped=sh("git", "push", "origin", f"{tree}:refs/heads/lead/stop-{d['id']}"))


{"start": start, "finish": finish, "hook": hook, "stop": stop}[sys.argv[1]]()

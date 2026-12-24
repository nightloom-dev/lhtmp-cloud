#!/bin/sh
# SessionStart (startup|resume|clear|compact): env for bd + lead context pack from files.
# The dispatcher's worker and reviewer (LONGHAUL_ROLE) get only the env: their pack is `hydrate worker|review <id>`.
# A cloud session has no role until `scripts/cloud start` (it prints the pack): nothing here; later the lead's compact
# or resume gives its pack again.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
if [ "$CLAUDE_CODE_REMOTE" = true ]; then
  grep -qs '"role": "lead"' .longhaul/tmp/run.json || exit 0
fi
[ -n "$CLAUDE_ENV_FILE" ] && scripts/hydrate env >> "$CLAUDE_ENV_FILE"
case "$LONGHAUL_ROLE" in worker|reviewer) exit 0 ;; esac
scripts/hydrate lead
exit 0

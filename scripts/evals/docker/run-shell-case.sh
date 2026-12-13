#!/usr/bin/env bash
# Run plugin-eval.mjs inside a Linux container, for eval cases that grant Bash or PowerShell
# (Windows eval refuses them: no sandbox backend). Works from Git Bash, Linux or macOS with Docker running.
# The container gets bubblewrap (needs SYS_ADMIN and no seccomp to make namespaces) and a long-lived token from
# `claude setup-token`, kept outside the repo in ~/.claude/superuser/eval-docker.env as CLAUDE_CODE_OAUTH_TOKEN=<token>.
# Usage: bash scripts/evals/docker/run-shell-case.sh <plugin> --only "^<case>$" --runs 3 --max-cost-usd 3 [more plugin-eval args]
# Results: _to_delete/docker-eval/<plugin>.json · add --keep-temp to keep each run's trace in _to_delete/docker-eval/tmp/run-<time>/
set -euo pipefail
here_dir="$(cd "$(dirname "$0")" && pwd)"
# docker.exe on Windows needs C:/... paths; pwd -W gives them in Git Bash and fails elsewhere
win_path() { (cd "$1" && (pwd -W 2>/dev/null || pwd)); }
HERE="$(win_path "$here_dir")"
REPO="$(win_path "$here_dir/../../..")"
OUT_DIR="$here_dir/../../../_to_delete/docker-eval"
IMAGE=sqt-marketplace-eval-qa
ENV_FILE="${EVAL_DOCKER_ENV:-$HOME/.claude/superuser/eval-docker.env}"
[ -f "$ENV_FILE" ] || { echo "ไม่เจอ $ENV_FILE · รัน claude setup-token แล้วเขียนบรรทัด CLAUDE_CODE_OAUTH_TOKEN=<token> ลงไฟล์นี้" >&2; exit 2; }
# MSYS_NO_PATHCONV below stops Git Bash converting /c/... paths, so convert the token file path here
command -v cygpath >/dev/null && ENV_FILE="$(cygpath -m "$ENV_FILE")"
[ $# -ge 1 ] || { echo "usage: bash $0 <plugin> --only \"^<case>\$\" --runs 3 --max-cost-usd 3" >&2; exit 2; }
plugin="$1"; shift
docker image inspect "$IMAGE" >/dev/null 2>&1 || docker build -t "$IMAGE" "$HERE"
mkdir -p "$OUT_DIR"
# on Linux the container user (node, uid 1000) may differ from the host user who owns the output folder
if [ "$(uname -s)" = Linux ]; then chmod a+rwx "$OUT_DIR"; fi
OUT="$(win_path "$OUT_DIR")"
# --keep-temp: put temp folders (with each run's trace.jsonl) in the output folder, since --rm drops the container's /tmp.
# One folder per call: the test lock in TMPDIR records only a pid, and every container's process is pid 1,
# so a lock left by a killed container in a shared folder looks alive to the next one (lost 1 h, 2026-12-13).
# The lock no longer stops 2 calls at once, and both write /out/<plugin>.json: run one call at a time.
keep_env=()
case " $* " in *" --keep-temp "*) run_tmp="tmp/run-$(date +%Y%m%d-%H%M%S)-$$"; mkdir -p "$OUT_DIR/$run_tmp"; keep_env=(-e "TMPDIR=/out/$run_tmp") ;; esac
MSYS_NO_PATHCONV=1 docker run --rm \
  --security-opt seccomp=unconfined --security-opt apparmor=unconfined --cap-add SYS_ADMIN \
  --env-file "$ENV_FILE" ${keep_env[@]+"${keep_env[@]}"} \
  -v "$REPO:/repo:ro" -v "$OUT:/out" \
  "$IMAGE" \
  node scripts/evals/plugin-eval.mjs "$plugin" --no-probe --allow-installed --json "/out/$plugin.json" "$@"

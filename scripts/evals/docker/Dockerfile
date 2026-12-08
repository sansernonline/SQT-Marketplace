# Linux runner for eval cases that grant a shell (Windows eval refuses them: no sandbox backend)
# Built on first use by run-shell-case.sh as image sqt-marketplace-eval-qa · rebuild to update Claude Code:
# docker build --no-cache -t sqt-marketplace-eval-qa scripts/evals/docker
FROM node:22-bookworm
RUN apt-get update && apt-get install -y --no-install-recommends bubblewrap socat ripgrep git && rm -rf /var/lib/apt/lists/*
RUN npm install -g @anthropic-ai/claude-code
USER node
WORKDIR /repo

#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REMOTE_HOST="root@43.167.216.37"
REMOTE_DIR="/var/www/yuanhaocheng/study"
SSH_OPTS="-o UseKeychain=yes -o BatchMode=yes -o PasswordAuthentication=no -o IdentitiesOnly=yes -i ${HOME}/.ssh/id_ed25519 -o ConnectTimeout=15"

echo "Deploying static files from ${REPO_ROOT} -> ${REMOTE_HOST}:${REMOTE_DIR}/"

rsync -avz --delete \
  --exclude='.git/' \
  --exclude='.agents/' \
  --exclude='scripts/' \
  --exclude='AGENTS.md' \
  --exclude='README.md' \
  --exclude='.gitignore' \
  --exclude='.DS_Store' \
  --exclude='._*' \
  -e "ssh ${SSH_OPTS}" \
  "${REPO_ROOT}/" "${REMOTE_HOST}:${REMOTE_DIR}/"

ssh ${SSH_OPTS} "${REMOTE_HOST}" \
  "chown -R nginx:nginx '${REMOTE_DIR}' && chmod -R u=rwX,go=rX '${REMOTE_DIR}'"

echo "Done. Live site: https://www.yuanhaocheng.top/study/"

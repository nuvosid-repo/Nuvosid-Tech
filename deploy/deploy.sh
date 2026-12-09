#!/usr/bin/env bash
# Deploy the latest code from GitHub to this server.
#   1. On your computer: commit and push to the main branch.
#   2. On the server:    cd ~/Nuvosid-Tech && bash deploy/deploy.sh
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

echo "==> Pulling the latest code"
git pull --ff-only

echo "==> Installing dependencies"
npm ci

echo "==> Building"
npm run build

echo "==> Restarting the app"
pm2 reload ecosystem.config.cjs --update-env
pm2 save

echo "==> Done. Live site is updated."

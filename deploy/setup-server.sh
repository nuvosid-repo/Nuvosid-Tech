#!/usr/bin/env bash
# First-time setup of the Nuvosid Tech website on an Ubuntu 22.04 / 24.04 server
# (AWS Lightsail or EC2). Safe to run again — every step is idempotent.
#
# It is also safe on a server that already hosts other sites (e.g. academy.nuvosid.com):
# it only ADDS its own Nginx site + PM2 app, never removes other sites, never changes an
# existing Node.js install, and runs on its own local port (3100).
#
# Run it from inside the cloned repo:
#   DOMAIN=tech.nuvosid.com EMAIL=you@example.com bash deploy/setup-server.sh
#
#   DOMAIN    the full hostname of this site (e.g. tech.nuvosid.com)
#   EMAIL     for Let's Encrypt expiry notices
#   SKIP_SSL  set to 1 to skip HTTPS (e.g. while DNS is not pointing at this server yet)
#
# Full guide: deploy/README.md
set -euo pipefail

DOMAIN="${DOMAIN:-}"
EMAIL="${EMAIL:-}"
SKIP_SSL="${SKIP_SSL:-0}"
APP_NAME="nuvosid-tech"
PORT=3100          # keep in sync with ecosystem.config.cjs
NODE_MAJOR=22

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$APP_DIR/.env.production.local"

say() { printf '\n\033[1;32m==> %s\033[0m\n' "$*"; }
die() { printf '\n\033[1;31mERROR: %s\033[0m\n' "$*" >&2; exit 1; }

[ -n "$DOMAIN" ] || die "Set DOMAIN, e.g.  DOMAIN=tech.nuvosid.com EMAIL=you@example.com bash deploy/setup-server.sh"
[ "$SKIP_SSL" = "1" ] || [ -n "$EMAIL" ] || die "Set EMAIL (for the HTTPS certificate), or SKIP_SSL=1 to set up HTTPS later."
[ "$(id -u)" -ne 0 ] || die "Run this as your normal user (e.g. ubuntu), not as root — it uses sudo where needed."
[ -f "$APP_DIR/package.json" ] || die "Run this script from inside the cloned project."

# --- 0. Shared-server checks ---------------------------------------------------------
if systemctl is-active --quiet apache2 2>/dev/null; then
  die "Apache is running on this server (probably serving another site).
       This script uses Nginx. Use a separate server, or ask for an Apache config instead."
fi
if ss -ltnp 2>/dev/null | grep -q "127.0.0.1:$PORT " && ! pm2 describe "$APP_NAME" >/dev/null 2>&1; then
  die "Port $PORT is already used by another app. Change the port in ecosystem.config.cjs and PORT in this script."
fi

# --- 1. Swap: `next build` needs more than 1 GB of RAM on small instances -------------
if ! swapon --show | grep -q .; then
  say "Adding 2 GB swap"
  sudo fallocate -l 2G /swapfile
  sudo chmod 600 /swapfile
  sudo mkswap /swapfile
  sudo swapon /swapfile
  grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab >/dev/null
fi

# --- 2. System packages (already-installed ones are left as they are) -----------------
say "Installing Nginx, Git and Certbot"
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y nginx git curl ca-certificates certbot python3-certbot-nginx

# --- 3. Node.js (Next.js 16 needs >= 20.9) --------------------------------------------
if ! command -v node >/dev/null; then
  say "Installing Node.js $NODE_MAJOR"
  curl -fsSL "https://deb.nodesource.com/setup_${NODE_MAJOR}.x" | sudo -E bash -
  sudo apt-get install -y nodejs
elif ! node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>20||(a===20&&b>=9)?0:1)'; then
  die "Node.js $(node -v) is installed, but this site needs Node 20.9 or newer.
       Other apps on this server may depend on it, so it was NOT changed automatically.
       Upgrade it yourself (or use nvm), then run this script again."
fi
command -v pm2 >/dev/null || { say "Installing PM2"; sudo npm install -g pm2; }

# --- 4. Environment file (email secrets) ---------------------------------------------
if [ ! -f "$ENV_FILE" ]; then
  say "Creating $ENV_FILE"
  cp "$APP_DIR/.env.example" "$ENV_FILE"
  chmod 600 "$ENV_FILE"
fi
if ! grep -q '^NEXT_PUBLIC_SITE_URL=' "$ENV_FILE"; then
  echo "NEXT_PUBLIC_SITE_URL=https://$DOMAIN" >> "$ENV_FILE"
fi
if ! grep -qE '^SMTP_PASS=.+' "$ENV_FILE"; then
  die "Add the Gmail App Password to $ENV_FILE first:
       nano $ENV_FILE      (fill in SMTP_PASS=..., save with Ctrl+O, exit with Ctrl+X)
     then run this script again."
fi

# --- 5. Build and start the app ------------------------------------------------------
cd "$APP_DIR"
say "Installing dependencies"
npm ci
say "Building the website (takes a few minutes on small servers)"
npm run build

say "Starting the app with PM2"
if pm2 describe "$APP_NAME" >/dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --update-env
else
  pm2 start ecosystem.config.cjs
fi
pm2 save
# Start PM2 (and the site) automatically after a server reboot
sudo env PATH="$PATH" "$(command -v pm2)" startup systemd -u "$USER" --hp "$HOME" >/dev/null

# --- 6. Nginx (adds only this site; other sites are not touched) ---------------------
say "Configuring Nginx for $DOMAIN"
NGINX_SITE="/etc/nginx/sites-available/$APP_NAME"
# Written only once, so HTTPS settings Certbot adds later are kept on re-runs.
if [ ! -f "$NGINX_SITE" ] || ! grep -q "server_name $DOMAIN;" "$NGINX_SITE"; then
  sed -e "s/__DOMAIN__/$DOMAIN/g" -e "s/__PORT__/$PORT/g" "$APP_DIR/deploy/nginx.conf.template" \
    | sudo tee "$NGINX_SITE" >/dev/null
fi
sudo ln -sf "$NGINX_SITE" "/etc/nginx/sites-enabled/$APP_NAME"
sudo nginx -t
sudo systemctl reload nginx

# --- 7. HTTPS ------------------------------------------------------------------------
if [ "$SKIP_SSL" = "1" ]; then
  say "Skipped HTTPS. When DNS points here, run:  DOMAIN=$DOMAIN EMAIL=you@example.com bash deploy/setup-server.sh"
else
  say "Requesting HTTPS certificate for $DOMAIN"
  sudo certbot --nginx -d "$DOMAIN" \
    --non-interactive --agree-tos -m "$EMAIL" --redirect --keep-until-expiring
fi

say "Done! Visit https://$DOMAIN"
echo "Logs:    pm2 logs $APP_NAME"
echo "Update:  bash deploy/deploy.sh"

# Deploying to tech.nuvosid.com (AWS Lightsail / EC2)

The site runs as a normal Node.js app (`next start`, kept alive by PM2) behind Nginx,
with a free Let's Encrypt HTTPS certificate. `nuvosid.com` and `academy.nuvosid.com`
are not affected — we only add a new `tech` subdomain.

```
browser ──https──> Nginx (:443, tech.nuvosid.com) ──> Next.js (127.0.0.1:3100, PM2)
```

---

## Step 0 — Push the code to GitHub (on your computer)

```bash
git add -A
git commit -m "Ready for deployment"
git push origin main
```

`.env.local` (your Gmail App Password) is git-ignored and is **never** pushed.

---

## Step 1 — Choose the server

**Option A: the same server as academy.nuvosid.com** (cheapest)
Fine as long as it has **≥ 2 GB RAM** and uses **Nginx** (not Apache). The setup
script only adds its own Nginx site and PM2 app on port 3100; it does not remove
or change the academy site, and does not upgrade an existing Node.js.

**Option B: a new server**
- **Lightsail:** Create instance → Linux/Unix → OS only → **Ubuntu 24.04 LTS** →
  plan with **2 GB RAM**. Then *Networking* → create a **Static IP** and attach it,
  and in *IPv4 Firewall* allow **HTTPS (443)** (SSH 22 and HTTP 80 are open by default).
- **EC2:** Launch instance → **Ubuntu 24.04** → `t3.small` (2 GB) → Security group:
  allow **22, 80, 443**. Then *Elastic IPs* → allocate → associate with the instance.

Note the server's **public IP**.

---

## Step 2 — DNS: point `tech` at the server

Where the DNS of nuvosid.com is managed (GoDaddy / Hostinger / Cloudflare /
Route 53 …), **add one record** — don't change nameservers or the existing
`@`, `www` or `academy` records:

| Type | Name / Host | Value             | TTL     |
|------|-------------|-------------------|---------|
| A    | `tech`      | *server public IP* | 600 / Auto |

If you use Cloudflare, set it to **DNS only (grey cloud)** until HTTPS is working.

Check it (takes 5–30 min): `nslookup tech.nuvosid.com` should show your IP.

---

## Step 3 — Connect to the server

Lightsail: the **Connect using SSH** button in the browser. Or from your computer:

```bash
ssh -i path/to/key.pem ubuntu@SERVER_IP
```

---

## Step 4 — Get the code

```bash
cd ~
git clone https://github.com/nuvosid-repo/Nuvosid-Tech.git
cd Nuvosid-Tech
```

---

## Step 5 — Run the setup script

```bash
DOMAIN=tech.nuvosid.com EMAIL=nuvosid.tech@gmail.com bash deploy/setup-server.sh
```

The **first run stops** and asks for the Gmail App Password:

```bash
nano .env.production.local
#   SMTP_PASS=your-16-char-app-password      (Ctrl+O, Enter, Ctrl+X)
```

Then run the same command again. It installs Nginx/Node/PM2 (if missing), builds the
site, starts it with PM2, configures Nginx and gets the HTTPS certificate.

If DNS isn't ready yet, add `SKIP_SSL=1` and run it again without it later.

Open **https://tech.nuvosid.com** 🎉 — and test the Contact form once.

---

## Updating the live site later

```bash
# on your computer
git add -A && git commit -m "Update" && git push

# on the server
cd ~/Nuvosid-Tech && bash deploy/deploy.sh
```

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Site down / 502 Bad Gateway | `pm2 status`, `pm2 logs nuvosid-tech --lines 100` |
| Nginx error | `sudo nginx -t`, `sudo tail -50 /var/log/nginx/error.log` |
| Certbot fails | DNS not pointing here yet, or port 80/443 closed in the firewall |
| Forms give an error | Check `SMTP_PASS` in `.env.production.local`, then `pm2 reload ecosystem.config.cjs --update-env` |
| Resume upload "413" | Nginx `client_max_body_size` (already 10m in our config) |
| Build killed / out of memory | Use a 2 GB instance; the script adds 2 GB swap automatically |
| "Node 20.9 or newer" error | The server's existing Node is too old — upgrade it (check academy still works) |
| Certificate renewal | Automatic. Test: `sudo certbot renew --dry-run` |
| After a reboot | Comes back automatically (`pm2 startup` + `pm2 save`) |

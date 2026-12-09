// PM2 process file for the AWS (EC2 / Lightsail) server — see deploy/README.md.
// Start:   pm2 start ecosystem.config.cjs
// Reload:  pm2 reload ecosystem.config.cjs --update-env
module.exports = {
  apps: [
    {
      name: "nuvosid-tech",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      // Localhost only (the public reaches the site through Nginx), on its own port so it
      // can share a server with other apps. Keep in sync with PORT in deploy/setup-server.sh.
      args: "start -H 127.0.0.1 -p 3100",
      exec_mode: "fork",
      instances: 1,
      env: {
        NODE_ENV: "production",
        // Keeps image optimisation (sharp) memory in check on glibc Linux
        MALLOC_ARENA_MAX: "2",
      },
      max_memory_restart: "700M",
      // Let Next.js finish in-flight requests (e.g. a form email being sent) on restart
      kill_timeout: 15000,
      time: true,
    },
  ],
};

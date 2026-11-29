# Namrata & Nikhil – Wedding Invitation

The Next.js app serves the supplied wedding invitation HTML unchanged, preserving its original wording, embedded artwork, styling, and animations.

## Run locally on Windows

```bash
npm.cmd install
```

In PowerShell, put the working Node.js installation first in `PATH`, then start Next.js:

```powershell
$env:Path = "C:\nvm4w\nodejs;$env:Path"
npm.cmd run dev
```

Open the local URL printed by Next.js. To create and start a production build:

```powershell
npm.cmd run build
npm.cmd run start
```

The supplied invitation HTML is served with a 30-day browser cache policy.

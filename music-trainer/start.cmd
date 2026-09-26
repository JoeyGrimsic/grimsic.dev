@echo off
rem Music Trainer - double-click to start the site (opens your browser).
cd /d "%~dp0"
where node >nul 2>&1
if %errorlevel%==0 (
  node scripts\serve.js %*
  goto :end
)
where python >nul 2>&1
if %errorlevel%==0 (
  echo Node.js not found, using Python instead. Open http://localhost:8123/ if the browser does not appear.
  start "" http://localhost:8123/
  python -m http.server 8123 --bind 127.0.0.1
  goto :end
)
echo Neither Node.js nor Python was found. Install Node.js from https://nodejs.org and run this script again,
echo or serve this folder with any static web server and open index.html.
pause
:end

#!/usr/bin/env node
/* Tiny static server for Music Trainer — no dependencies.
   Usage: node scripts/serve.js [--port 8123] [--no-open]
   Serves the project folder and opens the site in your default browser. */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const portArg = args.indexOf('--port');
let port = portArg >= 0 ? parseInt(args[portArg + 1], 10) : parseInt(process.env.PORT || '8123', 10);
const shouldOpen = args.indexOf('--no-open') < 0;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mid': 'audio/midi',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.map': 'application/json'
};

function send(res, status, body, type) {
  res.writeHead(status, { 'Content-Type': type || 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' });
  res.end(body);
}

const server = http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch (e) { return send(res, 400, 'Bad request'); }
  if (urlPath === '/') urlPath = '/index.html';
  const file = path.normalize(path.join(root, urlPath));
  if (!file.startsWith(root) || file.includes(path.sep + 'node_modules' + path.sep)) return send(res, 403, 'Forbidden');
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) return send(res, 404, 'Not found: ' + urlPath);
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': stat.size, 'Cache-Control': 'no-cache' });
    fs.createReadStream(file).pipe(res);
  });
});

function openBrowser(url) {
  const cmd = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd, () => { /* if it fails the URL is printed anyway */ });
}

function listen(p, attempt) {
  server.once('error', err => {
    if (err.code === 'EADDRINUSE' && attempt < 10) { listen(p + 1, attempt + 1); return; }
    console.error('Could not start server:', err.message);
    process.exit(1);
  });
  server.listen(p, '127.0.0.1', () => {
    const url = `http://localhost:${p}/`;
    console.log('');
    console.log('  Music Trainer is running at  ' + url);
    console.log('  Press Ctrl+C to stop.');
    console.log('');
    if (shouldOpen) openBrowser(url);
  });
}

listen(port, 0);

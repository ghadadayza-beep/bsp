'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const SECRET_FILE = path.join(__dirname, '..', 'data', 'secret');
const TTL = 8 * 60 * 60 * 1000;
const WINDOW = 10 * 60 * 1000;
const MAX_TRIES = 8;

const tries = new Map();

function secret() {
  const env = String(process.env.ADMIN_PASSWORD || process.env.BPOST_SECRET || process.env.TELEGRAM_BOT_TOKEN || '');
  if (env) return crypto.createHmac('sha256', env).update('bpost-panel').digest('hex');
  try { const s = fs.readFileSync(SECRET_FILE, 'utf8').trim(); if (s) return s; } catch (e) {}
  const s = crypto.randomBytes(24).toString('hex');
  try { fs.mkdirSync(path.dirname(SECRET_FILE), { recursive: true }); fs.writeFileSync(SECRET_FILE, s); } catch (e) {}
  return s;
}

function secretMode() { return (process.env.BPOST_SECRET ? 'BPOST_SECRET' : process.env.ADMIN_PASSWORD ? 'ADMIN_PASSWORD' : 'aucune'); }
function password() { return String(process.env.ADMIN_PASSWORD || '12345'); }
function sign(exp) { return crypto.createHmac('sha256', secret()).update(String(exp)).digest('hex').slice(0, 32); }

function cookie() {
  const exp = Date.now() + TTL;
  return 'bp_sid=' + exp + '.' + sign(exp) + '; Path=/; HttpOnly; SameSite=Lax; Max-Age=' + Math.floor(TTL / 1000);
}
function clearCookie() { return 'bp_sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'; }

function isAuthed(req) {
  const m = /(?:^|;\s*)bp_sid=(\d+)\.([a-f0-9]+)/.exec(String(req.headers.cookie || ''));
  if (!m) return false;
  if (Number(m[1]) < Date.now()) return false;
  return m[2] === sign(m[1]);
}

function ip(req) {
  const f = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return f || (req.socket && req.socket.remoteAddress) || 'x';
}
function tooMany(req) {
  const e = tries.get(ip(req));
  if (!e) return false;
  if (Date.now() - e.at > WINDOW) { tries.delete(ip(req)); return false; }
  return e.count >= MAX_TRIES;
}
function fail(req) {
  const k = ip(req);
  const e = tries.get(k) || { count: 0, at: Date.now() };
  if (Date.now() - e.at > WINDOW) { e.count = 0; e.at = Date.now(); }
  e.count += 1;
  tries.set(k, e);
}
function relax(req) { tries.delete(ip(req)); }
function check(input) { return String(input || '') === password(); }

function isAdminChat(id) {
  return String(process.env.ADMIN_CHAT_IDS || process.env.TELEGRAM_CHAT_ID || '')
    .split(',').map(function (s) { return s.trim(); }).filter(Boolean).indexOf(String(id)) >= 0;
}

module.exports = {
  cookie: cookie, clearCookie: clearCookie, isAuthed: isAuthed, ip: ip,
  tooMany: tooMany, fail: fail, relax: relax, check: check, isAdminChat: isAdminChat, password: password, secretMode: secretMode
};
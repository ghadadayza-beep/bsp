'use strict';
// Stockage partage optionnel (Upstash REST). Sans variables, tout retombe sur fichier.
const URL_BASE = String(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/$/, '');
const TOKEN = String(process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '');

function enabled() { return Boolean(URL_BASE && TOKEN); }

async function cmd(args) {
  if (!enabled()) return null;
  try {
    const res = await fetch(URL_BASE, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify(args)
    });
    if (!res.ok) return null;
    const j = await res.json();
    return j ? j.result : null;
  } catch (e) { return null; }
}

async function get(key) { return cmd(['GET', key]); }
async function set(key, value, ttlSec) {
  return ttlSec ? cmd(['SET', key, value, 'EX', String(ttlSec)]) : cmd(['SET', key, value]);
}
async function del(key) { return cmd(['DEL', key]); }

module.exports = { enabled: enabled, get: get, set: set, del: del };
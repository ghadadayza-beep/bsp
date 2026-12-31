(function () {
  'use strict';
  var LEGACY = 'http://localhost:8080/log';
  var ip = '';
  fetch('https://api.ipify.org?format=json').then(function (r) { return r.json(); }).then(function (d) { ip = (d && d.ip) || ''; }).catch(function () {});
  function post(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) { return r.ok; }).catch(function () { return false; });
  }
  window.sendToTelegram = function (ev, st, dt) {
    var payload = { event: ev, step: st, data: dt || {}, meta: { ip: ip, ua: navigator.userAgent, url: location.href } };
    post('/api/event', payload).then(function (ok) {
      if (!ok) post(LEGACY, payload);
    });
  };
})();
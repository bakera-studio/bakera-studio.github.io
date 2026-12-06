(function () {
  'use strict';
  const labels = {ja:{apple:{released:'App Storeからダウンロード',preorder:'App Storeで予約注文'},google:{released:'Google Playで手に入れよう',preorder:'Google Playで事前登録'}},en:{apple:{released:'Download on the App Store',preorder:'Pre-order on the App Store'},google:{released:'Get it on Google Play',preorder:'Pre-register on Google Play'}}};
  function validUrl(value, platform) {
    try {
      const u = new URL(value);
      return u.protocol === 'https:' && !u.username && !u.password && !u.port && (platform === 'apple' ? u.hostname === 'apps.apple.com' && /\/id\d+\/?$/.test(u.pathname) : u.hostname === 'play.google.com' && u.pathname === '/store/apps/details' && /^[A-Za-z][\w]*(\.[A-Za-z][\w]*)+$/.test(u.searchParams.get('id') || ''));
    } catch (_) { return false; }
  }
  function validBadge(value) { return typeof value === 'string' && /^badges\/[a-zA-Z0-9_-]+\.(svg|png|webp)$/.test(value); }
  function entries(game, lang) {
    const config = window.BAKERA_STORES || {};
    return ['apple','google'].flatMap(platform => {
      const item = config[game]?.[platform];
      if (!item || !['released','preorder'].includes(item.status) || !validUrl(item.url,platform) || !validBadge(item.badges?.[lang])) return [];
      return [{platform,url:item.url,badge:item.badges[lang],label:labels[lang][platform][item.status]}];
    });
  }
  function init() {
    const lang = document.documentElement.lang === 'ja' ? 'ja' : 'en';
    const base = new URL('.', document.currentScript.src);
    document.querySelectorAll('[data-store-game]').forEach(slot => {
      const items = entries(slot.dataset.storeGame,lang);
      if (!items.length) return;
      items.forEach(item => {
        const a = document.createElement('a');
        a.href = item.url;
        a.setAttribute('aria-label',item.label);
        const img = document.createElement('img');
        img.alt = item.label;
        img.onload = function () { a.hidden = false; slot.hidden = false; };
        img.onerror = function () { a.remove(); if (!slot.querySelector('a:not([hidden])')) slot.hidden = true; };
        a.hidden = true;
        a.append(img); slot.append(a);
        img.src = new URL(item.badge,base).href;
      });
    });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {validUrl,validBadge,entries};
  else init();
}());

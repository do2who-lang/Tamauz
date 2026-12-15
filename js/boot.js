/* تطبيق إعدادات العرض والوصول قبل الرسم لمنع الوميض */
(function () {
  var SETTINGS_KEY = 'tamayuz_display_settings_v1';
  var LEGACY_THEME_KEY = 'tamayuz_theme';
  var s = { theme: 'system', font: 'md', contrast: false, reduce: false };
  try {
    var raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        s.theme = parsed.theme || s.theme;
        s.font = parsed.font || s.font;
        s.contrast = !!parsed.contrast;
        s.reduce = !!parsed.reduce;
      }
    } else {
      var legacy = localStorage.getItem(LEGACY_THEME_KEY);
      if (legacy === 'dark' || legacy === 'light') s.theme = legacy;
    }
  } catch (e) {}

  var resolved = s.theme;
  if (resolved === 'system') {
    resolved = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  var root = document.documentElement;
  if (resolved === 'dark') root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  root.setAttribute('data-font', s.font || 'md');
  root.classList.toggle('hc', !!s.contrast);
  root.classList.toggle('reduce', !!s.reduce);
  window.__TAMAYUZ_DISPLAY__ = s;
})();

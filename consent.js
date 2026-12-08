(function () {
  var KEY = 'bm_cookie_consent';
  var YM_ID = 106247423;
  var GA_ID = 'G-NM6KHLWDDX';
  var loaded = false;

  function readChoice() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function writeChoice(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (e) {}
  }

  function loadYandex() {
    if (window.__bmYm) return;
    window.__bmYm = true;
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) return; }
      k = e.createElement(t);
      a = e.getElementsByTagName(t)[0];
      k.async = 1;
      k.src = r;
      a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js?id=' + YM_ID, 'ym');
    ym(YM_ID, 'init', {
      ssr: true,
      webvisor: true,
      clickmap: true,
      ecommerce: 'dataLayer',
      accurateTrackBounce: true,
      trackLinks: true
    });
  }

  function loadGoogle() {
    if (window.__bmGa) return;
    window.__bmGa = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);
  }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    loadYandex();
    loadGoogle();
  }

  function clearAnalyticsCookies() {
    var names = ['_ga', '_gid', '_gat', '_ga_NM6KHLWDDX', '_ym_uid', '_ym_d', '_ym_isad', '_ym_visorc', '_ym_synced', 'ymex'];
    var host = location.hostname;
    var domains = ['', host, '.' + host];
    names.forEach(function (name) {
      domains.forEach(function (domain) {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
      });
    });
  }

  function removeBanner() {
    var banner = document.getElementById('bm-cookie');
    if (banner) banner.remove();
    document.body.style.paddingBottom = '';
  }

  function updateStatus() {
    var node = document.getElementById('cookie-status');
    if (!node) return;
    var choice = readChoice();
    if (choice === 'granted') node.textContent = 'Сейчас аналитика включена.';
    else if (choice === 'denied') node.textContent = 'Сейчас аналитика выключена.';
    else node.textContent = 'Вы ещё не выбирали. Счётчики не запущены.';
  }

  function apply(value) {
    writeChoice(value);
    removeBanner();
    if (value === 'granted') loadAnalytics();
    else clearAnalyticsCookies();
    updateStatus();
  }

  function showBanner() {
    if (document.getElementById('bm-cookie')) return;
    var banner = document.createElement('div');
    banner.id = 'bm-cookie';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Согласие на cookie');
    banner.innerHTML =
      '<div class="bm-cookie-card">' +
        '<p><strong>Cookie для статистики.</strong> Яндекс.Метрика и Google Analytics включатся, если вы согласны. ' +
        '<a href="/cookies.html">Подробнее</a></p>' +
        '<div class="bm-cookie-actions">' +
          '<button type="button" class="bm-cookie-ok" data-cookie-choice="granted">Принять</button>' +
          '<button type="button" class="bm-cookie-no" data-cookie-choice="denied">Только необходимые</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(banner);
    document.body.style.paddingBottom = window.innerWidth <= 640 ? '84px' : '24px';
  }

  var style = document.createElement('style');
  style.textContent =
    '#bm-cookie{position:fixed;right:20px;bottom:16px;width:calc(100% - 40px);max-width:420px;z-index:80;background:linear-gradient(135deg,#4338ca,#6d28d9);border:1px solid rgba(255,255,255,.18);border-top:3px solid #facc15;border-radius:14px;box-shadow:0 16px 36px rgba(67,56,202,.4)}' +
    '.bm-cookie-card{padding:12px 16px;display:flex;flex-direction:column;gap:10px;color:#fff}' +
    '#bm-cookie p,#bm-cookie strong{margin:0;color:#fff !important;-webkit-text-fill-color:#fff;font:13px/1.38 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif}' +
    '#bm-cookie a{color:#fde68a !important;-webkit-text-fill-color:#fde68a;font-weight:700}' +
    '.bm-cookie-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}' +
    '#bm-cookie .bm-cookie-ok{background:#facc15 !important;color:#1e1b4b !important;-webkit-text-fill-color:#1e1b4b;border:0;border-radius:9px;padding:8px 16px;font:700 13px/1 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif;cursor:pointer;box-shadow:0 4px 12px rgba(250,204,21,.35)}' +
    '#bm-cookie .bm-cookie-no{background:transparent !important;color:#fff !important;-webkit-text-fill-color:#fff;border:0;padding:6px 4px;font:600 12px/1 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif;cursor:pointer;text-decoration:underline}' +
    '@media(max-width:640px){#bm-cookie{left:8px;right:8px;bottom:8px;width:calc(100% - 16px);max-width:none;border-radius:12px}.bm-cookie-card{padding:10px 12px;gap:8px}#bm-cookie p,#bm-cookie strong{font-size:12px !important;line-height:1.3 !important}.bm-cookie-actions{width:100%;justify-content:space-between}.bm-cookie-ok{padding:8px 14px;font-size:12.5px !important}}';
  document.head.appendChild(style);

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var button = target.closest('[data-cookie-choice]');
    if (!button) return;
    apply(button.getAttribute('data-cookie-choice'));
  });

  var choice = readChoice();
  if (choice === 'granted') loadAnalytics();
  else if (choice !== 'denied') showBanner();
  updateStatus();
})();

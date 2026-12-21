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
    else node.textContent = 'Сейчас аналитика включена (вы можете отключить её ниже).';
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
        '<p><strong>Мы используем cookie</strong> (Яндекс.Метрика и GA) для статистики сайта. ' +
        '<a href="/cookies.html">Подробнее</a></p>' +
        '<div class="bm-cookie-actions">' +
          '<button type="button" class="bm-cookie-ok" data-cookie-choice="granted">Понятно</button>' +
          '<button type="button" class="bm-cookie-no" data-cookie-choice="denied">Отключить</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(banner);
    document.body.style.paddingBottom = window.innerWidth <= 640 ? '84px' : '24px';
  }

  var style = document.createElement('style');
  style.textContent =
    '#bm-cookie{position:fixed;right:20px;bottom:16px;width:calc(100% - 40px);max-width:360px;z-index:80;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(15,23,42,.09);border-radius:14px;box-shadow:0 12px 32px rgba(15,23,42,.10)}' +
    '.bm-cookie-card{padding:12px 15px;display:flex;flex-direction:column;gap:10px;color:#334155}' +
    '#bm-cookie p,#bm-cookie strong{margin:0;color:#475569 !important;-webkit-text-fill-color:#475569;font:12.5px/1.45 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif}' +
    '#bm-cookie strong{color:#0f172a !important;-webkit-text-fill-color:#0f172a;font-weight:600}' +
    '#bm-cookie a{color:#4f46e5 !important;-webkit-text-fill-color:#4f46e5;font-weight:600;text-decoration:underline;text-underline-offset:2px}' +
    '.bm-cookie-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}' +
    '#bm-cookie .bm-cookie-ok{background:#4f46e5 !important;color:#ffffff !important;-webkit-text-fill-color:#ffffff;border:0;border-radius:8px;padding:7px 14px;font:600 12.5px/1 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif;cursor:pointer;transition:background .15s}' +
    '#bm-cookie .bm-cookie-ok:hover{background:#4338ca !important}' +
    '#bm-cookie .bm-cookie-no{background:transparent !important;color:#64748b !important;-webkit-text-fill-color:#64748b;border:0;padding:6px 4px;font:500 12px/1 Inter,system-ui,Segoe UI,Roboto,Arial,sans-serif;cursor:pointer;text-decoration:none}' +
    '#bm-cookie .bm-cookie-no:hover{color:#0f172a !important;-webkit-text-fill-color:#0f172a}' +
    '@media(max-width:640px){#bm-cookie{left:8px;right:8px;bottom:8px;width:calc(100% - 16px);max-width:none;border-radius:12px}.bm-cookie-card{padding:10px 12px;gap:8px}#bm-cookie p,#bm-cookie strong{font-size:12px !important;line-height:1.35 !important}.bm-cookie-actions{width:100%;justify-content:space-between}.bm-cookie-ok{padding:7px 14px;font-size:12px !important}}';
  document.head.appendChild(style);

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var button = target.closest('[data-cookie-choice]');
    if (!button) return;
    apply(button.getAttribute('data-cookie-choice'));
  });

  var choice = readChoice();
  if (choice !== 'denied') loadAnalytics();
  if (!choice) showBanner();
  updateStatus();
})();

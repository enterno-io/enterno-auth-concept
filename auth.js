/* enterno.io — концепт входа и регистрации: поведение прототипа.
   Никаких сетевых запросов: отправка форм имитируется, данные не уходят. */
(function () {
  'use strict';

  var LANG = document.documentElement.lang === 'en' ? 'en' : 'ru';
  var T = {
    ru: {
      titles: {
        register: 'Регистрация — Enterno.io',
        login: 'Вход — Enterno.io',
        'check-email': 'Проверьте почту — Enterno.io',
        reset: 'Восстановление пароля — Enterno.io',
        'reset-sent': 'Ссылка отправлена — Enterno.io',
        '2fa': 'Код подтверждения — Enterno.io',
        'signed-in': 'Вход выполнен — Enterno.io'
      },
      pvTitle: { register: 'Все, от чего зависит выручка сайта, — в одном кабинете', login: 'Мониторы работали, пока вас не было' },
      pvSub: {
        register: 'Сбой, просроченный сертификат, дыра в защите, просадка в поиске: Enterno замечает это раньше клиентов и сразу пишет вам.',
        login: 'Проверки шли круглосуточно. Войдите: история сбоев, отчеты и оповещения ждут в кабинете.'
      },
      placeholderSite: 'example.ru',
      emailEmpty: 'Укажите почту — на нее придет ссылка для подтверждения.',
      emailBad: 'Похоже, в адресе ошибка. Нужен вид name@example.ru.',
      pwEmpty: 'Придумайте пароль не короче 8 символов.',
      pwShort: 'Пароль короче 8 символов.',
      consents: 'Отметьте два обязательных согласия — без них мы не можем создать аккаунт.',
      suggest: 'Возможно, вы имели в виду ',
      fix: 'Исправить',
      strength: ['', 'Слабый пароль', 'Средний пароль', 'Надежный пароль', 'Очень надежный пароль'],
      pwHint: 'Минимум 8 символов: заглавная A–Z, цифра и спецсимвол.',
      pwRules: 'Добавьте в пароль: ', ruUpper: 'заглавную латинскую букву', ruDigit: 'цифру', ruSym: 'спецсимвол (!, #, % и т. п.)',
      show: 'Показать пароль', hide: 'Скрыть пароль',
      busyReg: 'Создаем аккаунт…', busyLogin: 'Входим…', busyReset: 'Отправляем…', busySocial: 'Переходим в ',
      loginFail: 'Неверная почта или пароль. Проверьте раскладку клавиатуры или войдите по ссылке из письма.',
      busyPasskey: 'Подтвердите на устройстве…', busyTfa: 'Проверяем…', busyCreate: 'Подтвердите на устройстве…',
      pkUnsupported: 'Этот браузер не умеет входить по passkey. Войдите по почте и паролю или по ссылке из письма.',
      tfaEmpty: 'Введите 6 цифр из приложения.',
      tfaShort: 'В коде 6 цифр, сейчас меньше.',
      tfaWrong: 'Код не подошел. Осталось попыток: ',
      tfaWrongTail: '. Если ошибка повторяется, проверьте время на телефоне: код зависит от часов.',
      tfaLocked: 'Слишком много неверных кодов. Вход по коду закрыт на 30 минут, на почту ушла ссылка для восстановления доступа.',
      backupEmpty: 'Введите резервный код.',
      backupBad: 'Резервный код: 8 латинских букв и цифр, например k7mq2xnp.',
      toBackup: 'Нет доступа к приложению? Введите резервный код',
      toTotp: 'Вернуться к коду из приложения',
      siPasskey: 'Вы вошли по passkey: пароль и код не понадобились. В рабочем продукте здесь сразу откроется дашборд.',
      siTrusted: 'Это устройство доверенное, поэтому код из приложения не спрашивали. В рабочем продукте здесь откроется дашборд.',
      siDefault: 'В рабочем продукте здесь сразу откроется дашборд. Это прототип, данные никуда не отправлены.',
      ceRegister: 'Мы отправили ссылку для подтверждения на ',
      ceMagic: 'Мы отправили ссылку для входа на ',
      ceTail: '. Перейдите по ней, чтобы включить уведомления.',
      ceTailMagic: '. Перейдите по ней с этого устройства — пароль не понадобится.',
      resendIn: 'Отправить еще раз через ', resend: 'Отправить еще раз', resent: 'Письмо отправлено повторно.',
      step2site: 'Добавьте первый сайт, например ', step2siteTail: ', — проверка займет меньше минуты',
      step2none: 'Добавьте первый сайт — проверка займет меньше минуты',
      magicNeedsEmail: 'Укажите почту — пришлем на нее ссылку для входа.',
      bars: 'История доступности за 45 дней: 43 дня без сбоев, 1 день с замедлением, 1 день со сбоем'
    },
    en: {
      titles: {
        register: 'Sign up — Enterno.io',
        login: 'Log in — Enterno.io',
        'check-email': 'Check your email — Enterno.io',
        reset: 'Reset password — Enterno.io',
        'reset-sent': 'Link sent — Enterno.io',
        '2fa': 'Verification code — Enterno.io',
        'signed-in': 'Logged in — Enterno.io'
      },
      pvTitle: { register: 'Everything your site\u2019s revenue depends on, in one place', login: 'Your monitors kept working while you were away' },
      pvSub: {
        register: 'Downtime, an expired certificate, a security gap, a drop in search: Enterno spots it before your customers do and tells you right away.',
        login: 'Checks ran around the clock. Log in to see outage history, reports and alerts.'
      },
      placeholderSite: 'example.com',
      emailEmpty: 'Enter your email — we will send a confirmation link there.',
      emailBad: 'This address looks mistyped. It should look like name@example.com.',
      pwEmpty: 'Choose a password of at least 8 characters.',
      pwShort: 'The password is shorter than 8 characters.',
      consents: 'Tick both required boxes — we cannot create an account without them.',
      suggest: 'Did you mean ',
      fix: 'Fix it',
      strength: ['', 'Weak password', 'Fair password', 'Strong password', 'Very strong password'],
      pwHint: '8+ characters with an uppercase letter, a digit and a symbol.',
      pwRules: 'Add to your password: ', ruUpper: 'an uppercase letter (A-Z)', ruDigit: 'a digit', ruSym: 'a symbol (!, #, % etc.)',
      show: 'Show password', hide: 'Hide password',
      busyReg: 'Creating your account…', busyLogin: 'Logging in…', busyReset: 'Sending…', busySocial: 'Opening ',
      loginFail: 'Wrong email or password. Check your keyboard layout, or log in with a link sent to your email.',
      busyPasskey: 'Confirm on your device…', busyTfa: 'Checking…', busyCreate: 'Confirm on your device…',
      pkUnsupported: 'This browser cannot use passkeys. Log in with email and password, or with an email link.',
      tfaEmpty: 'Enter the 6 digits from your app.',
      tfaShort: 'The code has 6 digits, this is fewer.',
      tfaWrong: 'That code did not work. Attempts left: ',
      tfaWrongTail: '. If it keeps failing, check the time on your phone: codes depend on the clock.',
      tfaLocked: 'Too many wrong codes. Code login is locked for 30 minutes, and we emailed you a recovery link.',
      backupEmpty: 'Enter a backup code.',
      backupBad: 'A backup code is 8 letters and digits, for example k7mq2xnp.',
      toBackup: 'No access to the app? Use a backup code',
      toTotp: 'Back to the authenticator code',
      siPasskey: 'You logged in with a passkey: no password, no code. The real product opens your dashboard here.',
      siTrusted: 'This device is trusted, so we skipped the authenticator code. The real product opens your dashboard here.',
      siDefault: 'The real product opens your dashboard here. This is a prototype, nothing was sent anywhere.',
      ceRegister: 'We sent a confirmation link to ',
      ceMagic: 'We sent a login link to ',
      ceTail: '. Open it to turn on alerts.',
      ceTailMagic: '. Open it on this device — no password needed.',
      resendIn: 'Resend in ', resend: 'Resend email', resent: 'Email sent again.',
      step2site: 'Add your first site, for example ', step2siteTail: ', — it takes less than a minute',
      step2none: 'Add your first site — it takes less than a minute',
      magicNeedsEmail: 'Enter your email — we will send a login link there.',
      bars: 'Uptime history for 45 days: 43 days without incidents, 1 day degraded, 1 day with an outage'
    }
  }[LANG];

  var DOMAINS = ['gmail.com', 'yandex.ru', 'ya.ru', 'mail.ru', 'bk.ru', 'list.ru', 'inbox.ru', 'rambler.ru',
    'outlook.com', 'hotmail.com', 'icloud.com', 'yahoo.com', 'proton.me', 'protonmail.com'];
  // Бесплатные почтовые сервисы: по ним сайт пользователя не угадать
  var FREEMAIL = DOMAINS.concat(['yandex.com', 'yandex.kz', 'yandex.by', 'narod.ru', 'internet.ru', 'googlemail.com',
    'me.com', 'mac.com', 'live.com', 'msn.com', 'aol.com', 'gmx.com', 'gmx.de', 'zoho.com', 'qq.com', '163.com', 'ukr.net']);
  var SCREENS = ['register', 'login', 'check-email', 'reset', 'reset-sent', '2fa', 'signed-in'];
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var state = { site: '', email: '', mode: 'register', timer: null, method: '', tfaLeft: 5 };

  /* ── Экраны ─────────────────────────────────────────── */
  function show(name, focus) {
    if (SCREENS.indexOf(name) < 0) name = 'register';
    $$('[data-screen]').forEach(function (s) { s.hidden = s.getAttribute('data-screen') !== name; });
    document.title = T.titles[name];
    var pv = (name === 'login' || name === '2fa' || name === 'signed-in') ? 'login' : 'register';
    $('#pv-title').textContent = T.pvTitle[pv];
    $('#pv-sub').textContent = T.pvSub[pv];
    $$('.lang a').forEach(function (a) { a.hash = name; });
    if (focus !== false) {
      var h = $('[data-screen="' + name + '"] h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
    }
    if (name === 'login') renderLastUsed();
    if (name === 'signed-in') renderSignedIn();
    if (name === '2fa' && state.resetTfa) state.resetTfa(focus !== false);
  }
  function route() { show((location.hash || '#register').slice(1)); }
  window.addEventListener('hashchange', route);

  /* ── Ошибки полей ───────────────────────────────────── */
  function setError(input, msg) {
    var box = document.getElementById(input.id + '-err');
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (box) { box.hidden = !msg; $('span', box).textContent = msg || ''; }
  }
  function checkEmail(input, strict) {
    var v = input.value.trim();
    if (!v) { if (strict) setError(input, T.emailEmpty); return !strict ? true : false; }
    if (!EMAIL_RE.test(v)) { setError(input, T.emailBad); return false; }
    setError(input, ''); return true;
  }

  /* Подсказка опечатки в домене почты */
  function lev(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) d[i] = [i];
    for (j = 0; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  function suggestion(v) {
    var at = v.lastIndexOf('@');
    if (at < 1) return '';
    var dom = v.slice(at + 1).toLowerCase();
    if (!dom || DOMAINS.indexOf(dom) >= 0) return '';
    var best = '', bd = 3;
    DOMAINS.forEach(function (d) { var x = lev(dom, d); if (x < bd) { bd = x; best = d; } });
    return best && bd <= 2 ? v.slice(0, at + 1) + best : '';
  }
  function bindSuggest(input) {
    var box = document.getElementById(input.id + '-sug');
    if (!box) return;
    function upd() {
      var s = suggestion(input.value.trim());
      box.hidden = !s;
      if (!s) return;
      $('.sug-text', box).textContent = T.suggest;
      $('.sug-addr', box).textContent = s;
      $('button', box).textContent = T.fix;
      $('button', box).onclick = function () {
        input.value = s; box.hidden = true; checkEmail(input, false); input.focus();
      };
    }
    input.addEventListener('blur', upd);
    input.addEventListener('input', function () { if (!box.hidden) upd(); });
  }

  /* ── Пароль: показать, сила, Caps Lock ──────────────── */
  function bindPassword(input) {
    var btn = input.parentNode.querySelector('.toggle-pw');
    var meter = document.getElementById(input.id + '-meter');
    var hint = document.getElementById(input.id + '-hint');
    var caps = document.getElementById(input.id + '-caps');
    if (btn) btn.addEventListener('click', function () {
      var on = input.type === 'password';
      input.type = on ? 'text' : 'password';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? T.hide : T.show);
      $('.eye-open', btn).hidden = on; $('.eye-closed', btn).hidden = !on;
      input.focus();
    });
    if (meter) input.addEventListener('input', function () {
      var v = input.value, s = 0;
      if (v.length >= 8) s++;
      if (v.length >= 14) s++;
      if (/[a-zа-я]/.test(v) && /[A-ZА-Я]/.test(v)) s++;
      if (/\d/.test(v) || /[^\wа-яА-Я]/.test(v)) s++;
      var lvl = v.length === 0 ? 0 : Math.max(1, Math.min(4, s));
      if (input.id === 'reg-password' && lvl > 2 && missingRules(v).length) lvl = 2;
      meter.setAttribute('data-level', String(lvl));
      hint.textContent = lvl ? T.strength[lvl] + '. ' + T.pwHint : T.pwHint;
      if (input.getAttribute('aria-invalid') === 'true' && v.length >= 8 && !missingRules(v).length) setError(input, '');
    });
    if (caps) ['keydown', 'keyup'].forEach(function (ev) {
      input.addEventListener(ev, function (e) {
        if (e.getModifierState) caps.hidden = !e.getModifierState('CapsLock');
      });
    });
    input.addEventListener('blur', function () { if (caps) caps.hidden = true; });
  }

  // Те же правила, что у сервера: validatePasswordStrength() в src/auth.php
  function missingRules(v) {
    var out = [];
    if (!/[A-Z]/.test(v)) out.push(T.ruUpper);
    if (!/[0-9]/.test(v)) out.push(T.ruDigit);
    if (!/[^a-zA-Z0-9]/.test(v)) out.push(T.ruSym);
    return out;
  }

  function busy(btn, on, label) {
    var lab = $('.btn-label', btn), sp = $('.spinner', btn);
    if (on) { btn.dataset.label = lab.textContent; lab.textContent = label; }
    else if (btn.dataset.label) lab.textContent = btn.dataset.label;
    btn.setAttribute('aria-busy', on ? 'true' : 'false');
    if (sp) sp.hidden = !on;
  }

  /* ── Превью монитора ────────────────────────────────── */
  function normalizeSite(v) {
    return v.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').split(/[\/?#\s]/)[0].toLowerCase();
  }
  function renderPreview() {
    var url = $('#m-url'), fav = $('#m-fav');
    var s = state.site;
    url.textContent = s || T.placeholderSite;
    url.setAttribute('data-empty', s ? 'false' : 'true');
    fav.textContent = (s || T.placeholderSite).charAt(0);
    $$('.m-site').forEach(function (n) { n.textContent = s || T.placeholderSite; });
  }
  function buildBars() {
    var bars = $('#bars');
    if (!bars) return;
    bars.setAttribute('aria-label', T.bars);
    for (var i = 0; i < 45; i++) {
      var b = document.createElement('i');
      if (i === 17) b.className = 'w';
      if (i === 31) b.className = 'd';
      b.style.setProperty('--i', String(i));
      bars.appendChild(b);
    }
    requestAnimationFrame(function () { document.body.classList.add('is-loaded'); });
  }

  /* ── Экран «проверьте почту» ────────────────────────── */
  function openCheckEmail(email, mode) {
    state.email = email; state.mode = mode;
    $('#ce-lead-start').textContent = mode === 'magic' ? T.ceMagic : T.ceRegister;
    $('#ce-addr').textContent = email;
    $('#ce-lead-tail').textContent = mode === 'magic' ? T.ceTailMagic : T.ceTail;
    $('#ce-steps').hidden = mode === 'magic';
    var st2 = $('#ce-step2');
    st2.textContent = '';
    if (state.site) {
      st2.append(T.step2site);
      var b = document.createElement('b'); b.textContent = state.site; st2.append(b);
      st2.append(T.step2siteTail);
    } else st2.textContent = T.step2none;
    promoteMailbox(email, '#ce-mail');
    startResend('#ce-resend', '#ce-resent');
    location.hash = 'check-email';
  }
  function promoteMailbox(email, sel) {
    var dom = (email.split('@')[1] || '').toLowerCase();
    var links = $$(sel + ' a');
    var match = null;
    links.forEach(function (a) {
      var doms = (a.getAttribute('data-domains') || '').split(' ');
      a.classList.remove('btn-primary'); a.classList.add('btn-social');
      if (doms.indexOf(dom) >= 0) match = a;
    });
    if (match) {
      match.classList.remove('btn-social'); match.classList.add('btn-primary');
      match.parentNode.insertBefore(match, match.parentNode.firstChild);
    }
  }
  function startResend(btnSel, okSel) {
    var btn = $(btnSel), ok = $(okSel), left = 59;
    clearInterval(state.timer);
    if (ok) ok.hidden = true;
    function tick() {
      if (left <= 0) { clearInterval(state.timer); btn.disabled = false; btn.textContent = T.resend; return; }
      btn.disabled = true;
      btn.textContent = T.resendIn + '0:' + String(left).padStart(2, '0');
      left--;
    }
    tick(); state.timer = setInterval(tick, 1000);
    btn.onclick = function () { if (ok) ok.hidden = false; startResend(btnSel, okSel); if (ok) ok.hidden = false; };
  }

  /* ── Регистрация ────────────────────────────────────── */
  function initRegister() {
    var f = $('#form-register');
    var email = $('#reg-email'), pw = $('#reg-password');
    // Отдельного поля сайта нет: корпоративная почта name@company.ru подставляет company.ru в превью
    function siteFromEmail() {
      var m = /@([a-z0-9.-]+\.[a-z]{2,})$/i.exec(email.value.trim());
      var dom = m ? m[1].toLowerCase() : '';
      var next = dom && FREEMAIL.indexOf(dom) < 0 ? normalizeSite(dom) : '';
      if (next !== state.site) { state.site = next; renderPreview(); }
    }
    email.addEventListener('input', siteFromEmail);
    email.addEventListener('blur', siteFromEmail);
    email.addEventListener('blur', function () { if (email.value) checkEmail(email, false); });
    email.addEventListener('input', function () { if (email.getAttribute('aria-invalid') === 'true') checkEmail(email, false); });
    bindSuggest(email); bindPassword(pw);
    $$('.consents input[required]', f).forEach(function (c) {
      c.addEventListener('change', function () {
        c.closest('.check').setAttribute('data-invalid', 'false');
        if ($$('.consents input[required]:not(:checked)', f).length === 0) $('#consents-err').hidden = true;
      });
    });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      if (!checkEmail(email, true)) first = first || email;
      if (!pw.value) { setError(pw, T.pwEmpty); first = first || pw; }
      else if (pw.value.length < 8) { setError(pw, T.pwShort); first = first || pw; }
      else if (missingRules(pw.value).length) { setError(pw, T.pwRules + missingRules(pw.value).join(', ') + '.'); first = first || pw; }
      var miss = $$('.consents input[required]:not(:checked)', f);
      miss.forEach(function (c) { c.closest('.check').setAttribute('data-invalid', 'true'); });
      if (miss.length) { $('#consents-err span').textContent = T.consents; $('#consents-err').hidden = false; first = first || miss[0]; }
      if (first) { first.focus(); return; }
      var btn = $('button[type="submit"]', f);
      busy(btn, true, T.busyReg);
      setTimeout(function () { busy(btn, false); openCheckEmail(email.value.trim(), 'register'); }, 1100);
    });
    $('#ce-change').addEventListener('click', function () {
      location.hash = state.mode === 'magic' ? 'login' : 'register';
      setTimeout(function () { var i = state.mode === 'magic' ? $('#login-email') : email; i.focus(); i.select(); }, 30);
    });
  }

  /* ── Вход ───────────────────────────────────────────── */
  function renderLastUsed() {
    var last = null;
    try { last = localStorage.getItem('ent_proto_last'); } catch (e) { /* приватный режим */ }
    $$('[data-chip-for]').forEach(function (c) { c.hidden = c.getAttribute('data-chip-for') !== last; });
  }
  function remember(method) { try { localStorage.setItem('ent_proto_last', method); } catch (e) { /* нет */ } }

  function initLogin() {
    var f = $('#form-login'), email = $('#login-email'), pw = $('#login-password');
    var alertBox = $('#login-alert');
    bindSuggest(email); bindPassword(pw);
    email.addEventListener('blur', function () { if (email.value) checkEmail(email, false); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      alertBox.hidden = true;
      var first = null;
      if (!checkEmail(email, true)) first = email;
      if (!pw.value) { setError(pw, T.pwEmpty); first = first || pw; }
      if (first) { first.focus(); return; }
      var btn = $('button[type="submit"]', f);
      busy(btn, true, T.busyLogin);
      setTimeout(function () {
        busy(btn, false);
        remember('password');
        if (pw.value === 'demo1234') {
          pw.value = '';
          state.tfaLeft = 5;
          // Доверенное устройство: второй шаг пропускаем, как в рабочем 2fa-verify.php
          if (isTrusted()) { state.method = 'trusted'; location.hash = 'signed-in'; }
          else { state.method = 'password'; location.hash = '2fa'; }
        }
        else { $('span', alertBox).textContent = T.loginFail; alertBox.hidden = false; pw.value = ''; pw.focus(); }
      }, 900);
    });
    $('#magic-btn').addEventListener('click', function () {
      if (!checkEmail(email, true)) { setError(email, email.value ? T.emailBad : T.magicNeedsEmail); email.focus(); return; }
      remember('magic');
      openCheckEmail(email.value.trim(), 'magic');
    });
  }

  /* ── Passkey: в прототипе без сервера, только состояния ─ */
  function isTrusted() { try { return localStorage.getItem('ent_proto_trust') === '1'; } catch (e) { return false; } }
  function initPasskey() {
    var btn = $('#passkey-btn'), alertBox = $('#login-alert');
    btn.addEventListener('click', function () {
      alertBox.hidden = true;
      if (!window.PublicKeyCredential) { $('span', alertBox).textContent = T.pkUnsupported; alertBox.hidden = false; return; }
      busy(btn, true, T.busyPasskey);
      setTimeout(function () {
        busy(btn, false);
        remember('passkey');
        state.method = 'passkey';
        location.hash = 'signed-in';
      }, 1200);
    });
  }

  /* ── Второй шаг: код 2FA или резервный код ──────────── */
  function initTfa() {
    var f = $('#form-tfa'), code = $('#tfa-code'), backup = $('#tfa-backup');
    var totpField = $('#tfa-totp-field'), backupField = $('#tfa-backup-field');
    var sw = $('#tfa-switch'), alertBox = $('#tfa-alert'), btn = $('button[type="submit"]', f);
    function useBackup() { return !backupField.hidden; }
    function lock() {
      $('span', alertBox).textContent = T.tfaLocked; alertBox.hidden = false;
      code.disabled = true; backup.disabled = true; btn.disabled = true;
    }
    function fail(input, msg) {
      state.tfaLeft -= 1;
      if (state.tfaLeft <= 0) { setError(input, ''); lock(); return; }
      setError(input, msg || (T.tfaWrong + state.tfaLeft + T.tfaWrongTail));
      input.value = ''; input.focus();
    }
    function submit() {
      if (btn.getAttribute('aria-busy') === 'true' || btn.disabled) return;
      var input = useBackup() ? backup : code, v = input.value.trim().toLowerCase();
      if (useBackup()) {
        if (!v) { setError(input, T.backupEmpty); input.focus(); return; }
        if (!/^[a-hj-km-np-z2-9]{8}$/.test(v)) { setError(input, T.backupBad); input.focus(); return; }
      } else {
        if (!v) { setError(input, T.tfaEmpty); input.focus(); return; }
        if (v.length < 6) { setError(input, T.tfaShort); input.focus(); return; }
      }
      setError(input, '');
      busy(btn, true, T.busyTfa);
      setTimeout(function () {
        busy(btn, false);
        if (useBackup() || v === '123456') {
          if ($('#tfa-trust').checked) { try { localStorage.setItem('ent_proto_trust', '1'); } catch (e) { /* нет */ } }
          input.value = '';
          location.hash = 'signed-in';
        } else fail(input);
      }, 700);
    }
    code.addEventListener('input', function () {
      var d = code.value.replace(/\D/g, '').slice(0, 6);
      if (d !== code.value) code.value = d;
      if (code.getAttribute('aria-invalid') === 'true') setError(code, '');
      if (d.length === 6) submit();
    });
    backup.addEventListener('input', function () {
      var d = backup.value.replace(/[\s-]/g, '').slice(0, 8);
      if (d !== backup.value) backup.value = d;
    });
    f.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
    state.resetTfa = function (doFocus) {
      if (state.tfaLeft <= 0) { lock(); return; }
      alertBox.hidden = true; code.disabled = false; backup.disabled = false; btn.disabled = false;
      setError(code, ''); setError(backup, '');
      if (doFocus) (useBackup() ? backup : code).focus();
    };
    sw.addEventListener('click', function () {
      var toBackup = !useBackup();
      backupField.hidden = !toBackup; totpField.hidden = toBackup;
      sw.textContent = toBackup ? T.toTotp : T.toBackup;
      (toBackup ? backup : code).focus();
    });
  }
  function renderSignedIn() {
    var m = state.method;
    $('#si-lead').textContent = m === 'passkey' ? T.siPasskey : m === 'trusted' ? T.siTrusted : T.siDefault;
    // Предлагаем passkey тем, кто вошел паролем, а не по нему самому
    $('#si-offer').hidden = m === 'passkey';
    $('#si-ok').hidden = true;
  }
  function initSignedIn() {
    var create = $('#si-create');
    create.addEventListener('click', function () {
      if (!window.PublicKeyCredential) { $('#si-offer').hidden = true; return; }
      busy(create, true, T.busyCreate);
      setTimeout(function () {
        busy(create, false);
        remember('passkey');
        $('#si-offer').hidden = true;
        var ok = $('#si-ok'); ok.hidden = false; ok.focus();
      }, 1200);
    });
    $('#si-skip').addEventListener('click', function () { $('#si-offer').hidden = true; $('#si-go').focus(); });
  }

  /* ── Соцвход: в прототипе только показываем состояние ─ */
  function initSocial() {
    $$('[data-social]').forEach(function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-social-name');
        remember(b.getAttribute('data-social'));
        busy(b, true, T.busySocial + name + '…');
        setTimeout(function () { busy(b, false); }, 1600);
      });
    });
  }

  /* ── Восстановление пароля ──────────────────────────── */
  function initReset() {
    var f = $('#form-reset'), email = $('#reset-email');
    bindSuggest(email);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!checkEmail(email, true)) { email.focus(); return; }
      var btn = $('button[type="submit"]', f);
      busy(btn, true, T.busyReset);
      setTimeout(function () {
        busy(btn, false);
        $('#rs-addr').textContent = email.value.trim();
        promoteMailbox(email.value.trim(), '#rs-mail');
        startResend('#rs-resend', '#rs-resent');
        location.hash = 'reset-sent';
      }, 900);
    });
  }

  buildBars();
  renderPreview();
  initRegister(); initLogin(); initSocial(); initReset(); initPasskey(); initTfa(); initSignedIn();
  show((location.hash || '#register').slice(1), false);
})();

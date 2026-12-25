(() => {
  'use strict';
  const site = /(^|\.)facebook\.com$/i.test(location.hostname) ? 'Facebook' : 'TikTok';
  const lines = ['KHÔNG HỌC THÌ BỐC', 'CỨT MÀ ĂN!!!'];
  const asset = name => chrome.runtime.getURL('assets/' + name);
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(nhacHocCSS);
  const font = new FontFace('NhacHocPatrick', 'url("' + asset('PatrickHand-Regular.ttf') + '")');
  document.fonts.add(font);
  font.load().catch(() => { /* Use the system font if the asset is unavailable. */ });

  function add(parent, tag, name, text) {
    const el = document.createElement(tag);
    if (name) el.className = name;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }

  function icon(parent, viewBox, pathData, name, stroke = false) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', name);
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', pathData);
    if (stroke) {
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '2.4');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-linejoin', 'round');
    }
    svg.append(path);
    parent.append(svg);
  }

  function picture(parent, name, file, alt = '') {
    const img = add(parent, 'img', name);
    img.alt = alt;
    img.draggable = false;
    img.src = asset(file);
    return img;
  }

  function nextButton(parent, name) {
    const button = add(parent, 'button', name, 'Continue');
    button.type = 'button';
    icon(button, '0 0 24 24', 'M4 12H20M13 5L20 12L13 19', 'arrow', true);
    return button;
  }

  function quote(parent, tag) {
    const title = add(parent, tag);
    add(title, 'span', '', lines[0]);
    // Leave room for the horn of Ứ next to the following T.
    const line = add(title, 'span', '', lines[1].slice(0, 2));
    add(line, 'i', 'spacing', lines[1].slice(2));
    return title;
  }

  let active = false;
  function show() {
    if (active) return;
    active = true;
    const host = document.createElement('div');
    host.lang = 'vi';
    const shadow = host.attachShadow({mode: 'closed'});
    shadow.adoptedStyleSheets = [sheet];
    const dialog = add(shadow, 'dialog');
    dialog.setAttribute('aria-label', 'Nhắc học trước khi vào ' + site);
    dialog.setAttribute('closedby', 'none');
    dialog.addEventListener('cancel', e => e.preventDefault());
    const stage = add(dialog, 'div', 'stage');
    picture(stage, 'wide', 'dong-co.webp');
    picture(stage, 'photo', 'dong-co.webp', 'Chú chó đứng trên đồng cỏ lúc hoàng hôn');
    add(stage, 'div', 'scrim');
    const header = add(stage, 'header');
    const brand = add(header, 'div', 'site');
    icon(brand, '0 0 24 24', site === 'Facebook'
      ? 'M24 12a12 12 0 1 0-13.875 11.854V15.47H7.08V12h3.045V9.356c0-3.008 1.79-4.669 4.533-4.669 1.313 0 2.687.235 2.687.235v2.953h-1.514c-1.49 0-1.956.925-1.956 1.875V12h3.328l-.532 3.47h-2.796v8.384A12 12 0 0 0 24 12Z'
      : 'M13 1h3.9a5.7 5.7 0 0 0 5.5 5.5v4a9.6 9.6 0 0 1-5.5-1.8V16A7.35 7.35 0 1 1 10 8.65v4.1A3.34 3.34 0 1 0 13 16Z', 'logo');
    add(brand, 'span', '', site);
    add(header, 'div', 'progress', '1 / 2');
    const q = quote(stage, 'h1');
    icon(q, '0 0 390 21', 'M1 15Q126 -6 380 7Q398 9 379 11Q209 5 11 20Q-1 20 1 15 M85 18Q197 7 326 14Q329 16 323 16Q201 13 85 20Z', 'underline');
    const first = nextButton(stage, 'first');

    const second = add(dialog, 'section', 'second');
    second.hidden = true;
    second.setAttribute('aria-live', 'polite');
    const card = add(second, 'div', 'card');
    picture(card, 'original', 'anh-goc.png', 'Ảnh gốc chú chó trên đồng cỏ');
    const message = add(card, 'div', 'message');
    add(message, 'div', 'label', 'Nhắc lần cuối  ·  2 / 2');
    quote(message, 'h2').id = 'quote';
    add(message, 'p', '', 'Bạn vẫn muốn vào ' + site + '?').id = 'ask';
    const last = nextButton(message, 'last');
    last.setAttribute('aria-describedby', 'quote ask');

    const listeners = new AbortController();
    const capture = {capture: true, signal: listeners.signal};
    const paused = new Set();
    function holdMedia(el) {
      if (el instanceof HTMLMediaElement && !el.paused) {
        paused.add(el);
        el.pause();
      }
    }
    window.addEventListener('play', e => holdMedia(e.target), capture);
    document.querySelectorAll('audio, video').forEach(holdMedia);

    // Keep site shortcuts and scroll gestures away from the page under the modal.
    for (const name of ['keydown', 'keypress', 'keyup']) {
      window.addEventListener(name, e => {
        if (e.ctrlKey || e.altKey || e.metaKey) return;
        e.stopImmediatePropagation();
        if (!['Tab', 'Enter', ' '].includes(e.key) || e.repeat) e.preventDefault();
        if (name === 'keydown' && e.key === 'Tab') {
          e.preventDefault();
          (second.hidden ? first : last).focus({preventScroll: true});
        }
      }, capture);
    }
    window.addEventListener('wheel', e => {
      if (!e.ctrlKey && (second.hidden || second.scrollHeight <= second.clientHeight)) e.preventDefault();
      e.stopImmediatePropagation();
    }, {...capture, passive: false});
    for (const event of ['click', 'pointerdown', 'pointerup', 'mousedown', 'mouseup']) {
      dialog.addEventListener(event, e => e.stopPropagation());
    }

    // The page may replace its root on startup. Reattach the same step if it does.
    const observer = new MutationObserver(attach);
    function attach() {
      if (!active || !document.documentElement) return;
      if (!host.isConnected) {
        document.documentElement.append(host);
        observer.observe(document.documentElement, {childList: true});
      }
      if (!dialog.matches(':modal')) {
        if (dialog.open) dialog.close();
        dialog.showModal();
        (second.hidden ? first : last).focus({preventScroll: true});
      }
    }
    observer.observe(document, {childList: true});
    attach();

    first.addEventListener('click', e => {
      if (!e.isTrusted || !second.hidden) return;
      stage.inert = true;
      stage.setAttribute('aria-hidden', 'true');
      second.hidden = false;
      last.focus({preventScroll: true});
    });
    last.addEventListener('click', e => {
      if (!e.isTrusted || second.hidden || !active) return;
      active = false;
      observer.disconnect();
      listeners.abort();
      dialog.close();
      host.remove();
      for (const el of paused) {
        if (el.isConnected && !el.ended) el.play().catch(() => {});
      }
      paused.clear();
    });
  }

  show();
  window.addEventListener('pageshow', e => { if (e.persisted) show(); });
})();

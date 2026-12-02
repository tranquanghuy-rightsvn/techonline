// Gallery: thumbnail click + prev/next arrows swap the main image
(() => {
  const mainImg = document.getElementById('js-gallery-main-img');
  const thumbs = document.querySelectorAll('.pdp-gallery__thumb');
  if (!mainImg || !thumbs.length) return;

  let activeIndex = 0;

  function setActive(index) {
    activeIndex = (index + thumbs.length) % thumbs.length;
    thumbs.forEach((t, i) => t.classList.toggle('is-active', i === activeIndex));
    mainImg.src = thumbs[activeIndex].dataset.src;
  }

  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => setActive(i)));
  document.getElementById('js-gallery-prev')?.addEventListener('click', () => setActive(activeIndex - 1));
  document.getElementById('js-gallery-next')?.addEventListener('click', () => setActive(activeIndex + 1));
})();

// Color swatches
(() => {
  const swatches = document.querySelectorAll('.pdp-color__swatch');
  const valueEl = document.getElementById('js-color-value');
  if (!swatches.length) return;

  swatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      swatches.forEach((s) => s.classList.remove('is-active'));
      swatch.classList.add('is-active');
      if (valueEl) valueEl.textContent = swatch.dataset.color;
    });
  });
})();

// Quantity stepper
(() => {
  const input = document.getElementById('js-qty-input');
  const minus = document.getElementById('js-qty-minus');
  const plus = document.getElementById('js-qty-plus');
  if (!input) return;

  function clamp() {
    const val = Math.max(1, parseInt(input.value, 10) || 1);
    input.value = val;
  }

  minus?.addEventListener('click', () => {
    input.value = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
  });
  plus?.addEventListener('click', () => {
    input.value = (parseInt(input.value, 10) || 1) + 1;
  });
  input.addEventListener('change', clamp);
})();

// Summary "Xem thêm" toggle
(() => {
  const summary = document.querySelector('.pdp-summary');
  const toggle = document.getElementById('js-summary-toggle');
  if (!summary || !toggle) return;

  toggle.addEventListener('click', () => {
    const expanded = summary.classList.toggle('is-expanded');
    toggle.querySelector('span').textContent = expanded ? 'Thu gọn' : 'Xem thêm';
  });
})();

// Description "Xem tất cả" toggle
(() => {
  const desc = document.querySelector('.pdp-description');
  const toggle = document.getElementById('js-desc-toggle');
  if (!desc || !toggle) return;

  toggle.addEventListener('click', () => {
    const expanded = desc.classList.toggle('is-expanded');
    toggle.querySelector('span').textContent = expanded ? 'Thu gọn' : 'Xem tất cả';
  });
})();

// Specs "Xem thêm thông số" toggle
(() => {
  const specs = document.querySelector('.pdp-specs');
  const toggle = document.getElementById('js-specs-toggle');
  if (!specs || !toggle) return;

  toggle.addEventListener('click', () => {
    const expanded = specs.classList.toggle('is-expanded');
    toggle.querySelector('span').textContent = expanded
      ? 'Ẩn bớt thông số kỹ thuật'
      : 'Xem thêm thông số kỹ thuật';
  });
})();

// Similar / viewed products tabs
(() => {
  const buttons = document.querySelectorAll('.pdp-tabs__btn');
  const panels = document.querySelectorAll('.pdp-tabs__panel');
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      panels.forEach((p) => p.classList.remove('is-active'));

      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      document.querySelector(`.pdp-tabs__panel[data-panel="${btn.dataset.tab}"]`)?.classList.add('is-active');
    });
  });

  const track = document.querySelector('.pdp-tabs__track');
  document.getElementById('js-tabs-prev')?.addEventListener('click', () => {
    track?.scrollBy({ left: -420, behavior: 'smooth' });
  });
  document.getElementById('js-tabs-next')?.addEventListener('click', () => {
    track?.scrollBy({ left: 420, behavior: 'smooth' });
  });
})();

// Consult form: prevent real submission on a static demo page
document.getElementById('js-consult-form')?.addEventListener('submit', (e) => e.preventDefault());

// "Liên hệ đặt mua": the buy button of a contact-priced product (build.py puts the Zalo / phone
// numbers on it as data-contact-*) opens a picker with 2 options: chat Zalo or call the hotline.
(() => {
  const btn = document.querySelector('.pdp-actions__btn--buy[data-contact-tel]');
  if (!btn) return;
  const { contactZalo, contactTel, contactPhone } = btn.dataset;
  const name = document.querySelector('.pdp__title')?.textContent.trim() || '';

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const icon = (svg) => {
    const n = el('span', 'contact-pick__icon');
    n.innerHTML = svg;
    return n;
  };
  const option = (cls, href, svg, title, sub, newTab) => {
    const a = el('a', `contact-pick__option ${cls}`);
    a.href = href;
    if (newTab) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    const txt = el('span', 'contact-pick__text');
    txt.append(el('strong', '', title), el('span', '', sub));
    a.append(icon(svg), txt);
    return a;
  };

  const overlay = el('div', 'contact-pick');
  overlay.hidden = true;
  const box = el('div', 'contact-pick__box');
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-labelledby', 'js-contact-pick-title');
  const head = el('div', 'contact-pick__head');
  const title = el('p', 'contact-pick__title', 'Liên hệ đặt mua');
  title.id = 'js-contact-pick-title';
  const close = el('button', 'contact-pick__close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', 'Đóng');
  head.append(title, close);
  box.append(head);
  if (name) box.append(el('p', 'contact-pick__product', name));
  box.append(
    option('contact-pick__option--zalo', contactZalo, '<b>Zalo</b>', 'Chat qua Zalo', contactPhone, true),
    option(
      'contact-pick__option--phone',
      `tel:${contactTel}`,
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"/></svg>',
      'Gọi điện thoại',
      contactPhone,
      false
    )
  );
  overlay.append(box);
  document.body.append(overlay);

  const onKey = (e) => {
    if (e.key === 'Escape') hide();
  };
  function show() {
    overlay.hidden = false;
    document.addEventListener('keydown', onKey);
    box.querySelector('.contact-pick__option')?.focus();
  }
  function hide() {
    overlay.hidden = true;
    document.removeEventListener('keydown', onKey);
    btn.focus();
  }
  btn.addEventListener('click', show);
  close.addEventListener('click', hide);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) hide();
  });
  box.querySelectorAll('.contact-pick__option').forEach((a) => a.addEventListener('click', () => setTimeout(hide, 0)));
})();

// Social share: Facebook, Zalo, X, Telegram, copy link (+ the device share sheet when available).
// Built here so every product page gets it without regenerating the HTML.
(() => {
  const meta = document.querySelector('.pdp__meta');
  if (!meta) return;
  const url = document.querySelector('link[rel="canonical"]')?.href || location.origin + location.pathname;
  const title = document.querySelector('.pdp__title')?.textContent.trim() || document.title;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const canShare = typeof navigator.share === 'function';
  const touch = matchMedia('(pointer: coarse)').matches;

  const bar = document.createElement('div');
  bar.className = 'pdp-share';
  const label = document.createElement('span');
  label.className = 'pdp-share__label';
  label.textContent = 'Chia sẻ:';
  const status = document.createElement('span');
  status.className = 'pdp-share__status';
  status.setAttribute('role', 'status');
  bar.append(label);

  const icon = (path) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">${path}</svg>`;
  function add(key, name, html, href) {
    const el = document.createElement(href ? 'a' : 'button');
    if (href) {
      el.href = href;
      el.target = '_blank';
      el.rel = 'noopener noreferrer nofollow';
    } else {
      el.type = 'button';
    }
    el.className = `pdp-share__btn pdp-share__btn--${key}`;
    el.title = name;
    el.setAttribute('aria-label', name);
    el.innerHTML = html;
    bar.append(el);
    return el;
  }

  let timer;
  function say(msg) {
    status.textContent = msg;
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 4000);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.className = 'pdp-share__copy';
      document.body.append(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  }
  const sheet = () => navigator.share({ title, url }).catch(() => {});

  add('facebook', 'Chia sẻ lên Facebook', icon('<path d="M14 8.5V6.7c0-.8.5-1 .9-1H17V2.2L14 2c-3.1 0-4.2 2-4.2 4.3v2.2H7v3.8h2.8V22H14v-9.7h2.8l.5-3.8H14z"/>'), `https://www.facebook.com/sharer/sharer.php?u=${u}`);
  // Zalo has no plain share URL: phones use the share sheet, desktops copy the link and open Zalo.
  add('zalo', 'Chia sẻ qua Zalo', 'Zalo').addEventListener('click', async () => {
    if (canShare && touch) { sheet(); return; }
    const win = window.open('about:blank', '_blank');
    if (win) win.opener = null;
    say((await copy()) ? 'Đã sao chép link, dán vào Zalo để gửi' : 'Hãy sao chép link trên thanh địa chỉ để gửi');
    if (win) win.location.href = 'https://chat.zalo.me/';
  });
  add('x', 'Chia sẻ lên X', icon('<path d="M17.5 3h3.2l-7 8 8.2 10h-6.4l-5-6.2L4.700 21H1.500l7.500-8.500L1.100 3h6.600l4.500 5.700L17.500 3zm-1.100 16.100h1.800L6.700 4.800H4.800l11.600 14.300z"/>'), `https://twitter.com/intent/tweet?url=${u}&text=${t}`);
  add('telegram', 'Chia sẻ qua Telegram', icon('<path d="M21.900 4.300 18.700 19.600c-.2 1-.9 1.300-1.700.8l-4.900-3.600-2.400 2.300c-.3.300-.5.500-1 .5l.4-5 9.100-8.200c.4-.4-.1-.6-.6-.2L6.300 13.300l-4.800-1.500c-1-.3-1.100-1 .2-1.500l18.800-7.300c.9-.3 1.700.2 1.400 1.300z"/>'), `https://t.me/share/url?url=${u}&text=${t}`);
  add('copy', 'Sao chép link', icon('<path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z"/>')).addEventListener('click', async () => {
    say((await copy()) ? 'Đã sao chép link' : 'Không sao chép được link');
  });
  if (canShare) {
    add('more', 'Chia sẻ qua ứng dụng khác', icon('<path d="M18 16a3 3 0 0 0-2 .8l-7.100-4.100a3 3 0 0 0 0-1.400L16 7.200A3 3 0 1 0 15 5l.1.700L8 9.800a3 3 0 1 0 0 4.400l7.100 4.100A3 3 0 1 0 18 16z"/>')).addEventListener('click', sheet);
  }
  bar.append(status);
  meta.after(bar);
})();

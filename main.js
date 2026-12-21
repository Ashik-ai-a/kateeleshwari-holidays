/* Sri Kateeleshwari Holidays — site script */

/* ============================================================
   WHERE ENQUIRIES GO
   Option A (recommended): Web3Forms — free, no activation link.
     1. Open https://web3forms.com, type the inbox address, press
        "Create Access Key". The key arrives by email.
     2. Paste it below. Enquiries go to the inbox that made the key.
     To change inbox later, make a new key with the new address.
   Option B: FormSubmit — leave WEB3FORMS_KEY empty and set
     BOOKING_EMAIL. Needs a one-time "Activate Form" click and
     works best once the site is live on its real domain.
   If both are empty / example.com, the form runs in demo mode.
   ============================================================ */
const WEB3FORMS_KEY = '239b6546-b8f0-42cc-9d71-be7856c1762f'; // Web3Forms key for kateeleshwariholidays@gmail.com
const BOOKING_EMAIL = '46db606845795bbb9e805ace4b428858'; // FormSubmit private code for kateeleshwariholidays@gmail.com (hides the address)
const WHATSAPP_NUMBER = '918792651014'; // country code + number, digits only

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const anim = hasGsap && !reduced;
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    // don't recalculate every trigger when the mobile address bar slides in/out (that causes jumps)
    ScrollTrigger.config({ ignoreMobileResize: true });
  }
  if ('scrollRestoration' in history && !location.hash) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (anim && window.Lenis) {
    // lerp-based smoothing: glides on wheel and trackpad, phones keep their own native touch scrolling
    lenis = window.__lenis = new Lenis({ lerp: .11, smoothWheel: true, wheelMultiplier: 1, syncTouch: false });
    lenis.scrollTo(0, { immediate: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollToEl = el => lenis ? lenis.scrollTo(el, { offset: -72 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const el = $(id);
    if (!el) return;
    e.preventDefault();
    closeMenu();
    scrollToEl(el);
  }));

  /* ---------- nav ---------- */
  const nav = $('#nav'), burger = $('.nav__burger'), menu = $('#mobileMenu'), waFloat = $('.wa-float');
  let lastY = 0;
  function onScroll() {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 30);
    nav.classList.toggle('is-hidden', y > lastY && y > 500 && !menu.classList.contains('is-open'));
    lastY = y;
  }
  function closeMenu() {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    lenis && lenis.start();
  }
  burger.addEventListener('click', () => {
    const open = !menu.classList.contains('is-open');
    if (!open) return closeMenu();
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    lenis && lenis.stop();
  });
  addEventListener('keydown', e => e.key === 'Escape' && closeMenu());
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // hide floating WhatsApp over the booking form
  new IntersectionObserver(([e]) => waFloat.classList.toggle('is-away', e.isIntersecting), { threshold: .25 }).observe($('#book'));

  /* ---------- pause hero loops off-screen ---------- */
  const heroEl = $('.hero');
  new IntersectionObserver(([e]) => heroEl.classList.toggle('is-off', !e.isIntersecting)).observe(heroEl);

  /* ---------- statement words ---------- */
  const wr = $('#wordReveal');
  const wordList = wr.textContent.trim().split(/\s+/);
  wr.textContent = '';
  wordList.forEach((w, i) => {
    const span = document.createElement('span');
    span.className = 'w';
    span.textContent = w;
    wr.append(span, i < wordList.length - 1 ? ' ' : '');
  });
  const words = $$('.w', wr);

  /* ---------- trips ---------- */
  // [name, filter, label, note, Unsplash photo id]
  const trips = [
    ['Sabarimala', 'pilgrimage', 'Temple', 'Ayyappa temple trips every season, with groups from across the coast.', '1710439672382-87cab6b75e15'],
    ['Tirupati', 'pilgrimage', 'Temple', 'Lord Venkateswara temple on the Tirumala hills.', '1741003412854-bd4b264c4af3'],
    ['Kollur Mookambika', 'pilgrimage', 'Temple', 'Through the forest road to the temple near Kodachadri.', '1783587395998-4676f553b98a'],
    ['Sringeri and Horanadu', 'pilgrimage', 'Temple', 'Sharadamba temple, the old stone carvings, and Annapoorneshwari.', '1617348088387-3f19aad2582b'],
    ['Murudeshwar', 'pilgrimage', 'Temple', 'The big Shiva statue by the sea.', '1622781656198-645b7981b671'],
    ['Karkala Gomateshwara', 'heritage', 'History', 'The giant Bahubali statue, right here in Karkala.', '1656354438268-0adb203b41a4'],
    ['Hampi', 'heritage', 'History', 'The stone chariot and old stone temples. Plan three days.', '1616606484004-5ef3cc46e39d'],
    ['Bengaluru', 'heritage', 'City', 'City trips, Vidhana Soudha, family visits and airport runs.', '1697130383976-38f28c444292'],
    ['Mysuru', 'heritage', 'History', 'The palace lit up at night. Dasara is the best time to go.', '1659126574791-13313aa424bd'],
    ['Malpe and St Mary\u2019s Island', 'coast', 'Beach', 'A boat ride to the rock island, close to home.', '1527333133812-f9af0482c834'],
    ['Kapu lighthouse', 'coast', 'Beach', 'Sunset at the lighthouse beach near Udupi.', '1664266377437-b280eae37573'],
    ['Gokarna', 'coast', 'Beach', 'Temple town with quiet beaches.', '1554787990-fd7a431e3b0a'],
    ['Goa', 'coast', 'Beach', 'Three days for friends, college and office trips.', '1614082242765-7c98ca0f3df3'],
    ['Munnar', 'hills', 'Hills and falls', 'Tea gardens, cool weather and misty hills in Kerala.', '1629813538702-64c925934e19'],
    ['Wayanad', 'hills', 'Hills and falls', 'Green hills, forests and waterfalls in Kerala.', '1723709431768-d749b0d814b9'],
    ['Dandeli', 'hills', 'Hills and falls', 'Kali river, thick forest and adventure for groups.', '1750353127516-87bd2c25c21d'],
    ['Chikkamagaluru', 'hills', 'Hills and falls', 'Coffee estates and the Mullayanagiri hills.', '1622725859789-8e9ccf920693'],
    ['Coorg', 'hills', 'Hills and falls', 'Mist, coffee estates and waterfalls. Two or three days.', '1560357647-62a43d9897bb'],
    ['Agumbe and Kudremukh', 'hills', 'Hills and falls', 'Thick forest roads and the Agumbe sunset point.', '1660294534711-75a9474fecb0'],
    ['Kodachadri', 'hills', 'Hills and falls', 'Fog, green hills and a walk to the hill top.', '1709213344498-33a97d810314'],
    ['Jog Falls', 'hills', 'Hills and falls', 'Best just after the rains, when all four falls are full.', '1553679813-b437b57c08f1'],
    ['Ooty', 'hills', 'Hills and falls', 'The toy train and tea gardens.', '1707655315272-33a54a771068']
  ];
  const ph = (id, w) => /^[\w-]+$/.test(id) ? `https://images.unsplash.com/photo-${id}?w=${w}&q=72&auto=format&fit=crop` : '';
  const tl = $('#tripList');
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  trips.forEach(([n, t, k, note, id]) => {
    const li = el('li', 'trip'); li.dataset.t = t;
    const a = el('a'); a.href = '#book'; a.dataset.dest = n; a.dataset.img = id;
    const box = el('span', 'trip__img');
    const img = el('img'); img.src = ph(id, 240); img.alt = n; img.loading = 'lazy'; img.width = 120; img.height = 120;
    box.append(img);
    a.append(box, el('h3', '', n), el('span', 'trip__kind', k), el('p', 'trip__note', note));
    li.append(a); tl.append(li);
  });
  const preview = $('#tripPreview img');
  const showTrip = a => {
    const src = ph(a.dataset.img, 900);
    if (preview.src === src) return;
    preview.style.opacity = 0;
    const im = new Image();
    im.onload = () => { preview.src = src; preview.alt = a.dataset.dest; preview.style.opacity = 1; };
    im.src = src;
  };
  $$('.trip a', tl).forEach(a => {
    a.addEventListener('mouseenter', () => showTrip(a));
    a.addEventListener('focus', () => showTrip(a));
    a.addEventListener('click', () => { $('#bookForm [name=to]').value = a.dataset.dest; });
  });
  preview.src = ph(trips[2][4], 900);
  $$('#filters button').forEach(b => b.addEventListener('click', () => {
    $$('#filters button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    $$('.trip', tl).forEach(li => li.classList.toggle('is-hidden', b.dataset.f !== 'all' && li.dataset.t !== b.dataset.f));
    const first = $('.trip:not(.is-hidden) a', tl);
    first && showTrip(first);
    hasGsap && ScrollTrigger.refresh();
  }));

  /* vehicle links prefill the form */
  $$('[data-vehicle]').forEach(a => a.addEventListener('click', () => {
    const sel = $('#bookForm [name=vehicle]');
    [...sel.options].forEach((o, i) => { if (o.text === a.dataset.vehicle) sel.selectedIndex = i; });
  }));

  /* ---------- departure board ---------- */
  const board = [
    ['SABARIMALA', 'KARKALA', 'ROUND TRIP'], ['TIRUPATI', 'KARKALA', '3 DAYS'], ['MANTRALAYA', 'KARKALA', '3 DAYS'], ['KOTTIYOOR', 'NELLIKATTE', 'ROUND TRIP'],
    ['KOLLUR', 'VARANGA', 'DAY TRIP'], ['DHARMASTHALA', 'BENGALURU', 'OVERNIGHT'], ['KUKKE', 'UDUPI', 'ROUND TRIP'],
    ['MURUDESHWAR', 'KARKALA', 'DAY TRIP'], ['SRINGERI', 'KARKALA', 'ROUND TRIP'], ['MYSURU', 'MANGALURU', '2 DAYS'],
    ['MUNNAR', 'KARKALA', '3 DAYS'], ['WAYANAD', 'KUNDAPURA', '3 DAYS'], ['MADIKERI', 'AJEKAR', 'DAY TRIP'],
    ['CHIKKAMAGALURU', 'KARKALA', '2 DAYS'], ['BLR AIRPORT', 'KARKALA', 'ONE WAY'], ['HORANADU', 'KARKALA', 'DAY TRIP'],
    ['DANDELI', 'KARKALA', '2 DAYS'], ['HAMPI', 'KARKALA', '3 DAYS'], ['IXE AIRPORT', 'KARKALA', 'ONE WAY']
  ];
  const rowsEl = $("#boardRows"), ROWS = 5, W = [14, 10, 10];
  const flap = (n, sm) => `<div class="flap${sm ? ' flap--sm' : ''}">${'<i> </i>'.repeat(n)}</div>`;
  for (let r = 0; r < ROWS; r++) rowsEl.insertAdjacentHTML('beforeend', `<div class="board__row">${flap(W[0])}${flap(W[1], 1)}${flap(W[2], 1)}</div>`);
  const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  function flipTo(el, text) {
    const cells = $$('i', el);
    text = (text + ' '.repeat(cells.length)).slice(0, cells.length);
    cells.forEach((c, k) => {
      const t = text[k];
      if (c.textContent === t) return;
      if (!anim) { c.textContent = t; return; }
      let n = 3 + ((Math.random() * 5) | 0);
      const tick = () => { if (n-- <= 0) { c.textContent = t; return; } c.textContent = CH[(Math.random() * CH.length) | 0]; setTimeout(tick, 50); };
      setTimeout(tick, k * 24);
    });
  }
  let off = 0, timer = null;
  function cycle() {
    $$('.board__row', rowsEl).forEach((row, r) => {
      const d = board[(off + r) % board.length];
      setTimeout(() => $$('.flap', row).forEach((f, i) => flipTo(f, d[i])), r * 120);
    });
    off = (off + ROWS) % board.length;
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { cycle(); if (!timer && anim) timer = setInterval(cycle, 5000); }
    else { clearInterval(timer); timer = null; }
  }, { threshold: .2 }).observe($('#board'));

  /* ---------- info tabs ---------- */
  $$('.info__tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.info__tabs button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    $$('.info__panel').forEach(p => p.classList.toggle('is-on', p.dataset.p === b.dataset.t));
    hasGsap && ScrollTrigger.refresh();
  }));
  $$('details').forEach(d => d.addEventListener('toggle', () => hasGsap && ScrollTrigger.refresh()));

  /* ---------- enquiry form ---------- */
  const form = $('#bookForm'), err = $('#formErr'), done = $('#formDone'), sendBtn = $('#sendBtn');
  const pad = n => String(n).padStart(2, '0');
  const localISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const today = localISO(new Date());
  const maxDay = localISO(new Date(Date.now() + 730 * 864e5));            // bookings up to 2 years ahead
  form.date.min = form.ret.min = today;
  form.date.max = form.ret.max = maxDay;
  form.date.addEventListener('change', () => { form.ret.min = form.date.value || today; });
  $$('input[name=trip]', form).forEach(r => r.addEventListener('change', () => $('#retWrap').classList.toggle('is-hidden', form.trip.value !== 'Round trip')));
  const fmt = v => v ? new Date(v + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

  // Only allow values that exist in the page's own <select>s (whitelist, not blacklist)
  // snapshot taken once at load, so options injected later (e.g. via devtools) are ignored
  const ALLOWED = Object.freeze(Object.fromEntries(['vehicle', 'ac', 'purpose'].map(n => [n, Object.freeze([...form[n].options].map(o => o.value))])));
  const pick = (name, v) => ALLOWED[name].includes(v) ? v : ALLOWED[name][0];
  const TRIPS = ['Round trip', 'One way', 'Local / hourly'];

  // Strip control characters and markup so nothing can inject HTML into the owner's email
  const clean = (v, max) => String(v || '').replace(/[\u0000-\u001F\u007F<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
  const phone10 = v => {
    let d = String(v || '').replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    return /^[6-9]\d{9}$/.test(d) ? d : '';
  };

  function collect() {
    const trip = TRIPS.includes(form.trip.value) ? form.trip.value : TRIPS[0];
    const pax = parseInt(form.pax.value, 10);
    return {
      Name: clean(form.name.value, 60),
      Phone: phone10(form.phone.value).replace(/^(\d{5})(\d{5})$/, '+91 $1 $2'),
      Trip: trip,
      Pickup: clean(form.from.value, 80),
      Destination: clean(form.to.value, 80),
      'Travel date': fmt(form.date.value),
      'Return date': trip === 'Round trip' ? fmt(form.ret.value) : '',
      Passengers: pax >= 1 && pax <= 200 ? String(pax) : '',
      Vehicle: pick('vehicle', form.vehicle.value),
      AC: pick('ac', form.ac.value),
      'Trip for': pick('purpose', form.purpose.value),
      Notes: clean(form.msg.value, 500)
    };
  }
  function validate() {
    const bad = [];
    const mark = (n, ok, label) => { form[n].setAttribute('aria-invalid', String(!ok)); if (!ok) bad.push(label); };
    const name = clean(form.name.value, 60);
    mark('name', /^[\p{L}\p{M} .'-]{2,60}$/u.test(name), 'your name (letters only)');
    mark('phone', !!phone10(form.phone.value), 'a 10-digit Indian mobile number');
    mark('from', clean(form.from.value, 80).length >= 2, 'the pickup place');
    mark('to', clean(form.to.value, 80).length >= 2, 'where you are going');
    const d = form.date.value;
    mark('date', !!d && d >= today && d <= maxDay, 'a travel date from today onwards');
    if (form.trip.value === 'Round trip' && form.ret.value) mark('ret', form.ret.value >= d, 'a return date after the travel date');
    const pax = form.pax.value;
    if (pax) mark('pax', /^\d{1,3}$/.test(pax) && +pax >= 1 && +pax <= 200, 'passengers between 1 and 200');
    if (bad.length) {
      err.textContent = 'Please add ' + bad.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.';
      form.querySelector('[aria-invalid=true]').focus();
      return false;
    }
    err.textContent = '';
    return true;
  }

  // Simple anti-spam: honeypot, a minimum time on page, and a cooldown between enquiries
  const loadedAt = Date.now();
  const COOLDOWN = 60e3;
  let lastSent = 0, sending = false;
  const store = {
    get: () => { try { return +sessionStorage.getItem('sk_last') || 0; } catch { return 0; } },
    set: t => { try { sessionStorage.setItem('sk_last', String(t)); } catch { /* storage blocked: memory only */ } }
  };
  const isBot = () => !!form._honey.value || Date.now() - loadedAt < 3000;

  async function deliver(data) {
    const subject = `New enquiry: ${data.Pickup} to ${data.Destination}, ${data['Travel date']}`;
    const fields = Object.fromEntries(Object.entries(data).filter(([, v]) => v));
    // give up after 90 seconds so the button never stays on "Sending…" forever
    const post = (url, body) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 90000);   // the free email service can take over a minute
      return fetch(url, {
        method: 'POST', mode: 'cors', credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body), signal: ctrl.signal
      }).finally(() => clearTimeout(timer));
    };
    if (WEB3FORMS_KEY) {
      const res = await post('https://api.web3forms.com/submit', { access_key: WEB3FORMS_KEY, subject, from_name: 'Sri Kateeleshwari Holidays website', botcheck: '', ...fields });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.success !== true) throw new Error('web3forms: ' + (out.message || res.status));
      return;
    }
    if (/example\.com$/i.test(BOOKING_EMAIL)) {             // demo mode: nothing leaves the browser
      await new Promise(r => setTimeout(r, 600));
      return;
    }
    const res = await post(`https://formsubmit.co/ajax/${encodeURIComponent(BOOKING_EMAIL)}`, { ...fields, _subject: subject, _template: 'table', _captcha: 'false', _honey: '' });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || String(out.success) !== 'true') throw new Error('formsubmit: ' + (out.message || res.status));
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;                                     // no double submits
    if (isBot()) return;
    if (!validate()) return;
    const since = Date.now() - Math.max(lastSent, store.get());
    if (since < COOLDOWN) {
      err.textContent = `Your last enquiry was sent a moment ago. You can send another in ${Math.ceil((COOLDOWN - since) / 1000)} seconds, or call 87926 51014.`;
      return;
    }
    const data = collect();
    sending = true;
    form.classList.add('is-sending');
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending…';
    const slowTimer = setTimeout(() => { sendBtn.textContent = 'Still sending, please wait…'; }, 10000);
    try {
      await deliver(data);
      lastSent = Date.now(); store.set(lastSent);
      $('#doneName').textContent = data.Name.split(' ')[0];
      $('#donePhone').textContent = data.Phone;
      done.hidden = false;
      done.querySelector('button').focus();
    } catch (x) {
      // log the reason only (no customer details)
      console.warn('[enquiry] not delivered:', x && x.message);
      err.textContent = 'The enquiry didn\u2019t go through. Check your connection and try again, or call 87926 51014.';
    } finally {
      sending = false;
      form.classList.remove('is-sending');
      sendBtn.disabled = false;
      clearTimeout(slowTimer);
      sendBtn.textContent = 'Send enquiry';
    }
  });
  $('#sendAnother').addEventListener('click', () => { form.reset(); done.hidden = true; $('#retWrap').classList.remove('is-hidden'); form.name.focus(); });

  // WhatsApp: same validated, cleaned details as a prefilled chat. Opened via a real link
  // click so mobile browsers hand it to the WhatsApp app instead of blocking a popup.
  const openLink = url => {
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    document.body.append(a); a.click(); a.remove();
  };
  $('#sendWa').addEventListener('click', () => {
    if (!validate()) return;
    const d = collect();
    const text = ['*New enquiry, Sri Kateeleshwari Holidays*', ...Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join('\n');
    openLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
  });

  /* ---------- gallery lightbox ---------- */
  const lightbox = $('#lightbox');
  const tiles = $$('.road__grid button.g');
  let lbIndex = 0;
  const lbImg = $('img', lightbox), lbVid = $('video', lightbox);
  const showPhoto = i => {
    lbIndex = (i + tiles.length) % tiles.length;
    const t = tiles[lbIndex];
    const isVideo = !!t.dataset.video;
    lbVid.pause();
    lbImg.hidden = isVideo;
    lbVid.hidden = !isVideo;
    if (isVideo) {
      lbVid.poster = t.dataset.poster;
      lbVid.src = t.dataset.video;
      lbVid.play().catch(() => {});      // starts with sound off on some phones; the controls let people unmute
    } else {
      lbVid.removeAttribute('src'); lbVid.load();
      lbImg.src = t.dataset.full;
      lbImg.alt = $('img', t).alt;
    }
    $('.lightbox__cap', lightbox).textContent = $('.g__cap', t).textContent;
  };
  tiles.forEach((t, i) => t.addEventListener('click', () => {
    showPhoto(i);
    if (typeof lightbox.showModal === 'function') lightbox.showModal(); else lightbox.setAttribute('open', '');
    lenis && lenis.stop();
  }));
  const closeLb = () => { lightbox.close ? lightbox.close() : lightbox.removeAttribute('open'); };
  lightbox.addEventListener('close', () => { lbVid.pause(); lenis && lenis.start(); tiles[lbIndex].focus(); });
  // gallery videos play silently on a loop only while they are on screen
  const tileVideos = $$('.road__grid video');
  if (!reduced) {
    const vio = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.preload = 'auto'; e.target.play().catch(() => {}); } else e.target.pause();
    }), { threshold: .35 });
    tileVideos.forEach(v => vio.observe(v));
  }
  $('.lightbox__close', lightbox).addEventListener('click', closeLb);
  $('.lightbox__prev', lightbox).addEventListener('click', () => showPhoto(lbIndex - 1));
  $('.lightbox__next', lightbox).addEventListener('click', () => showPhoto(lbIndex + 1));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });   // tap outside the photo
  lightbox.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') showPhoto(lbIndex - 1);
    if (e.key === 'ArrowRight') showPhoto(lbIndex + 1);
  });
  // swipe left/right on phones
  let sx = null;
  lightbox.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
  });

  $('#yr').textContent = new Date().getFullYear();

  /* ================= MOTION ================= */
  if (!anim) {
    words.forEach(w => (w.style.opacity = 1));
    $('#buckle').classList.add('is-clicked');
    $('.buckle__bg').style.opacity = 1;
    $('.belt--top').style.transform = 'translateY(calc(30svh + 40px - 100%))';
    $('.belt--bottom').style.transform = 'translateY(calc(30svh - 100svh + 100%))';
    new IntersectionObserver(([e]) => document.body.classList.toggle('is-light', e.boundingClientRect.top < 80), { rootMargin: '0px 0px -92% 0px' }).observe($('#lightZone'));
    return;
  }

  /* 1. Hero: the one orchestrated entrance */
  const wm = $('.hero__wordmark span');
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from(wm, { yPercent: 40, opacity: 0, duration: 1.4 })
    .from('#heroBus', { xPercent: 70, opacity: 0, duration: 2.2, ease: 'expo.out' }, .2)
    .from('.hero__bottom > *', { y: 24, opacity: 0, stagger: .12, duration: 1 }, .9);

  // scroll: the coach drives towards you and the wordmark slides away
  const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__stage', { xPercent: -32, scale: 1.12, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__wordmark', { xPercent: 14, opacity: .25, ease: 'none', scrollTrigger: heroST });

  /* 2. Statement words light up as you read */
  // forward only: once a word is lit it stays lit, so scrolling back up is instant and calm
  let lit = 0;
  ScrollTrigger.create({
    trigger: wr, start: 'top 82%', end: 'bottom 55%',
    onUpdate: self => {
      const n = Math.round(self.progress * words.length);
      for (; lit < n; lit++) words[lit].style.opacity = 1;
    },
    onLeave: () => { for (; lit < words.length; lit++) words[lit].style.opacity = 1; }
  });

  /* 3. Fleet: pinned horizontal drive-by on large screens */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('#fleetTrack');
    const dist = () => track.scrollWidth - innerWidth;
    const tw = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.fleet', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .35, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    gsap.to('.fleet__progress span', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.fleet', start: 'top top', end: () => '+=' + dist(), scrub: true } });
    $$('.vehicle__img img').forEach(img => gsap.fromTo(img, { xPercent: 14 }, {
      xPercent: -8, ease: 'none',
      scrollTrigger: { trigger: img.closest('.vehicle'), containerAnimation: tw, start: 'left right', end: 'right left', scrub: true }
    }));
  });

  /* 4. Inside: slow push into the photo */
  gsap.fromTo('.inside__hero img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.inside', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* 5. Booking steps stack and dim */
  const steps = $$('.step');
  steps.forEach((s, i) => {
    if (i === steps.length - 1) return;
    gsap.to(s, { scale: .94, '--dim': .5, ease: 'none', scrollTrigger: { trigger: steps[i + 1], start: 'top 55%', end: 'top 12%', scrub: true } });
  });
  const rd = $('.route-draw'), len = rd.getTotalLength();
  gsap.fromTo(rd, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2, ease: 'power2.inOut', scrollTrigger: { trigger: steps[4], start: 'top 60%' } });

  /* 6. Seat belt: scroll down and it buckles with a click, the page turns light.
        Scroll back up and it unbuckles quickly. Not scrubbed, so it never
        stops half-way. */
  const buckle = $('#buckle'), pin = $('.buckle__pin');
  const topBelt = $('.belt--top'), botBelt = $('.belt--bottom');
  const H = () => pin.clientHeight;
  const M = () => H() * (innerWidth < 700 ? .32 : .3);          // where the two halves meet
  const CLICK = .85;                                               // time of the click
  const startTop = () => H() * .14 - topBelt.offsetHeight;         // tongue peeking in from the top
  const endTop = () => M() + 40 - topBelt.offsetHeight;            // metal tongue 40px inside the buckle
  const startBot = () => H() * .9 - (H() - botBelt.offsetHeight);  // buckle peeking up from the bottom
  const endBot = () => M() - (H() - botBelt.offsetHeight);
  const setState = clicked => {
    if (clicked === buckle.classList.contains('is-clicked')) return;
    buckle.classList.toggle('is-clicked', clicked);
    document.body.classList.toggle('is-light', clicked);
  };
  const belt = gsap.timeline({ paused: true, onUpdate: () => setState(belt.time() >= CLICK) })
    .fromTo(topBelt, { y: startTop }, { y: endTop, duration: CLICK, ease: 'power3.in', immediateRender: true }, 0)
    .fromTo(botBelt, { y: startBot }, { y: endBot, duration: CLICK, ease: 'power3.in', immediateRender: true }, 0)
    .to(topBelt, { y: () => endTop() + 7, duration: .07, ease: 'power1.out', yoyo: true, repeat: 1 }, CLICK)
    .fromTo('.buckle__bg', { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power2.out' }, CLICK + .05)
    .fromTo('.buckle__text', { y: 14 }, { y: 0, duration: .5, ease: 'power3.out' }, CLICK + .05);
  ScrollTrigger.create({
    trigger: buckle, start: 'top -12%', end: 'bottom top',
    onEnter: () => belt.timeScale(1).play(),
    onLeaveBack: () => belt.timeScale(2.6).reverse(),
    onRefresh: self => { belt.invalidate(); if (self.progress > 0) belt.progress(1); else belt.progress(0); }
  });
  ScrollTrigger.create({ trigger: '#lightZone', start: 'top 80px', onEnter: () => document.body.classList.add('is-light') });

  addEventListener('load', () => { if (!location.hash) { lenis ? lenis.scrollTo(0, { immediate: true }) : scrollTo(0, 0); } ScrollTrigger.refresh(); });
})();

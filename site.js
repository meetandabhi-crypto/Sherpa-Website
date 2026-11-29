/* Sherpa Education · shared across every page
   - Contact now popup (call / text / Instagram + quick call-back form)
   - menu toggle, scroll reveal and footer year on the inner pages
   - pricing calculator and subject timeline tabs (only where those blocks exist) */

/* ======================= EDIT THESE ======================= */
const SHERPA = {
  phone: '0481 840 013',           // Abhi's mobile. Leave '' to hide Call / Text.
  booking: 'https://calendly.com/meetandabhi/15-min-fit-call',   // Calendly link. Leave '' to hide "Pick a time instantly".
  instagram: 'https://www.instagram.com/sherpa_ed/',
  formspree: 'https://formspree.io/f/mnpdzoqz',
  // pricing (tentative, change any time)
  weekly: 80,                      // $ per subject per week
  weeks: 40,                       // weeks in the year (15 Jan to exams)
  blockWeeks: 5,                   // billing block length
  extraSubjectOff: 0.10,           // 10% off each subject after the first
  fullYearOff: 0.05,               // 5% off paying all 40 weeks upfront
  referralCredit: 40,              // $ credit per friend who enrols
};
/* ========================================================== */

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const isHome = document.body.dataset.page === 'home';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const telHref = SHERPA.phone ? SHERPA.phone.replace(/[^\d+]/g, '') : '';

  /* ---------- inner pages: menu, reveal, year (home's script.js already does these) ---------- */
  if (!isHome) {
    const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();
    const nav = $('#nav'), toggle = $('#navToggle');
    if (nav && toggle) {
      toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open);
        document.body.style.overflow = open ? 'hidden' : '';
      });
      $$('#navLinks a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); document.body.style.overflow = ''; }));
      addEventListener('scroll', () => nav.classList.toggle('is-scrolled', scrollY > 20), { passive: true });
    }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
    $$('.reveal').forEach(el => reduce ? el.classList.add('is-in') : io.observe(el));
  }

  /* ---------- phone number anywhere on the page ---------- */
  $$('[data-phone]').forEach(el => {
    if (SHERPA.phone) { el.textContent = SHERPA.phone; if (el.tagName === 'A') el.href = 'tel:' + telHref; }
    else el.closest('[data-phone-row]') ? el.closest('[data-phone-row]').hidden = true : (el.textContent = 'Phone coming soon');
  });

  /* ---------- Contact now popup ---------- */
  const modal = document.createElement('div');
  modal.className = 'cmodal'; modal.id = 'contactModal'; modal.hidden = true;
  modal.innerHTML = `
    <div class="cmodal__backdrop" data-close></div>
    <div class="cmodal__card" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="cmodalTitle">
      <button class="cmodal__x" type="button" aria-label="Close" data-close>&times;</button>
      <h2 class="cmodal__title" id="cmodalTitle">Contact us now</h2>
      <p class="cmodal__sub" id="cmodalSub">Leave your details and we'll call you back, or reach us straight away below.</p>
      ${SHERPA.booking ? `<a class="cmodal__book" href="${SHERPA.booking}" target="_blank" rel="noopener" data-booking><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Pick a time instantly</a>
      <p class="cmodal__or"><span>or leave your details</span></p>` : ''}
      <form class="cmodal__form" id="cmodalForm" action="${SHERPA.formspree}" method="POST" novalidate>
        <input type="hidden" name="_subject" value="New Sherpa call-back request" />
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="form__trap" />
        <input name="name" placeholder="Your name" autocomplete="name" required aria-label="Your name" />
        <div class="cmodal__row">
          <input name="phone" type="tel" placeholder="Phone" autocomplete="tel" required aria-label="Phone" />
          <select name="year" aria-label="Year level"><option>Year 12</option><option>Year 11</option><option>Parent</option></select>
        </div>
        <select name="subject" aria-label="Subject"><option value="">Subject (pick one)</option><option>VCE English</option><option>VCE Psychology</option><option>VCE General Maths</option><option>VCE Accounting</option><option>Not sure yet</option></select>
        <button class="cmodal__send" type="submit">Get my free call-back <span aria-hidden="true">&rarr;</span></button>
        <p class="cmodal__note" role="status"></p>
      </form>
      <div class="cmodal__quick">
        ${SHERPA.phone ? `<a href="tel:${telHref}"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>Call</a>
        <a href="sms:${telHref}"><svg viewBox="0 0 24 24"><path d="M4 4h16v12H8l-4 4z"/></svg>Text</a>` : ''}
        <a href="${SHERPA.instagram}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" class="ig-o"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/></svg>Instagram</a>
      </div>
      <p class="cmodal__fine">Free call · No obligation</p>
    </div>`;
  document.body.appendChild(modal);

  // two moods: "Book a free trial" buttons and "Contact now" buttons
  const MODES = {
    trial: { title: 'Book your free trial', sub: 'Leave your details and we\'ll call you to set up your first class. It\'s free, with no payment details needed.', subject: 'New free trial booking', send: 'Book my free trial', fine: 'First class free · No lock-in · No payment details' },
    contact: { title: 'Contact us now', sub: 'Leave your details and we\'ll call you back, or reach us straight away below.', subject: 'New Sherpa call-back request', send: 'Get my free call-back', fine: 'Free call · No obligation' },
  };
  let mode = MODES.contact;
  const setMode = m => {
    mode = MODES[m];
    $('#cmodalTitle', modal).textContent = mode.title;
    $('#cmodalSub', modal).textContent = mode.sub;
    $('input[name=_subject]', modal).value = mode.subject;
    $('.cmodal__send', modal).innerHTML = `${mode.send} <span aria-hidden="true">&rarr;</span>`;
    $('.cmodal__fine', modal).textContent = mode.fine;
    $('.cmodal__note', modal).textContent = '';
  };

  let lastFocus = null;
  const open = (e, m = 'contact', focus = true) => {
    if (e) e.preventDefault();
    setMode(m);
    lastFocus = document.activeElement;
    modal.hidden = false; requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    setTimeout(() => (focus ? $('input[name=name]', modal) : $('.cmodal__card', modal)).focus({ preventScroll: true }), 60);
  };
  const close = () => {
    modal.classList.remove('is-open'); document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, 250);
    if (lastFocus) lastFocus.focus();
  };
  /* open the free trial popup by itself, once per visit:
     on the home page just after the logo intro lands, elsewhere shortly after the page loads */
  (() => {
    const KEY = 'sherpaTrialShown';
    try { if (sessionStorage.getItem(KEY)) return; } catch {}
    const show = () => {
      try { if (sessionStorage.getItem(KEY)) return; } catch {}
      if (!modal.hidden) return;
      try { sessionStorage.setItem(KEY, '1'); } catch {}
      open(null, 'trial', false);   // don't jump the cursor into the form (avoids popping the phone keyboard)
    };
    const root = document.documentElement;
    const later = ms => setTimeout(show, ms);
    if (isHome && root.classList.contains('intro-on') && !root.classList.contains('mark-landed')) {
      const mo = new MutationObserver(() => { if (root.classList.contains('mark-landed')) { mo.disconnect(); later(900); } });
      mo.observe(root, { attributes: true, attributeFilter: ['class'] });
      later(7000);                                    // fallback if the intro is skipped or slow
    } else later(1500);
  })();

  $$('[data-contact]').forEach(b => b.addEventListener('click', e => open(e, 'contact')));
  $$('[data-trial]').forEach(b => b.addEventListener('click', e => open(e, 'trial')));

  /* ---------- Calendly: "Pick a time instantly" opens the booking calendar over the page ---------- */
  let calLoading = null;
  const loadCalendly = () => calLoading || (calLoading = new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true;
    s.onload = () => (window.Calendly ? res() : rej()); s.onerror = rej; document.head.appendChild(s);
  }));
  const openCalendly = e => {
    if (!SHERPA.booking) return;
    e.preventDefault();
    if (!modal.hidden) close();
    loadCalendly()
      .then(() => window.Calendly.initPopupWidget({ url: SHERPA.booking + '?hide_gdpr_banner=1' }))
      .catch(() => window.open(SHERPA.booking, '_blank', 'noopener'));   // if Calendly can't load, open it in a new tab
  };
  $$('[data-booking]').forEach(b => {
    if (!SHERPA.booking) { const wrap = b.closest('[data-booking-wrap]'); (wrap || b).hidden = true; return; }
    b.href = SHERPA.booking;
    b.addEventListener('click', openCalendly);
  });
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', close));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });

  const cform = $('#cmodalForm'), cnote = $('.cmodal__note', modal), csend = $('.cmodal__send', modal);
  cform.addEventListener('submit', async e => {
    e.preventDefault();
    const name = cform.name.value.trim(), phone = cform.phone.value.trim();
    cform.name.classList.toggle('is-error', !name);
    cform.phone.classList.toggle('is-error', phone.replace(/\D/g, '').length < 8);
    if (!name || phone.replace(/\D/g, '').length < 8) { cnote.textContent = 'Please add your name and a phone number we can call.'; cnote.className = 'cmodal__note is-bad'; return; }
    csend.disabled = true; csend.textContent = 'Sending…'; cnote.textContent = '';
    try {
      const res = await fetch(cform.action, { method: 'POST', body: new FormData(cform), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      cform.reset();
      cnote.className = 'cmodal__note is-good';
      cnote.textContent = mode === MODES.trial ? 'Thanks! We\'ll call you shortly to book your free trial.' : 'Thanks! We\'ll call you back shortly.';
    } catch {
      cnote.className = 'cmodal__note is-bad';
      cnote.textContent = 'Sorry, that didn\'t send. Please try again, or message us on Instagram @sherpa_ed.';
    } finally {
      csend.disabled = false; csend.innerHTML = `${mode.send} <span aria-hidden="true">&rarr;</span>`;
    }
  });

  /* ---------- pricing calculator ---------- */
  const calc = $('#calc');
  if (calc) {
    const money = n => '$' + Math.round(n).toLocaleString('en-AU');
    const subj = $('#calcSubjects', calc), subjOut = $('#calcSubjectsOut', calc);
    const refs = $('#calcRefs', calc), refsOut = $('#calcRefsOut', calc);
    const pay = () => $('input[name=calcPay]:checked', calc).value;
    const render = () => {
      const n = +subj.value, r = +refs.value;
      subjOut.textContent = n + (n === 1 ? ' subject' : ' subjects');
      refsOut.textContent = r === 0 ? 'None' : r + (r === 1 ? ' friend' : ' friends');
      const perWeekFull = SHERPA.weekly * n;
      const perWeek = SHERPA.weekly * (1 + (n - 1) * (1 - SHERPA.extraSubjectOff));
      const yearly = perWeek * SHERPA.weeks;
      const full = pay() === 'year';
      const yearTotal = (full ? yearly * (1 - SHERPA.fullYearOff) : yearly) - r * SHERPA.referralCredit;
      const block = perWeek * SHERPA.blockWeeks;
      const saved = perWeekFull * SHERPA.weeks - yearTotal;
      $('#calcWeek', calc).textContent = money(full ? perWeek * (1 - SHERPA.fullYearOff) : perWeek);
      $('#calcPayLabel', calc).textContent = full ? 'Paid once, upfront' : `Per ${SHERPA.blockWeeks}-week block`;
      $('#calcPay', calc).textContent = money(full ? yearTotal : block);
      $('#calcYear', calc).textContent = money(yearTotal);
      $('#calcSave', calc).textContent = saved > 0 ? `You save ${money(saved)} across the year` : 'Standard rate, no discounts applied';
      $('#calcSave', calc).classList.toggle('is-zero', saved <= 0);
      [subj, refs].forEach(i => i.style.setProperty('--fill', ((i.value - i.min) / (i.max - i.min) * 100) + '%'));
    };
    $$('input', calc).forEach(i => i.addEventListener('input', render));
    render();
  }

  /* ---------- subject timeline tabs ---------- */
  const tabs = $$('[data-subject-tab]');
  if (tabs.length) {
    const show = id => {
      tabs.forEach(t => { const on = t.dataset.subjectTab === id; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on); });
      $$('[data-subject-panel]').forEach(p => { p.hidden = p.dataset.subjectPanel !== id; });
    };
    tabs.forEach(t => t.addEventListener('click', () => { show(t.dataset.subjectTab); history.replaceState(null, '', '#' + t.dataset.subjectTab); }));
    const start = location.hash.slice(1);
    show(tabs.some(t => t.dataset.subjectTab === start) ? start : tabs[0].dataset.subjectTab);
  }
})();

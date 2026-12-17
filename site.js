/* Sherpa Education · shared across every page
   - Contact now popup (call / text / Instagram + quick call-back form)
   - menu toggle, scroll reveal and footer year on the inner pages
   - pricing calculator and subject timeline tabs (only where those blocks exist) */

/* ======================= EDIT THESE ======================= */
const SHERPA = {
  phone: '0481 840 013',           // Abhi's mobile. Leave '' to hide Call / Text.
  booking: '',   // Calendly removed: bookings come in through the form only. Put a Calendly link here to bring the calendar step back.
  instagram: 'https://www.instagram.com/sherpa_ed/',
  formspree: 'https://formspree.io/f/mnpdzoqz',
  // pricing (tentative, change any time)
  weekly: 80,                      // $ per subject per week
  weeks: 40,                       // weeks in the year (15 Jan to exams)
  blockWeeks: 5,                   // billing block length
  extraSubjectOff: 0.05,           // 5% off each subject after the first
  fullYearOff: 0.11,               // 11% off paying all 40 weeks upfront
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
      <form class="cmodal__form" id="cmodalForm" action="${SHERPA.formspree}" method="POST" novalidate>
        <input type="hidden" name="_subject" value="New Sherpa call-back request" />
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="form__trap" />
        <input name="name" placeholder="Your name" autocomplete="name" required aria-label="Your name" />
        <input name="email" type="email" placeholder="Email" autocomplete="email" aria-label="Email" class="cmodal__email" />
        <div class="cmodal__row">
          <input name="phone" type="tel" placeholder="Phone" autocomplete="tel" required aria-label="Phone" />
          <select name="year" aria-label="Year level"><option>Year 12</option><option>Year 11</option><option>Parent</option></select>
        </div>
        <fieldset class="subj"><legend class="subj__lbl">Which subjects?</legend><div class="subj__grid"><label class="subj__chip"><input type="checkbox" value="VCE English" /><span><i aria-hidden="true"></i>VCE English</span></label><label class="subj__chip"><input type="checkbox" value="VCE Psychology" /><span><i aria-hidden="true"></i>VCE Psychology</span></label><label class="subj__chip"><input type="checkbox" value="VCE General Maths" /><span><i aria-hidden="true"></i>VCE General Maths</span></label><label class="subj__chip"><input type="checkbox" value="VCE Accounting" /><span><i aria-hidden="true"></i>VCE Accounting</span></label></div><input type="hidden" name="VCE subjects" value="" /></fieldset>
        <button class="cmodal__send" type="submit">Get my free call-back <span aria-hidden="true">&rarr;</span></button>
        <p class="cmodal__note" role="status"></p>
      </form>
      <div class="cmodal__quick">
        ${SHERPA.phone ? `<a href="tel:${telHref}"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z"/></svg>Call</a>
        <a href="sms:${telHref}"><svg viewBox="0 0 24 24"><path d="M4 4h16v12H8l-4 4z"/></svg>Text</a>` : ''}
        <a href="${SHERPA.instagram}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" class="ig-o"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/></svg>Instagram</a>
      </div>
      <p class="cmodal__fine">Free call · No obligation</p>
      <div class="cmodal__cal" hidden></div>
      <button type="button" class="cmodal__back" hidden>&larr; Edit my details</button>
    </div>`;
  document.body.appendChild(modal);

  // two moods: "Book a free trial" buttons and "Contact now" buttons
  const MODES = {
    trial: { title: 'Book your free trial', sub: 'Pop in your details and we\'ll be in touch to set up your free first class.', subject: 'New free trial booking', send: 'Book my free trial', fine: 'Takes 30 seconds · First class free · No payment details' },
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
    $('.cmodal__email', modal).hidden = m !== 'trial';
    resetSteps();
    $('.cmodal__note', modal).textContent = '';
  };

  /* step 2 of the trial popup: the calendar replaces the form, with their details filled in */
  function calQuery(who) {   // their details, passed into Calendly so they never type them twice
    const ph = (who.phone || '').replace(/[^\d+]/g, '');
    const intl = ph.startsWith('0') ? '+61' + ph.slice(1) : ph;
    return 'hide_gdpr_banner=1&hide_event_type_details=1&name=' + encodeURIComponent(who.name) + '&email=' + encodeURIComponent(who.email)
      + (intl ? '&a1=' + encodeURIComponent(intl) : '') + (who.subject ? '&a2=' + encodeURIComponent(who.subject) : '');
  }
  function resetSteps() {
    modal.classList.remove('is-cal');
    const cal = $('.cmodal__cal', modal); cal.hidden = true; cal.innerHTML = '';
    $('.cmodal__back', modal).hidden = true;
  }
  function calendarStep(who) {
    const cal = $('.cmodal__cal', modal);
    const q = calQuery(who);
    return loadCalendly().then(() => {
      modal.classList.add('is-cal');
      $('#cmodalTitle', modal).textContent = 'Pick a time';
      $('#cmodalSub', modal).textContent = 'Last step. Your details are already filled in.';
      cal.hidden = false; cal.innerHTML = '';
      $('.cmodal__back', modal).hidden = false;
      window.Calendly.initInlineWidget({ url: SHERPA.booking + '?' + q, parentElement: cal });
      $('.cmodal__card', modal).scrollTop = 0;
    });
  }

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
      if (!modal.hidden || document.querySelector('.calendly-overlay')) return;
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
  /* "Book a free trial" buttons: on the home page they just scroll down to the booking form at
     the bottom; on every other page they open the free trial popup right there */
  if (!isHome) $$('a[href$="#enquire"]').forEach(b => b.addEventListener('click', e => open(e, 'trial')));

  /* ---------- Calendly: "Pick a time instantly" opens the booking calendar over the page ---------- */
  let calLoading = null;
  const loadCalendly = () => calLoading || (calLoading = new Promise((res, rej) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true;
    s.onload = () => (window.Calendly ? res() : rej()); s.onerror = rej; document.head.appendChild(s);
  }));
  function openBooking() {
    if (!SHERPA.booking) return open(null, 'trial', false);
    if (!modal.hidden) close();
    loadCalendly()
      .then(() => window.Calendly.initPopupWidget({ url: SHERPA.booking + '?hide_gdpr_banner=1' }))
      .catch(() => open(null, 'trial', false));   // Calendly didn't load: show the call-back form instead
  }
  const openCalendly = e => {
    if (!SHERPA.booking) return;
    e.preventDefault();
    if (!modal.hidden) close();
    loadCalendly()
      .then(() => window.Calendly.initPopupWidget({ url: SHERPA.booking + '?hide_gdpr_banner=1' }))
      .catch(() => window.open(SHERPA.booking, '_blank', 'noopener'));   // if Calendly can't load, open it in a new tab
  };
  window.SherpaBook = { url: SHERPA.booking, load: loadCalendly };
  /* subject chips: any number can be ticked; the hidden field sends them as one line */
  function syncSubj(form) {
    const picked = $$('.subj__chip input:checked', form).map(c => c.value).join(', ');
    const hid = form.elements['VCE subjects']; if (hid) hid.value = picked;
    return picked;
  }
  $$('.subj').forEach(fs => {
    const form = fs.closest('form');
    fs.addEventListener('change', () => { if (syncSubj(form)) fs.classList.remove('is-error'); });
    form.addEventListener('reset', () => setTimeout(() => syncSubj(form)));
  });
  /* bottom of the home page: the same two steps as the trial popup */
  const booker = $('#booker'), bform = $('#bookerForm');
  if (booker && bform) {
    const bnote = $('.cmodal__note', bform), bsend = $('.cmodal__send', bform);
    const sendLabel = bsend.innerHTML;
    bform.addEventListener('submit', async e => {
      e.preventDefault();
      const who = { name: bform.name.value.trim(), email: bform.email.value.trim(), phone: bform.phone.value.trim() };
      const bad = { name: !who.name, email: !/^\S+@\S+\.\S+$/.test(who.email), phone: who.phone.replace(/\D/g, '').length < 8, subj: !syncSubj(bform) };
      ['name', 'email', 'phone'].forEach(k => bform.elements[k].classList.toggle('is-error', bad[k]));
      $('.subj', bform).classList.toggle('is-error', bad.subj);
      if (bad.name || bad.email || bad.phone) { bnote.className = 'cmodal__note is-bad'; bnote.textContent = 'Please add your name, email and a phone number.'; return; }
      if (bad.subj) { bnote.className = 'cmodal__note is-bad'; bnote.textContent = 'Please pick at least one subject.'; return; }
      bsend.disabled = true; bsend.textContent = 'Sending…'; bnote.textContent = '';
      try {
        const res = await fetch(bform.action, { method: 'POST', body: new FormData(bform), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
        bform.reset(); bnote.className = 'cmodal__note is-good'; bnote.textContent = 'Thanks! We\'ll call you shortly to book your free trial.';
      } catch {
        bnote.className = 'cmodal__note is-bad'; bnote.textContent = 'Sorry, that didn\'t send. Please try again, or message us on Instagram @sherpa_ed.';
      } finally {
        bsend.disabled = false; bsend.innerHTML = sendLabel;
      }
    });
  }
  $$('[data-booking]').forEach(b => {
    if (!SHERPA.booking) { const wrap = b.closest('[data-booking-wrap]'); (wrap || b).hidden = true; return; }
    b.href = SHERPA.booking;
    b.addEventListener('click', openCalendly);
  });
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', close));
  $('.cmodal__back', modal).addEventListener('click', () => setMode('trial'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });

  const cform = $('#cmodalForm'), cnote = $('.cmodal__note', modal), csend = $('.cmodal__send', modal);
  cform.addEventListener('submit', async e => {
    e.preventDefault();
    const name = cform.name.value.trim(), phone = cform.phone.value.trim(), email = cform.email.value.trim();
    const trial = mode === MODES.trial;
    const badEmail = trial && !/^\S+@\S+\.\S+$/.test(email);
    cform.email.classList.toggle('is-error', badEmail);
    if (badEmail && name && phone.replace(/\D/g, '').length >= 8) { cnote.textContent = 'Please add an email so we can send your booking.'; cnote.className = 'cmodal__note is-bad'; return; }
    const subj = { value: syncSubj(cform) };
    const badSubj = trial && !subj.value; $('.subj', cform).classList.toggle('is-error', badSubj);
    if (badSubj && name && phone.replace(/\D/g, '').length >= 8 && !badEmail) { cnote.textContent = 'Please pick at least one subject.'; cnote.className = 'cmodal__note is-bad'; return; }
    cform.name.classList.toggle('is-error', !name);
    cform.phone.classList.toggle('is-error', phone.replace(/\D/g, '').length < 8);
    if (!name || phone.replace(/\D/g, '').length < 8) { cnote.textContent = 'Please add your name and a phone number we can call.'; cnote.className = 'cmodal__note is-bad'; return; }
    csend.disabled = true; csend.textContent = 'Sending…'; cnote.textContent = '';
    try {
      const res = await fetch(cform.action, { method: 'POST', body: new FormData(cform), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error();
      const who = { name, email, phone, subject: subj.value };
      cnote.className = 'cmodal__note is-good';
      if (trial && SHERPA.booking) {
        // step 2: the calendar, inside the same popup
        await calendarStep(who).then(() => cform.reset()).catch(() => { cform.reset(); cnote.textContent = 'Thanks! We\'ll call you shortly to book your free trial.'; });
      } else {
        cform.reset();
        cnote.textContent = mode === MODES.trial ? 'Thanks! We\'ll call you shortly to book your free trial.' : 'Thanks! We\'ll call you back shortly.';
      }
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
      // full-year price is rounded to the nearest $10 (1 subject: $2,848 -> $2,850)
      const yearTotal = (full ? Math.round(yearly * (1 - SHERPA.fullYearOff) / 10) * 10 : yearly) - r * SHERPA.referralCredit;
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

/* VCE English program screenshots: turn each row into an endless sliding strip.
   The set of screenshots is repeated until it's wider than the strip, then doubled,
   so sliding by half the track loops seamlessly. */
(() => {
  document.querySelectorAll('.sprog__shots').forEach(box => {
    const shots = [...box.children];
    const track = document.createElement('div');
    track.className = 'sprog__track';
    box.appendChild(track);
    const copies = Math.max(1, Math.ceil(6 / shots.length));   // at least ~6 shots per half, enough to fill wide screens
    for (let half = 0; half < 2; half++)
      for (let i = 0; i < copies; i++)
        shots.forEach(s => {
          const c = (half === 0 && i === 0) ? s : s.cloneNode(true);
          if (c !== s) { c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1; }
          track.appendChild(c);
        });
    track.style.setProperty('--dur', (shots.length * copies * 7) + 's');   // ~7s per screenshot
  });
})();

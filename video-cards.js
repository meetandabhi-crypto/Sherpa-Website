/* Sherpa Education · video testimonial cards (home page rail + testimonials page)
   - videos play by themselves, muted and looping, while they're on screen
     (browsers only allow autoplay without sound), and pause when scrolled away
   - "Tap for sound" turns the sound on, restarts that video from the start and
     shows the normal controls; any other video with sound on is paused */
(() => {
  const vids = [...document.querySelectorAll('.vid video')];
  if (!vids.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  const withSound = v => {
    vids.forEach(o => { if (o !== v && !o.muted) { o.pause(); } });
    v.muted = false; v.loop = false; v.controls = true; v.currentTime = 0;
    v.closest('.vid').classList.add('has-sound');
    v.play().catch(() => {});
  };

  vids.forEach(v => {
    const box = v.closest('.vid');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');

    // the old big play button now just turns the sound on
    const play = box.querySelector('.vid__play');
    if (play) play.remove();
    const snd = document.createElement('button');
    snd.type = 'button'; snd.className = 'vid__sound';
    snd.innerHTML = SPEAKER + '<span>Tap for sound</span>';
    snd.addEventListener('click', e => { e.stopPropagation(); withSound(v); });
    box.appendChild(snd);
    // tapping the video itself while muted also turns the sound on
    v.addEventListener('click', () => { if (v.muted) withSound(v); });

    v.addEventListener('ended', () => {   // after watching with sound, go back to silent looping
      v.muted = true; v.loop = true; v.controls = false; box.classList.remove('has-sound');
      if (box.dataset.visible === '1') v.play().catch(() => {});
    });
  });

  if (reduce) return;   // people who've asked for less motion keep tap-to-play
  const io = new IntersectionObserver(entries => entries.forEach(({ target: v, isIntersecting }) => {
    v.closest('.vid').dataset.visible = isIntersecting ? '1' : '0';
    if (isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; if (v.muted) v.play().catch(() => {}); }
    else if (v.muted) v.pause();
  }), { threshold: 0.5 });
  vids.forEach(v => io.observe(v));
})();

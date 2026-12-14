(() => {
  const refs = document.querySelectorAll('.site-content a.footnote[href^="#"]');
  if (!refs.length) return;

  const preview = document.createElement('div');
  preview.className = 'markdown-body footnote-preview';
  let active;
  let timer;
  let touchRef;
  let pinned = false;

  function close() {
    clearTimeout(timer);
    preview.remove();
    active = null;
    pinned = false;
  }

  function leave() {
    // Allow the pointer to cross the gap between the link and the preview.
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!pinned && !active?.matches(':focus-visible, :hover') &&
          !preview.matches(':hover, :focus-within')) close();
    }, 200);
  }

  function position() {
    if (!active) return;
    const rect = active.getBoundingClientRect();
    const margin = 12;
    const gap = 8;
    const { clientWidth, clientHeight } = document.documentElement;
    if (rect.bottom < 0 || rect.top > clientHeight) return close();
    const left = rect.left + (rect.width - preview.offsetWidth) / 2;
    const above = rect.top - preview.offsetHeight - gap;
    preview.style.left = Math.max(margin, Math.min(left, clientWidth - preview.offsetWidth - margin)) + 'px';
    preview.style.top = (above >= margin ? above : rect.bottom + gap) + 'px';
  }

  function show(ref, note, pin = false) {
    clearTimeout(timer);
    pinned = pin;
    if (active === ref) return;
    active = ref;
    const copy = note.cloneNode(true);
    copy.querySelectorAll('.reversefootnote, script').forEach(el => el.remove());
    copy.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    preview.replaceChildren(...copy.childNodes);
    document.body.append(preview);
    preview.scrollTop = 0;
    position();
  }

  // Some mobile browsers send a MouseEvent for click, without pointerType.
  document.addEventListener('pointerdown', event => {
    touchRef = event.pointerType === 'touch' ? event.target.closest('a.footnote') : null;
    if (pinned && !active.contains(event.target) && !preview.contains(event.target)) close();
  }, true);
  document.addEventListener('pointercancel', () => { touchRef = null; });

  for (const ref of refs) {
    const note = document.getElementById(decodeURIComponent(ref.hash.slice(1)));
    if (!note) continue;
    ref.setAttribute('aria-describedby', note.id);
    ref.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') show(ref, note);
    });
    ref.addEventListener('focus', () => {
      if (touchRef !== ref && ref.matches(':focus-visible')) show(ref, note);
    });
    ref.addEventListener('pointerleave', leave);
    ref.addEventListener('blur', leave);
    ref.addEventListener('click', event => {
      const tap = event.pointerType === 'touch' ||
        (event.detail > 0 && !event.pointerType &&
          (touchRef === ref || matchMedia('(hover: none)').matches));
      touchRef = null;
      if (!tap) return close();
      event.preventDefault();
      if (pinned && active === ref) close();
      else show(ref, note, true);
    });
  }

  preview.addEventListener('pointerleave', leave);
  preview.addEventListener('focusout', leave);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  window.addEventListener('scroll', position, { passive: true });
  window.addEventListener('resize', position);
})();

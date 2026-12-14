---
layout: null
---
(() => {
  const previews = new Map([
    {% assign entries = site.posts | concat: site.interactives %}
    {% for entry in entries %}{% if entry.blurb %}
    [{{ entry.url | relative_url | jsonify }}, { title: {{ entry.title | jsonify }}, html: {{ entry.blurb | markdownify | strip | jsonify }} }],
    {% endif %}{% endfor %}
  ]);
  const site = new URL({{ site.url | jsonify }});
  const refs = document.querySelectorAll('.site-content a[href]');

  const preview = document.createElement('div');
  preview.className = 'markdown-body footnote-preview';
  let active;
  let timer;
  let hoverTimer;
  let touchRef;
  let pinned = false;

  function close() {
    clearTimeout(hoverTimer);
    clearTimeout(timer);
    preview.remove();
    active = null;
    pinned = false;
  }

  function leave() {
    // Allow the pointer to cross the gap between the link and the preview.
    clearTimeout(hoverTimer);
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
    if (preview.classList.contains('list-blurb') &&
        rect.right + gap + preview.offsetWidth <= clientWidth - margin) {
      preview.style.left = rect.right + gap + 'px';
      preview.style.top = Math.max(margin, Math.min(rect.top, clientHeight - preview.offsetHeight - margin)) + 'px';
      return;
    }
    const left = rect.left + (rect.width - preview.offsetWidth) / 2;
    const above = rect.top - preview.offsetHeight - gap;
    preview.style.left = Math.max(margin, Math.min(left, clientWidth - preview.offsetWidth - margin)) + 'px';
    preview.style.top = (above >= margin ? above : rect.bottom + gap) + 'px';
  }

  function show(ref, note, pin = false) {
    clearTimeout(hoverTimer);
    clearTimeout(timer);
    pinned = pin;
    if (active === ref) return;
    active = ref;
    const isPost = typeof note.html === 'string';
    const inline = isPost && ref.closest('.post-content') && !ref.closest('.related-posts');
    preview.classList.toggle('list-blurb', isPost && !inline);
    const copy = isPost ? document.createElement('div') : note.cloneNode(true);
    if (isPost) copy.innerHTML = note.html;
    if (inline) {
      const author = document.createElement('div');
      author.className = 'blurb-author';
      author.textContent = {{ site.title | jsonify }};
      const title = document.createElement('strong');
      title.textContent = note.title;
      copy.prepend(author, title);
    }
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
    if (!ref.matches('a.footnote[href^="#"]')) {
      if (ref.origin !== location.origin && ref.origin !== site.origin) continue;
      const path = ref.pathname.replace(/\/?$/, '/');
      const blurb = previews.get(path);
      if (!blurb || path === location.pathname) continue;
      function schedule() {
        clearTimeout(timer);
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => show(ref, blurb), 250);
      }
      ref.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'touch') schedule();
      });
      ref.addEventListener('focus', () => {
        if (ref.matches(':focus-visible')) schedule();
      });
      ref.addEventListener('pointerleave', leave);
      ref.addEventListener('blur', leave);
      ref.addEventListener('click', close);
      continue;
    }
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

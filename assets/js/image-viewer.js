(() => {
  if (!window.HTMLDialogElement?.prototype.showModal) return;

  const images = document.querySelectorAll('.post-content img');
  if (!images.length) return;

  const viewer = document.createElement('dialog');
  viewer.className = 'image-viewer';
  viewer.setAttribute('aria-label', 'Expanded image');
  viewer.innerHTML = `
    <div class="image-tools">
      <a target="_blank" rel="noopener">Open original</a>
      <button type="button">Zoom in</button>
      <button type="button" autofocus>Close</button>
    </div>
    <div class="image-stage"><img alt=""></div>`;
  document.body.append(viewer);
  const [zoom, close] = viewer.querySelectorAll('button');
  const stage = viewer.querySelector('.image-stage');
  const photo = stage.querySelector('img');
  const original = viewer.querySelector('a');

  function fit() {
    photo.classList.remove('zoomed');
    photo.style.width = '';
    zoom.textContent = 'Zoom in';
  }

  function toggleZoom(event) {
    if (photo.style.width) return fit();
    const rect = photo.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    // Keep the tapped part of the chart in view when it expands.
    const x = event.target === photo ? (event.clientX - rect.left) / rect.width : 0.5;
    const y = event.target === photo ? (event.clientY - rect.top) / rect.height : 0.5;
    photo.classList.add('zoomed');
    photo.style.width = Math.max(rect.width * 2, photo.naturalWidth) + 'px';
    stage.scrollLeft = x * photo.offsetWidth - stage.clientWidth / 2;
    stage.scrollTop = y * photo.offsetHeight - stage.clientHeight / 2;
    zoom.textContent = 'Fit to screen';
  }

  zoom.onclick = photo.onclick = toggleZoom;
  close.onclick = () => viewer.close();
  stage.onclick = event => {
    if (event.target === stage) viewer.close();
  };
  viewer.onclose = () => photo.removeAttribute('src');

  for (const image of images) {
    if (image.closest('button, summary, [role="button"]')) continue;
    const link = image.closest('a');
    if (link && (link.href !== image.src || link.hasAttribute('download'))) continue;
    const trigger = link || image;
    trigger.setAttribute('aria-haspopup', 'dialog');
    image.classList.add('expandable-image');
    if (!link) {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      // Keep the button name in sync when a chart changes its alt text.
      image.setAttribute('aria-description', 'Expand image');
    }
    function open(event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      fit();
      photo.style.setProperty('--ratio', image.naturalWidth / image.naturalHeight);
      original.href = photo.src = image.src;
      photo.alt = image.alt;
      viewer.showModal();
    }
    trigger.addEventListener('click', open);
    if (!link) image.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') open(event);
    });
  }
})();

(() => {
  const image = document.querySelector('.post-content img[src$="/g20-cultures/country-scores.png"]');
  const expand = image?.closest('a');
  if (!expand || !window.ResizeObserver) return;
  const chart = image.closest('p');

  // Bartlett scores from g20-culture-ratings/results/country-scores.csv.
  // Last two pairs are label offsets for wide and narrow plots.
  const rows = [
    ['Argentina', -0.82364968, -0.27621209, [0, -20], [0, -16]],
    ['Australia', -0.24315763, 0.42275144, [-12, -5], [-9, -5]],
    ['Brazil', 0.14984023, 0.82343756, [-13, 0], [-9, 0]],
    ['Canada', 1.38448635, 1.34940232, [-12, -5], [-9, -5]],
    ['China', 0.27710194, -0.93861999, [-13, 8], [-9, 8]],
    ['France', 0.32067715, 0.73168140, [0, -36], [-18, -31]],
    ['Germany', 0.52079307, 0.39054268, [12, 5], [9, 6]],
    ['India', 0.31309676, -0.88608897, [13, -8], [9, -8]],
    ['Indonesia', -1.63736556, -1.04229038, [0, -20], [0, -16]],
    ['Italy', 0.57578264, 0.92390318, [0, -19], [-9, -34]],
    ['Japan', 0.86305080, 1.04172406, [0, -19], [0, -17]],
    ['Mexico', 1.55704138, 0.79698471, [0, 20], [0, 18]],
    ['Russia', -0.55917248, -1.22539786, [0, 20], [0, 16]],
    ['Saudi Arabia', -1.61257823, -2.05773150, [12, 0], [9, -1]],
    ['South Africa', -1.01955645, -0.30734421, [-13, 0], [-9, 3]],
    ['South Korea', -0.29357509, 0.26288443, [-13, 7], [-9, 8]],
    ['Turkey', -1.42127481, -1.20431406, [0, 21], [9, 4]],
    ['U.K.', 1.64845962, 1.19468729, [13, 1], [7, -18]],
  ].map(([name, x, y, wide, narrow]) => ({name, x, y, wide, narrow}));
  const mean = fn => rows.reduce((sum, row) => sum + fn(row), 0) / rows.length;
  const mx = mean(d => d.x), my = mean(d => d.y);
  const slope = mean(d => (d.x - mx) * (d.y - my)) / mean(d => (d.x - mx) ** 2);
  const predict = x => my + slope * (x - mx);
  const colors = {'Above trend': '#008878', 'Below trend': '#e34b19'};
  for (const d of rows) {
    d.gap = d.y - predict(d.x);
    d.group = d.gap > 0 ? 'Above trend' : 'Below trend';
  }
  const fmt = n => (n < 0 ? '−' : '+') + Math.abs(n).toFixed(2);
  function node(tag, cls, text = '') {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  }
  const title = node('span', 'relevance-title', 'How Americans rate G20 countries’ cultures');
  const download = node('a', 'relevance-download');
  download.href = image.src;
  download.download = 'country-scores.png';
  download.title = 'Download chart as PNG';
  download.setAttribute('aria-label', download.title);
  download.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
  title.append(download);
  const note = node('span', 'relevance-note', 'Food, music and athletes · The dotted line shows the trend across 18 countries.');
  const legend = node('span', 'continent-legend');
  legend.setAttribute('role', 'group');
  legend.setAttribute('aria-label', 'Highlight countries by position relative to the trend');
  const stage = node('span', 'population-stage');
  const tip = node('span', 'population-tip');
  tip.hidden = true;
  const controls = node('span', 'population-controls');
  const select = node('select', '');
  select.setAttribute('aria-label', 'Find a country');
  select.add(new Option('Find a country…', ''));
  for (const d of rows) select.add(new Option(d.name, d.name));
  const details = node('span', 'population-details');
  details.setAttribute('aria-live', 'polite');
  controls.append(select, details);
  const credit = node('span', 'figure-credit');
  credit.append(node('span', '', 'Pew Research Center · U.S. adults, September 2026'),
    node('strong', '', 'stanichor.net · Dec 2026'));

  let selected, hovered, filter = '', preview = '', width, height, svg;
  function render() {
    const active = preview || filter;
    const current = hovered || selected;
    for (const button of legend.children) {
      button.classList.toggle('muted', !!active && button.textContent !== active);
      button.setAttribute('aria-pressed', String(button.textContent === filter));
    }
    for (const d of rows) {
      const muted = active && d.group !== active;
      d.mark.setAttribute('opacity', muted ? .13 : current && current !== d ? .36 : 1);
      d.ring.setAttribute('visibility', current === d && !muted ? 'visible' : 'hidden');
    }
    tip.hidden = !hovered;
    if (!hovered) return;
    const d = hovered;
    tip.replaceChildren(node('strong', '', d.name));
    for (const [key, value] of [['Familiarity', d.x], ['Favorability', d.y],
      ['Trend', predict(d.x)], ['Gap', d.gap]]) {
      const line = node('span', '', key);
      line.append(node('b', '', fmt(value)));
      tip.append(line);
    }
    const x = d.cx * stage.clientWidth / width, y = d.cy * stage.clientHeight / height;
    tip.style.left = Math.max(0, Math.min(stage.clientWidth - tip.offsetWidth, x - tip.offsetWidth / 2)) + 'px';
    const above = y > tip.offsetHeight + 22 && (d.gap > 0 || y + tip.offsetHeight + 22 > stage.clientHeight);
    tip.style.top = (above ? y - tip.offsetHeight - 21 : y + 21) + 'px';
  }
  function choose(d) {
    hovered = selected = d;
    if (filter !== d?.group) filter = '';
    select.value = d?.name || '';
    details.textContent = d ? 'Familiarity ' + fmt(d.x) + ' · Favorability ' + fmt(d.y) +
      ' · Trend ' + fmt(predict(d.x)) + ' · Gap ' + fmt(d.gap) : '';
    render();
  }
  for (const [group, color] of Object.entries(colors)) {
    const button = node('button', '', group);
    button.type = 'button';
    button.style.setProperty('--continent', color);
    button.onpointerenter = e => { if (e.pointerType !== 'touch') { preview = group; render(); } };
    button.onfocus = () => { if (button.matches(':focus-visible')) { preview = group; render(); } };
    button.onblur = button.onpointerleave = () => { preview = ''; render(); };
    button.onclick = () => {
      preview = '';
      const wasActive = filter === group;
      choose();
      filter = wasActive ? '' : group;
      render();
    };
    legend.append(button);
  }
  select.onchange = () => choose(rows.find(d => d.name === select.value));
  function draw() {
    const narrow = stage.clientWidth < 580;
    width = narrow ? 360 : 800;
    height = narrow ? 502 : 708;
    const x = n => narrow ? 195 + 78 * n : 423 + 174 * n;
    const y = n => narrow ? 208 - 112 * n : 294 - 158 * n;
    const left = narrow ? 31 : 84, right = narrow ? 356 : 762;
    const bottom = narrow ? 455 : 635;
    const radius = narrow ? 4 : 5.4;
    function add(tag, attrs, parent) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
      if (parent) parent.append(el);
      return el;
    }
    svg = add('svg', {viewBox: '0 0 ' + width + ' ' + height, role: 'img', 'aria-label': image.alt});
    const line = (x1,y1,x2,y2,stroke,extra={},parent=svg) =>
      add('line', {x1,y1,x2,y2,stroke,...extra}, parent);
    function label(text, x, y, anchor, size, bold, parent=svg, fill='#102e48') {
      const t = add('text', {x,y,'text-anchor':anchor,'dominant-baseline':'central',
        'font-size':size,'font-weight':bold ? 700 : 400,fill}, parent);
      t.textContent = text;
      return t;
    }
    label('Favorability ↑', 0, 16, 'start', narrow ? 13 : 16, true);
    label('Factor correlation   +0.83', width, 16, 'end', narrow ? 12 : 15, true);
    label('Familiarity →', x(0), height - 13, 'middle', narrow ? 13 : 16, true);
    for (let n = -2; n <= 1.5; n += .5) {
      const color = n ? '#e3eaf0' : '#a9bac9';
      const tick = String(n).replace('-', '−');
      line(left, y(n), right, y(n), color);
      label(tick, left - (narrow ? 5 : 14), y(n), 'end', narrow ? 11 : 13, false, svg, '#506981');
      if (n > -2) {
        line(x(n), 36, x(n), bottom, color);
        label(tick, x(n), bottom + 15, 'middle', narrow ? 11 : 13, false, svg, '#506981');
      }
    }
    line(x(-1.82), y(predict(-1.82)), x(1.84), y(predict(1.84)), '#70889f',
      {'stroke-dasharray':'3 5','stroke-width':narrow ? 1.6 : 2.3});
    for (const d of rows) {
      const color = colors[d.group];
      const cx = d.cx = x(d.x), cy = d.cy = y(d.y);
      const g = d.mark = add('g', {'data-country':d.name}, svg);
      const [dx,dy] = narrow ? d.narrow : d.wide;
      line(cx,cy,cx,y(predict(d.x)),color,{'stroke-width':narrow ? 1.5 : 2,opacity:.62},g);
      if (Math.abs(dy) > 25) line(cx,cy,cx+dx,cy+dy+9,'#72899a',{},g);
      d.ring = add('circle',{cx,cy,r:radius+3,fill:'white',stroke:color,'stroke-width':1.5},g);
      add('circle',{cx,cy,r:radius,fill:color},g);
      label(d.name,cx+dx,cy+dy,dx===0?'middle':dx<0?'end':'start',narrow?12:15,Math.abs(d.gap)>.6,g);
    }
    stage.replaceChildren(svg, tip);
    render();
  }
  function hit(e) {
    const target = e.target.closest('[data-country]');
    const box = svg.getBoundingClientRect();
    let nearest, best = e.pointerType === 'touch' ? 23 : 12;
    for (const d of rows) {
      if (filter && d.group !== filter) continue;
      if (target === d.mark && e.target.tagName !== 'circle') return d;
      const distance = Math.hypot(e.clientX-box.left-d.cx*box.width/width, e.clientY-box.top-d.cy*box.height/height);
      if (distance < best) { best = distance; nearest = d; }
    }
    return nearest;
  }
  stage.onpointermove = e => {
    if (e.pointerType === 'touch') return;
    const d = hit(e);
    if (hovered !== d) { hovered = d; render(); }
  };
  stage.onpointerleave = e => { if (e.pointerType !== 'touch') { hovered = null; render(); } };
  stage.onclick = e => {
    const d = hit(e);
    if (d || selected || filter) choose(d === selected ? null : d);
    else expand.click();
  };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { preview = ''; choose(); }
  });
  document.addEventListener('pointerdown', e => {
    if (!chart.contains(e.target) && (selected || hovered || filter)) choose();
  });
  expand.setAttribute('aria-label', 'Open full-size G20 culture chart');
  image.removeAttribute('srcset');
  chart.classList.add('relevance-plot', 'g20-chart');
  chart.append(title, note, legend, stage, controls, credit);
  draw();
  new ResizeObserver(() => {
    if ((stage.clientWidth < 580) !== (width === 360)) draw();
    else if (hovered) render();
  }).observe(stage);
})();

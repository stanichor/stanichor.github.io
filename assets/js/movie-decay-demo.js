/* Interactive illustration of the equation in the math explanation. */
(() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const DEFAULTS = { weight: .30, rate: 1.45, exponent: .80, weeks: 52 };
  const SERIES = [
    ['transient', 'Transient', '#216b94'],
    ['sustained', 'Sustained', '#b85f25'],
    ['total', 'Total interest', '#168176'],
  ];

  function evaluate(t, weight, rate, exponent) {
    const transient = weight * Math.exp(-rate * t);
    const sustained = (1 - weight) * (1 + t) ** -exponent;
    return { transient, sustained, total: transient + sustained };
  }

  function curve(parameters, count = 520) {
    return Array.from({ length: count + 1 }, (_, i) => {
      const week = parameters.weeks * i / count;
      return { week, ...evaluate(week, parameters.weight, parameters.rate, parameters.exponent) };
    });
  }

  function path(points, field, width, height, margin) {
    const end = points[points.length - 1].week;
    return points.map((point, i) => {
      const x = margin.left + point.week / end * (width - margin.left - margin.right);
      const y = margin.top + (1 - point[field]) * (height - margin.top - margin.bottom);
      return `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`;
    }).join('');
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { DEFAULTS, evaluate, curve, path };
  if (typeof document === 'undefined') return;

  function svgNode(tag, attributes, text) {
    const node = document.createElementNS(NS, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function mount(root) {
    const get = key => root.querySelector(`[data-demo="${key}"]`);
    const chart = get('chart'), controls = ['weight', 'rate', 'exponent', 'weeks'].map(get);
    const hidden = new Set();
    let frame = null;

    function render() {
      frame = null;
      const [weight, rate, exponent, weeks] = controls.map(input => Number(input.value));
      get('weight-value').textContent = `${Math.round(weight * 100)}%`;
      get('rate-value').textContent = rate.toFixed(2);
      get('exponent-value').textContent = exponent.toFixed(2);
      const width = Math.round(chart.getBoundingClientRect().width);
      // The enclosing disclosure starts closed. Draw at its real width on opening.
      if (width <= 0) return;
      const height = width < 500 ? 290 : 355;
      const margin = { left: width < 500 ? 47 : 58, right: 16, top: 18, bottom: 48 };
      const plotWidth = width - margin.left - margin.right;
      const plotHeight = height - margin.top - margin.bottom;
      const x = week => margin.left + week / weeks * plotWidth;
      const y = value => margin.top + (1 - value) * plotHeight;
      const svg = svgNode('svg', { viewBox: `0 0 ${width} ${height}`, width, height, role: 'img',
        'aria-label': `Illustrative decay over ${weeks} weeks: initial transient share ${Math.round(weight * 100)}%, lambda ${rate.toFixed(2)}, k ${exponent.toFixed(2)}.` });
      svg.append(svgNode('title', {}, 'Transient and sustained attention, and their sum'));
      const grid = svgNode('g', { class: 'movie-demo-grid' });
      for (const value of [0, .25, .5, .75, 1]) {
        const yy = y(value);
        grid.append(svgNode('line', { x1: margin.left, x2: width - margin.right, y1: yy, y2: yy }));
        svg.append(svgNode('line', { class: 'movie-demo-tick', x1: margin.left - 4, x2: margin.left, y1: yy, y2: yy }));
        svg.append(svgNode('text', { class: 'movie-demo-label', x: margin.left - 9, y: yy + 4, 'text-anchor': 'end' }, `${value * 100}%`));
      }
      const ticks = { 13: [0,3,6,9,13], 26: [0,6,13,19,26], 52: [0,13,26,39,52], 104: [0,26,52,78,104] }[weeks];
      for (const week of ticks) {
        const xx = x(week);
        grid.append(svgNode('line', { x1: xx, x2: xx, y1: margin.top, y2: height - margin.bottom }));
        svg.append(svgNode('line', { class: 'movie-demo-tick', x1: xx, x2: xx, y1: height - margin.bottom, y2: height - margin.bottom + 4 }));
        svg.append(svgNode('text', { class: 'movie-demo-label', x: xx, y: height - margin.bottom + 20, 'text-anchor': 'middle' }, String(week)));
      }
      svg.prepend(grid);
      svg.append(svgNode('text', { class: 'movie-demo-axis', x: margin.left + plotWidth / 2,
        y: height - 6, 'text-anchor': 'middle' }, 'Weeks elapsed'));
      const points = curve({ weight, rate, exponent, weeks });
      for (const [field, label, color] of SERIES) {
        if (hidden.has(field)) continue;
        svg.append(svgNode('path', { d: path(points, field, width, height, margin), fill: 'none',
          stroke: color, 'stroke-width': field === 'total' ? 3 : 2.4,
          'stroke-linejoin': 'round', 'data-curve': field }));
      }
      chart.replaceChildren(svg);
      const visible = SERIES.filter(([key]) => !hidden.has(key));
      const end = evaluate(weeks, weight, rate, exponent);
      const summary = visible.map(([key, label]) =>
        `${label} at week ${weeks}: ${(end[key] * 100).toFixed(2)}% of initial total.`).join(' ');
      svg.setAttribute('aria-label', svg.getAttribute('aria-label') + ' ' + (summary || 'All curves hidden.'));
      chartData.table(chart, 'Weekly interest as a percentage of initial total',
        ['Week', ...visible.map(([, label]) => label)],
        () => curve({ weight, rate, exponent, weeks }, weeks).map(point =>
          [point.week, ...visible.map(([key]) => (100 * point[key]).toFixed(2) + '%')]));

    }

    function schedule() {
      if (frame === null) frame = requestAnimationFrame(render);
    }

    for (const input of controls) {
      input.disabled = false;
      input.addEventListener('input', schedule);
      input.addEventListener('change', schedule);
    }
    for (const button of root.querySelectorAll('[data-demo-series]')) {
      button.hidden = false;
      button.addEventListener('click', () => {
        const field = button.dataset.demoSeries;
        if (hidden.has(field)) hidden.delete(field); else hidden.add(field);
        button.setAttribute('aria-pressed', String(!hidden.has(field)));
        schedule();
      });
    }
    get('reset').disabled = false;
    get('reset').addEventListener('click', () => {
      for (const key of Object.keys(DEFAULTS)) get(key).value = DEFAULTS[key];
      hidden.clear();
      for (const button of root.querySelectorAll('[data-demo-series]')) button.setAttribute('aria-pressed', 'true');
      schedule();
    });
    get('status').hidden = true;
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(schedule).observe(chart);
    else window.addEventListener('resize', schedule);
    root.closest('details')?.addEventListener('toggle', schedule);
    render();
  }

  document.querySelectorAll('[data-decay-demo]').forEach(mount);
})();

/* Saved posterior curves for the movie staying-power appendix. No dependencies. */
(() => {
  'use strict';
  const COLORS = ['var(--movie-series-0)', 'var(--movie-series-1)'];
  const NS = 'http://www.w3.org/2000/svg';
  const DAY = 86400000;

  function validateMovie(data, entry) {
    if (data.version !== 2 || data.id !== entry.id || data.title !== entry.title
        || data.peak_date !== entry.peak_date || data.first_week !== entry.first_week) {
      throw new Error('The movie data do not match the catalog.');
    }
    const count = entry.last_week - entry.first_week + 1;
    for (const key of ['observed', 'exponential', 'power_law', 'total', 'lower_90', 'upper_90']) {
      if (!Array.isArray(data[key]) || data[key].length !== count
          || data[key].some(value => !(key === 'observed' && value === null)
            && (!Number.isFinite(value) || value < 0 || (key === 'observed' && value === 0)))) {
        throw new Error('The weekly curve data are incomplete.');
      }
    }
    if (data.total.some((value, i) => data.lower_90[i] <= 0 || value <= 0
        || data.lower_90[i] > value || value > data.upper_90[i])) throw new Error('Invalid credible interval.');
    for (const key of ['rate', 'power_exponent', 'weight', 'half_life']) {
      const p = data.parameters?.[key];
      if (!p || ![p.lower_90, p.median, p.upper_90].every(v => Number.isFinite(v) && v > 0)
          || p.lower_90 > p.median || p.median > p.upper_90 || (key === 'weight' && p.upper_90 >= 1)) {
        throw new Error('Invalid parameter summary.');
      }
    }
    if (!Number.isFinite(entry.peak) || entry.peak <= 0) throw new Error('Invalid linked peak.');
    return data;
  }

  function makeSeries(data, entry, shared) {
    const multiplier = shared ? entry.peak / 100 : 1;
    return {
      id: entry.id, title: entry.title, first: data.first_week, last: entry.last_week,
      peakDate: entry.peak_date, parameters: data.parameters,
      points: data.exponential.map((value, index) => {
        const exponential = value * multiplier;
        const power = data.power_law[index] * multiplier;
        return { week: data.first_week + index,
          observed: data.observed[index] === null ? null : data.observed[index] * multiplier,
          exponential, power, total: data.total[index] * multiplier,
          lower: data.lower_90[index] * multiplier, upper: data.upper_90[index] * multiplier };
      }),
    };
  }

  function niceStep(span, target) {
    const rough = span / Math.max(1, target);
    const power = 10 ** Math.floor(Math.log10(rough || 1));
    const fraction = rough / power;
    return (fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10) * power;
  }

  function domain(series, logarithmic, observed, width, interval = false) {
    const end = Math.max(...series.map(film => film.last), 1);
    const values = [];
    for (const film of series) for (const p of film.points) {
      // Tiny exponential tails must not stretch the log axis by hundreds of orders.
      if (p.total > 0) values.push(p.total);
      if (interval) values.push(p.lower, p.upper);
      if (observed && p.observed !== null && p.observed > 0) values.push(p.observed);
    }
    let low = Math.min(...values), high = Math.max(...values);
    let yTicks;
    if (logarithmic) {
      const a = Math.floor(Math.log10(low)), b = Math.max(a + 1, Math.ceil(Math.log10(high)));
      low = 10 ** a; high = 10 ** b;
      const stride = Math.max(1, Math.ceil((b - a) / 6));
      yTicks = [];
      for (let power = a; power <= b; power += stride) yTicks.push(10 ** power);
      if (yTicks[yTicks.length - 1] !== high) yTicks.push(high);
    } else {
      const step = niceStep(high * 1.05, 5);
      low = 0; high = Math.ceil(high * 1.05 / step) * step;
      yTicks = [];
      for (let value = 0; value <= high + step / 100; value += step) yTicks.push(value);
    }
    const step = niceStep(end, width < 450 ? 4 : 7);
    const xTicks = [];
    for (let value = 0; value <= end; value += step) xTicks.push(value);
    return { x: [0, end], y: [low, high], xTicks, yTicks };
  }

  function linePath(points, field, x, y, logarithmic) {
    let penDown = false;
    return points.map(point => {
      const value = point[field];
      if (value === null || !Number.isFinite(value) || (logarithmic && value <= 0)) {
        penDown = false;
        return '';
      }
      const command = penDown ? 'L' : 'M'; penDown = true;
      // Keep values far outside the visible log range numerically manageable.
      return `${command}${x(point.week).toFixed(2)},${Math.max(-10000, Math.min(10000, y(value))).toFixed(2)}`;
    }).join('');
  }

  function format(value) {
    if (value === null) return 'Not reported';
    return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  }

  function formatTick(value) {
    if (value > 0 && value < .01) return value.toExponential(0);
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
  }

  function bandPath(points, x, y, logarithmic) {
    return linePath(points, 'upper', x, y, logarithmic)
      + linePath([...points].reverse(), 'lower', x, y, logarithmic).replace(/^M/, 'L') + 'Z';
  }

  const api = { validateMovie, makeSeries, niceStep, domain, linePath, bandPath, format, formatTick };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document === 'undefined') return;

  function svgNode(tag, attributes = {}, text) {
    const element = document.createElementNS(NS, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  async function mount(root, instance) {
    const get = name => root.querySelector(`[data-role="${name}"]`);
    const controls = get('controls'), first = get('movie'), second = get('compare');
    const scale = get('scale'), units = get('units');
    const chart = get('chart'), tooltip = get('tooltip'), legend = get('legend'), parameters = get('parameters');
    const status = get('status'), retry = get('retry'), fallback = get('fallback'), note = get('note');
    let catalog, version = 0, active = [], redraw = null;
    const cache = new Map();
    const hiddenMovies = new Set(), hiddenKinds = new Set(['observed', 'interval']);
    const catalogUrl = new URL(root.dataset.src, document.baseURI);
    const read = async url => {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    };

    function message(text, error = false) {
      status.textContent = text; status.hidden = !text;
      retry.hidden = !error;
    }

    function film(entry) {
      if (!cache.has(entry.id)) {
        const url = new URL(entry.file, catalogUrl); url.searchParams.set('v', catalog.version);
        const request = read(url).then(data => validateMovie(data, entry))
          .catch(error => { cache.delete(entry.id); throw error; });
        cache.set(entry.id, request);
      }
      return cache.get(entry.id);
    }

    function draw() {
      const series = active.map(([entry, data]) => makeSeries(data, entry, units.value === 'shared'));
      if (!series.length) return;
      const visible = series.filter(movie => !hiddenMovies.has(movie.id));
      const shows = kind => !hiddenKinds.has(kind);
      chart.hidden = false;
      const logarithmic = scale.value === 'log';
      const width = Math.max(280, Math.round(chart.getBoundingClientRect().width));
      const height = width < 500 ? 355 : 420;
      const margin = { left: width < 500 ? 62 : 76, right: 15, top: 16, bottom: 54 };
      const plotWidth = width - margin.left - margin.right;
      const plotHeight = height - margin.top - margin.bottom;
      const bounds = domain(visible.length ? visible : series, logarithmic, shows('observed'), width, shows('interval'));
      const x = week => margin.left + (week / bounds.x[1]) * plotWidth;
      const y = value => margin.top + plotHeight * (1 - (logarithmic
        ? Math.log(value / bounds.y[0]) / Math.log(bounds.y[1] / bounds.y[0])
        : value / bounds.y[1]));
      const svg = svgNode('svg', { viewBox: `0 0 ${width} ${height}`, width, height,
        role: 'group', 'aria-label': `Weekly movie interest: ${series.map(f => f.title).join(' and ')}. ${logarithmic ? 'Logarithmic' : 'Linear'} view.` });
      svg.append(svgNode('title', {}, 'Observed interest, fitted baseline, and decay components'));
      const defs = svgNode('defs'); const clip = svgNode('clipPath', { id: `movie-clip-${instance}` });
      clip.append(svgNode('rect', { x: margin.left, y: margin.top, width: plotWidth, height: plotHeight }));
      defs.append(clip); svg.append(defs);
      const grid = svgNode('g', { class: 'movie-explorer-grid' });
      for (const value of bounds.yTicks) {
        const yy = y(value);
        grid.append(svgNode('line', { x1: margin.left, x2: width - margin.right, y1: yy, y2: yy }));
        svg.append(svgNode('line', { class: 'movie-explorer-tick', x1: margin.left - 4, x2: margin.left, y1: yy, y2: yy }));
        svg.append(svgNode('text', { class: 'movie-explorer-tick-label', x: margin.left - 9, y: yy + 4, 'text-anchor': 'end' }, formatTick(value)));
      }
      for (const value of bounds.xTicks) {
        const xx = x(value);
        grid.append(svgNode('line', { x1: xx, x2: xx, y1: margin.top, y2: height - margin.bottom }));
        svg.append(svgNode('line', { class: 'movie-explorer-tick', x1: xx, x2: xx, y1: height - margin.bottom, y2: height - margin.bottom + 4 }));
        svg.append(svgNode('text', { class: 'movie-explorer-tick-label', x: xx, y: height - margin.bottom + 21, 'text-anchor': 'middle' }, String(value)));
      }
      svg.insertBefore(grid, defs);
      svg.append(svgNode('text', { class: 'movie-explorer-axis-label', x: margin.left + plotWidth / 2,
        y: height - 8, 'text-anchor': 'middle' }, 'Weeks since peak interest'));
      const ylabel = units.value === 'shared' ? 'Interest (Frozen peak = 100)' : 'Interest (own peak = 100)';
      svg.append(svgNode('text', { class: 'movie-explorer-axis-label',
        transform: `translate(15,${margin.top + plotHeight / 2}) rotate(-90)`, 'text-anchor': 'middle' }, ylabel));
      const curves = svgNode('g', { 'clip-path': `url(#movie-clip-${instance})` });
      if (shows('interval')) for (const [index, movie] of series.entries()) {
        if (!hiddenMovies.has(movie.id)) {
          const band = svgNode('path', { d: bandPath(movie.points, x, y, logarithmic), opacity: .13,
            'data-series': 'interval', 'data-movie': movie.id });
          band.style.fill = COLORS[index];
          curves.append(band);
        }
      }
      for (const [index, movie] of series.entries()) {
        if (hiddenMovies.has(movie.id)) continue;
        const color = COLORS[index];
        if (shows('observed')) {
          const dots = svgNode('g', { opacity: .32, 'data-series': 'observed', 'data-movie': movie.id });
          dots.style.fill = color;
          for (const point of movie.points) if (point.observed !== null && (!logarithmic || point.observed > 0)) {
            dots.append(svgNode('circle', { cx: x(point.week), cy: y(point.observed), r: 2.2 }));
          }
          curves.append(dots);
        }
        const fields = ['exponential', 'power', 'total'].filter(shows);
        for (const field of fields) {
          const line = svgNode('path', { d: linePath(movie.points, field, x, y, logarithmic), fill: 'none',
            'stroke-width': field === 'total' ? 2.5 : 1.7,
            'stroke-dasharray': field === 'exponential' ? '7 4' : field === 'power' ? '1 4' : '',
            'stroke-linecap': 'round', 'data-series': field, 'data-movie': movie.id });
          line.style.stroke = color;
          curves.append(line);
        }
      }
      svg.append(curves);
      const cursor = svgNode('g', { hidden: '', 'pointer-events': 'none', 'clip-path': `url(#movie-clip-${instance})` });
      const cursorLine = svgNode('line', { class: 'movie-explorer-cursor', y1: margin.top, y2: height - margin.bottom });
      cursor.append(cursorLine); svg.append(cursor);
      const overlay = svgNode('rect', { class: 'movie-explorer-overlay', x: margin.left, y: margin.top,
        width: plotWidth, height: plotHeight, fill: 'transparent', tabindex: '0', role: 'slider',
        'aria-label': 'Week to inspect. Use left and right arrow keys.', 'aria-valuemin': 0,
        'aria-valuemax': bounds.x[1], 'aria-valuenow': 0 });
      svg.append(overlay);
      let selectedWeek = series[0].first;

      function hide() { tooltip.hidden = true; cursor.setAttribute('hidden', ''); }
      function inspect(week, clientY = margin.top + 12, announce = false) {
        selectedWeek = Math.max(0, Math.min(bounds.x[1], Math.round(week)));
        cursor.removeAttribute('hidden'); cursorLine.setAttribute('x1', x(selectedWeek)); cursorLine.setAttribute('x2', x(selectedWeek));
        tooltip.replaceChildren(element('strong', '', `Week ${selectedWeek}`));
        const spoken = [`Week ${selectedWeek}`];
        for (const [i, movie] of series.entries()) {
          if (hiddenMovies.has(movie.id)) continue;
          const block = element('div', 'movie-explorer-tooltip-movie');
          const name = element('strong', '', movie.title); name.style.setProperty('--film-color', COLORS[i]); block.append(name);
          const point = movie.points[selectedWeek - movie.first];
          if (!point) {
            block.append(element('span', '', 'Outside fitted period'));
            spoken.push(movie.title + ': Outside fitted period');
          }
          else {
            const date = new Date(Date.parse(`${movie.peakDate}T00:00:00Z`) + selectedWeek * 7 * DAY);
            block.append(element('span', 'movie-explorer-date', new Intl.DateTimeFormat('en-US', {
              month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(date)));
            const values = [];
            for (const [kind, label] of [['total', 'Fitted total'], ['exponential', 'Exponential'], ['power', 'Power law'], ['observed', 'Observed']]) {
              if (!shows(kind)) continue;
              const text = `${label}: ${format(point[kind])}`;
              block.append(element('span', '', text)); values.push(text);
            }
            if (shows('interval')) {
              const interval = `90% interval: ${format(point.lower)}–${format(point.upper)}`;
              block.append(element('span', '', interval)); values.push(interval);
            }
            spoken.push(`${movie.title}, ${date.toISOString().slice(0, 10)}: ${values.length ? values.join('; ') : 'all series hidden'}`);
          }
          tooltip.append(block);
        }
        tooltip.hidden = false;
        const availableWidth = chart.clientWidth || width;
        const boxWidth = Math.min(300, availableWidth - 16);
        tooltip.style.width = `${boxWidth}px`;
        const left = x(selectedWeek) > availableWidth / 2 ? x(selectedWeek) - boxWidth - 14 : x(selectedWeek) + 14;
        tooltip.style.left = `${Math.max(8, Math.min(availableWidth - boxWidth - 8, left))}px`;
        const boxHeight = tooltip.getBoundingClientRect().height;
        tooltip.style.top = `${Math.max(8, Math.min(height - boxHeight - 8, clientY))}px`;
        overlay.setAttribute('aria-valuenow', selectedWeek);
        overlay.setAttribute('aria-valuetext', spoken.join('. '));
        get('readout').textContent = announce ? spoken.join('. ') : '';
      }
      overlay.addEventListener('pointermove', event => {
        const box = svg.getBoundingClientRect();
        const xx = (event.clientX - box.left) * width / box.width;
        inspect((xx - margin.left) / plotWidth * bounds.x[1], (event.clientY - box.top) * height / box.height);
      });
      overlay.addEventListener('pointerleave', hide);
      overlay.addEventListener('click', event => {
        const box = svg.getBoundingClientRect();
        inspect(((event.clientX - box.left) * width / box.width - margin.left) / plotWidth * bounds.x[1], margin.top + 12, true);
      });
      overlay.addEventListener('focus', () => inspect(selectedWeek, margin.top + 12, true));
      overlay.addEventListener('blur', hide);
      overlay.addEventListener('keydown', event => {
        if (event.key === 'Escape') { hide(); return; }
        const jumps = { ArrowLeft: -1, ArrowRight: 1, PageDown: 13, PageUp: -13 };
        if (event.key === 'Home') { event.preventDefault(); inspect(0, margin.top + 12, true); }
        else if (event.key === 'End') { event.preventDefault(); inspect(bounds.x[1], margin.top + 12, true); }
        else if (event.key in jumps) { event.preventDefault(); inspect(selectedWeek + jumps[event.key], margin.top + 12, true); }
      });
      chart.querySelector('svg')?.remove(); chart.prepend(svg); tooltip.hidden = true;
      const focusedKey = legend.contains(document.activeElement) ? document.activeElement.dataset.legendKey : null;
      legend.replaceChildren();
      function legendButton(key, label, hidden, toggle) {
        const button = element('button', label);
        button.type = 'button'; button.dataset.legendKey = key;
        button.setAttribute('aria-pressed', String(!hidden));
        button.title = 'Show or hide this series';
        button.addEventListener('click', () => { toggle(); draw(); });
        return button;
      }
      function toggle(set, key) { if (set.has(key)) set.delete(key); else set.add(key); }
      for (const [i, movie] of series.entries()) {
        const label = legendButton(movie.id, 'movie-explorer-film-label', hiddenMovies.has(movie.id), () => toggle(hiddenMovies, movie.id));
        label.textContent = movie.title;
        label.style.setProperty('--film-color', COLORS[i]); legend.append(label);
      }
      const styles = element('div', 'movie-explorer-styles');
      const keys = [['total', 'Fitted total'], ['exponential', 'Exponential'], ['power', 'Power law'], ['observed', 'Weekly data'], ['interval', '90% credible band']];
      const columns = keys.filter(([kind]) => shows(kind));
      chartData.table(chart, 'Weekly movie interest (' + units.selectedOptions[0].text + ')',
        ['Film', 'Week from peak', ...columns.map(([, label]) => label)],
        () => visible.flatMap(movie => movie.points.map(point => [
          movie.title, point.week, ...columns.map(([kind]) => kind === 'interval'
            ? format(point.lower) + '–' + format(point.upper) : format(point[kind]))
        ])));
      for (const [kind, text] of keys) {
        const label = legendButton(kind, 'movie-explorer-style', !shows(kind), () => toggle(hiddenKinds, kind));
        label.append(element('i', `movie-explorer-swatch ${kind}`), document.createTextNode(text)); styles.append(label);
      }
      legend.append(styles); legend.hidden = false; chart.hidden = false; note.hidden = false;
      if (focusedKey) legend.querySelector(`[data-legend-key="${focusedKey}"]`)?.focus({ preventScroll: true });
      parameters.replaceChildren();
      for (const [i, movie] of series.entries()) {
        const card = element('section', 'movie-explorer-parameter-card');
        const heading = element('h4', '', movie.title); heading.style.setProperty('--film-color', COLORS[i]);
        card.append(heading);
        const table = element('table', 'movie-explorer-parameter-table');
        const head = element('thead'); const headings = element('tr');
        for (const label of ['Parameter', 'Median', '90% interval']) {
          const cell = element('th', '', label); cell.scope = 'col'; headings.append(cell);
        }
        head.append(headings); table.append(head);
        const body = element('tbody');
        for (const [key, label] of [['half_life', 'Exp. half-life (wk)'], ['rate', 'λ (per week)'], ['power_exponent', 'k'], ['weight', 'w']]) {
          const p = movie.parameters[key], row = element('tr');
          const name = element('th', '', label); name.scope = 'row';
          row.append(name, element('td', '', format(p.median)), element('td', '', `${format(p.lower_90)}–${format(p.upper_90)}`));
          body.append(row);
        }
        table.append(body); card.append(table); parameters.append(card);
      }
      parameters.hidden = false;
      fallback.hidden = true;
    }

    async function update() {
      const token = ++version;
      const ids = [first.value, second.value].filter(Boolean);
      const entries = ids.map(id => catalog.movies.find(movie => movie.id === id));
      if (entries.some(entry => !entry)) return;
      for (const option of second.options) option.disabled = option.value === first.value;
      message('Loading movie curves…');
      try {
        const data = await Promise.all(entries.map(film));
        if (token !== version) return;
        active = entries.map((entry, i) => [entry, data[i]]);
        draw(); message('');
      } catch (error) {
        if (token === version) message('Could not load these curves. Please try again.', true);
      }
    }

    async function initialize() {
      message('Loading movie catalog…');
      try {
        catalog = await read(catalogUrl);
        if (catalog.version !== 2 || !Array.isArray(catalog.movies) || catalog.movies.length !== 206
            || new Set(catalog.movies.map(movie => movie.id)).size !== 206) throw new Error('Invalid catalog');
        first.replaceChildren(); second.replaceChildren(new Option('None', ''));
        for (const movie of catalog.movies) {
          first.append(new Option(movie.title, movie.id)); second.append(new Option(movie.title, movie.id));
        }
        first.value = catalog.movies.find(movie => movie.title === 'Frozen (2013)')?.id || catalog.movies[0].id;
        second.value = ''; controls.hidden = false;
        await update();
      } catch (error) { message('Could not load the movie catalog. Please try again.', true); }
    }
    first.addEventListener('change', () => { if (second.value === first.value) second.value = ''; update(); });
    second.addEventListener('change', update);
    for (const control of [scale, units]) control.addEventListener('change', () => { if (active.length) draw(); });
    retry.addEventListener('click', () => catalog ? update() : initialize());
    if (typeof ResizeObserver !== 'undefined') {
      let lastWidth = 0;
      new ResizeObserver(entries => {
        const width = Math.round(entries[0].contentRect.width);
        if (width && width !== lastWidth) { lastWidth = width; if (active.length) draw(); }
      }).observe(chart);
    } else {
      window.addEventListener('resize', () => { clearTimeout(redraw); redraw = setTimeout(() => { if (active.length) draw(); }, 100); });
    }
    await initialize();
  }

  document.querySelectorAll('[data-movie-explorer]').forEach((root, index) => mount(root, index));
})();

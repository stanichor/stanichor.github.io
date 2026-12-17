(() => {
  const dataElement = document.getElementById('pew-free-speech-data');
  if (!dataElement || !window.ResizeObserver) return;
  // From support-for-free-speech/plot_blog_figures.py, also used for the static images.
  const data = JSON.parse(dataElement.textContent);
  const captions = {
    paths: [
      'Democratic freedoms and controversial expression',
      'Two-factor model   ·   37 countries   ·   Standardized factor loadings',
    ],
    scores: ['Support for free speech in 37 countries', 'Regression factor scores from a two-factor model'],
    ranks: [
      'Support for free expression on a single factor',
      'Regression factor scores   ·   All 14 survey items',
    ],
  };
  const factors = ['Support for democratic freedoms', 'Tolerance of controversial expressions'];
  const countryStats = (d) => [
    ['Democratic freedoms', score(d.x) + '  (#' + d.rx + ')'],
    ['Tolerance', score(d.y) + '  (#' + d.ry + ')'],
  ];
  const pen = document.createElement('canvas').getContext('2d');
  if (!pen) return;
  const ink = '#102e48',
    muted = '#506981',
    grid = '#e3ebf2',
    zero = '#a4b7c6',
    white = '#fff',
    blue = '#216399',
    rust = '#af481f',
    teal = '#007f74',
    orange = '#c94c1b',
    purple = '#755d91';
  const score = (x) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2),
    tick = (x) => String(x).replace('-', '−');
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  function width(s, size, weight = 400) {
    pen.font = weight + ' ' + size + 'px system-ui,sans-serif';
    return pen.measureText(s).width;
  }
  function wrap(s, w, size, weight = 400) {
    let result = [];
    for (const word of s.split(' ')) {
      let last = result.at(-1);
      if (last && width(last + ' ' + word, size, weight) < w) result[result.length - 1] += ' ' + word;
      else result.push(word);
    }
    return result;
  }
  function element(tag, cls, label) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (label) node.textContent = label;
    return node;
  }

  function enhance(root) {
    const kind = root.dataset.chart;
    const isModel = kind === 'paths';
    const image = root.querySelector('img'),
      original = image?.closest('a');
    if (!original || !captions[kind]) return;
    // The scatterplot and bars store different SVG nodes and hit coordinates.
    const rows = data.countries.map((d) => ({ ...d }));
    const lookup = (key) => rows.find((d) => d.name === key);
    const [title, note] = captions[kind];
    const shell = element('div', 'ps-shell');
    const heading = element('div', 'ps-title', title);
    const stage = element('div', 'ps-stage');
    const panel = element('div', 'ps-detail');
    panel.hidden = true;
    const sub = element('div', 'ps-sub', note);
    shell.append(heading, sub, stage);
    let picker, clear, summary;
    if (isModel) {
      const notes = element(
        'div',
        'ps-note',
        'The model excludes the question about the importance of religious freedom.'
      );
      notes.append(
        element('br'),
        'Dashed arrows show residual correlations. Residual variances are omitted.'
      );
      shell.append(notes);
    } else if (kind === 'scores') {
      const controls = element('div', 'ps-control');
      picker = element('select');
      picker.setAttribute('aria-label', 'Find a country in ' + title);
      picker.add(new Option('Find a country…', ''));
      for (const d of rows.slice().sort((a, b) => a.name.localeCompare(b.name)))
        picker.add(new Option(d.name, d.name));
      summary = element('span', 'ps-summary');
      panel.setAttribute('role', 'status');
      clear = element('button', '', 'Clear');
      clear.type = 'button';
      picker.onchange = () => choose(picker.value);
      clear.onclick = () => {
        choose('');
        picker.focus({ preventScroll: true });
      };
      controls.append(picker, summary, clear);
      shell.append(controls);
    }
    const foot = element('div', 'ps-foot');
    foot.append(
      element('span', '', 'Pew Research Center · Spring 2015 Global Attitudes survey'),
      element('strong', '', 'stanichor.net · Dec 2026')
    );
    shell.append(foot);
    // Keep the original link for the site's full-size image viewer.
    const download = element('a', 'ps-download');
    download.href = original.href;
    download.download = original.href.split('/').pop();
    download.title = 'Download ' + (isModel ? 'SVG' : 'PNG');
    download.setAttribute('aria-label', download.title + ' · ' + title);
    download.innerHTML =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
    heading.append(download);
    let W,
      svg,
      fs,
      phone,
      render,
      selected = '',
      hover = '',
      lastKey;
    function make(tag, attrs = {}, p = svg, text = null) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      if (text !== null) el.textContent = text;
      if (p) p.append(el);
      return el;
    }
    function group(key) {
      return make('g', { 'data-key': key });
    }
    function line(x1, y1, x2, y2, c = grid, w = 1, p = svg) {
      return make('line', { x1, x2, y1, y2, stroke: c, 'stroke-width': w }, p);
    }
    function rect(x, y, w, h, c, p = svg, r = 0) {
      return make('rect', { x, y, width: w, height: h, fill: c, rx: r }, p);
    }
    function circle(x, y, r, c, p = svg) {
      return make('circle', { cx: x, cy: y, r, fill: c }, p);
    }
    function path(d, stroke, w = 1, p = svg) {
      return make('path', { d, fill: 'none', stroke, 'stroke-width': w }, p);
    }
    function text(x, y, s, size = fs, c = ink, a = 'start', weight = 400, p = svg) {
      return make(
        'text',
        { x, y: y + size * 0.344, fill: c, 'font-size': size, 'text-anchor': a, 'font-weight': weight },
        p,
        s
      );
    }
    function multiline(x, y, lines, size, c, a, weight, p) {
      lines.forEach((s, i) =>
        text(x, y + (i - (lines.length - 1) / 2) * (size + 3), s, size, c, a, weight, p)
      );
    }
    function attrs(el, kv) {
      for (const [k, v] of Object.entries(kv)) el.setAttribute(k, v);
      return el;
    }
    function size(h) {
      svg.setAttribute('height', Math.ceil(h));
    }
    function showPanel(d, lines, x, y) {
      panel.replaceChildren();
      const title = document.createElement('b');
      title.textContent = d.name;
      panel.append(title);
      for (const [k, v] of lines) {
        const row = document.createElement('div'),
          num = document.createElement('strong');
        num.textContent = v;
        row.append(k, num);
        panel.append(row);
      }
      panel.hidden = false;
      let a = panel.offsetWidth,
        b = panel.offsetHeight;
      panel.style.left = clamp(x - a / 2, 0, W - a) + 'px';
      panel.style.top = (y >= b + 24 ? y - b - 19 : y + 19) + 'px';
    }
    function paths() {
      const items = data.items,
        links = data.links;
      const colors = [blue, rust];
      const boxes = [],
        wires = [],
        arcs = [],
        source = [];
      const compact = W < 475;
      const font = clamp(W * 0.0175, 11.4, 15.1),
        factorSize = clamp(W * 0.0195, 11.4, 16.6);
      const nodeW = compact ? Math.max(83, 0.218 * W) : W * 0.224,
        routeW = compact ? Math.max(52, W * 0.16) : W * 0.15,
        left = nodeW + routeW,
        right = W - (compact ? 49 : W * 0.14),
        boxW = right - left;
      const des = items.map(([item], i) => {
        const lines = wrap(item, boxW - (phone ? 10 : 23), font);
        const height = Math.max(
          i === 7 ? 44 : phone ? 36 : 34,
          (font + 3) * lines.length + (phone ? 10 : 14)
        );
        return { lines, height };
      });
      let bottom = 2;
      des.forEach((row, i) => {
        row.y = bottom + row.height / 2;
        bottom += row.height + (phone ? 6 : 8);
      });
      const centers = [des[3].y, des[10].y];
      const arrows = make('defs');
      function marker(id, c) {
        let m = make(
          'marker',
          {
            id: 'pew-path-ar-' + id,
            markerWidth: 7,
            markerHeight: 7,
            refX: 6.8,
            refY: 3.5,
            orient: 'auto-start-reverse',
            markerUnits: 'userSpaceOnUse',
          },
          arrows
        );
        make('path', { d: 'M0 0 L7 3.5 L0 7 Z', fill: c }, m);
        return 'url(#pew-path-ar-' + id + ')';
      }
      const grayEnd = marker('gray', muted),
        dotEnd = marker('residual', purple),
        lightEnd = marker('epsilon', '#9eb0bd');
      const endings = [marker('support', blue), marker('tolerance', rust)];
      const weightSize = clamp(W * 0.0173, 11, 15);
      const nodeLines = factors.map((name, i) =>
        compact
          ? wrap(name, nodeW - 3, factorSize, 700)
          : i === 0
          ? ['Support for', 'democratic', 'freedoms']
          : ['Tolerance of', 'controversial', 'expressions']
      );
      const nh = nodeLines.map((a) => a.length * (factorSize + 3) + 25);
      for (let i = 0; i < items.length; i++) {
        const [, vals] = items[i],
          { lines, height, y } = des[i];
        for (let k = 0; k < 2; k++) {
          const v = vals[k];
          if (!v) continue;
          const g = group('i' + i),
            end = y + (i === 7 ? (k === 0 ? -10 : 10) : 0);
          const stop = left - (compact ? 38 : Math.max(46, W * 0.077));
          const delta = stop - nodeW;
          const curve =
            'M' +
            nodeW +
            ' ' +
            centers[k] +
            ' C' +
            (nodeW + delta * 0.48) +
            ' ' +
            centers[k] +
            ' ' +
            (nodeW + delta * 0.5) +
            ' ' +
            end +
            ' ' +
            stop +
            ' ' +
            end +
            ' H' +
            (left - 3);
          const wire = path(curve, colors[k], phone ? 1.2 : 1.6, g);
          wire.setAttribute('marker-end', endings[k]);
          path(curve, 'transparent', 7, g);
          const cx = left - (compact ? 23 : Math.max(30, W * 0.048)),
            sw = width(v.toFixed(2), weightSize, 700) + 6;
          rect(cx - sw / 2, end - 9, sw, 18, white, g);
          text(cx, end, v.toFixed(2), weightSize, colors[k], 'middle', 700, g);
          wires.push({ i, k, g, wire });
        }
        let g = group('i' + i);
        const normal = i === 7 ? '#fff7e2' : '#f5f8fb',
          box = attrs(rect(left, y - height / 2, boxW, height, normal, g, 4), { stroke: '#c5d4df' });
        multiline(left + (phone ? 5 : 11), y, lines, font, ink, 'start', 400, g);
        const ex = right + (compact ? 11 : W * 0.033);
        if (!compact)
          line(ex - 7, y, right + 3, y, '#9eb0bd', 1.05, g).setAttribute('marker-end', lightEnd);
        text(ex, y, 'ε', Math.max(12, fs + 1), muted, 'middle', 400, g).setAttribute(
          'font-style',
          'italic'
        );
        boxes.push({ g, box, normal });
      }
      for (let k = 0; k < 2; k++) {
        const g = group('f' + k),
          edge = k ? '#eab598' : '#97bad8',
          fill = k ? '#fff1e9' : '#eaf3fb';
        const box = attrs(rect(1, centers[k] - nh[k] / 2, nodeW - 2, nh[k], fill, g, phone ? 10 : 17), {
          stroke: edge,
          'stroke-width': 1.2,
        });
        multiline(nodeW / 2, centers[k], nodeLines[k], factorSize, colors[k], 'middle', 700, g);
        source.push({ box, g, edge });
      }
      const g = group('rho'),
        a = centers[0] + nh[0] / 2 + 6,
        b = centers[1] - nh[1] / 2 - 6;
      attrs(line(nodeW / 2, a, nodeW / 2, b, muted, 1.5, g), {
        'marker-start': grayEnd,
        'marker-end': grayEnd,
      });
      rect(nodeW / 2 - 17, a, 34, b - a, 'transparent', g);
      const rhoBox = rect(3, (a + b) / 2 - 15, nodeW - 6, 30, white, g, 4);
      text(
        nodeW / 2,
        (a + b) / 2,
        'r = ' + data.rho.toFixed(2),
        Math.max(12, fs + 1),
        ink,
        'middle',
        700,
        g
      );
      links.forEach(([u, v, r], j) => {
        const g = group('r' + j),
          x = right + (compact ? 16 : W * 0.043),
          top = des[u].y,
          end = des[v].y + (j ? -3 : 3);
        const cx = compact ? (j ? W - 3 : W - 20) : W - (j ? 0.021 : 0.077) * W;
        const ex = x + ((cx - x) * 4) / 3;
        const d =
          'M' +
          x +
          ' ' +
          top +
          ' C' +
          ex +
          ' ' +
          (top + 1) +
          ' ' +
          ex +
          ' ' +
          (end - 1) +
          ' ' +
          x +
          ' ' +
          end;
        const arc = attrs(path(d, purple, 1.4, g), {
          'stroke-dasharray': '4 3',
          'marker-start': dotEnd,
          'marker-end': dotEnd,
        });
        path(d, 'transparent', 9, g);
        const labelSize = clamp(W * 0.016, 11, 14),
          sw = width(r.toFixed(2), labelSize, 700) + 3;
        const xx = Math.min(cx, W - sw / 2),
          yy = (top + end) / 2 - (j ? 9 : 0);
        rect(xx - sw / 2, yy - labelSize * 0.65, sw, labelSize * 1.3, white, g);
        text(xx, yy, r.toFixed(2), labelSize, purple, 'middle', 700, g);
        arcs.push({ g, arc });
      });
      size(bottom - 3);
      const syncPressed = chartKeyboard([
        ...source.map(({ g }, i) => [g, factors[i]]),
        [g, 'Factor correlation ' + data.rho.toFixed(2)],
        ...boxes.map(({ g }, i) => {
          const [name, weights] = items[i];
          const label = weights
            .map((v, k) => (v ? factors[k] + ' ' + v.toFixed(2) : ''))
            .filter(Boolean)
            .join(', ');
          return [g, name + ', ' + label];
        }),
        ...arcs.map(({ g }, i) => {
          const [a, b, r] = links[i];
          return [g, 'Residual correlation ' + r.toFixed(2) + ', ' + items[a][0] + ' and ' + items[b][0]];
        }),
      ]);
      function paint(focus) {
        syncPressed(selected);

        const type = focus === 'rho' ? 'c' : focus[0],
          n = Number(focus.slice(1)),
          iOn = (i) =>
            !focus ||
            (type === 'i' && i === n) ||
            (type === 'f' && items[i][1][n]) ||
            (type === 'r' && links[n].slice(0, 2).includes(i));
        const fOn = (k) =>
          !focus || type === 'c' || (type === 'i' && items[n][1][k]) || (type === 'f' && k === n);
        g.style.opacity = !focus || focus === 'rho' ? 1 : 0.24;
        rhoBox.setAttribute('fill', focus === 'rho' ? '#e8eff6' : white);
        source.forEach(({ g, box, edge }, k) => {
          g.style.opacity = fOn(k) ? 1 : 0.32;
          attrs(box, {
            stroke: focus && fOn(k) ? colors[k] : edge,
            'stroke-width': focus && fOn(k) ? 2 : 1.2,
          });
        });
        boxes.forEach(({ g, box, normal }, i) => {
          let yes = iOn(i),
            active = focus && yes;
          g.style.opacity = yes ? 1 : 0.31;
          let color = type === 'r' ? purple : i === 7 ? '#b88d2f' : i < 7 ? blue : rust;
          attrs(box, {
            stroke: active ? color : '#c5d4df',
            'stroke-width': active ? 1.65 : 1,
            fill: active && i !== 7 ? (type === 'r' ? '#f5effb' : i < 7 ? '#eaf3fb' : '#fff1e9') : normal,
          });
        });
        for (const { i, k, g, wire } of wires) {
          const active = iOn(i) && fOn(k);
          g.style.opacity = active ? 1 : 0.18;
          wire.setAttribute('stroke-width', active && focus ? 2.65 : phone ? 1.2 : 1.6);
        }
        arcs.forEach(({ g, arc }, j) => {
          const active = focus === 'r' + j || (type === 'i' && links[j].slice(0, 2).includes(n));
          g.style.opacity = !focus || active ? 1 : 0.19;
          arc.setAttribute('stroke-width', active ? 2.3 : 1.4);
        });
      }
      return { paint };
    }
    function scores() {
      let marker, legendY, legendX;
      function near(e) {
        const box = svg.getBoundingClientRect(),
          x = e.clientX - box.left,
          y = e.clientY - box.top;
        const threshold = e.pointerType === 'touch' ? 19 : 10;
        let best = threshold,
          hit = '';
        for (const d of rows) {
          let dist = Math.hypot(x - d.cx, y - d.cy);
          if (dist < best) {
            best = dist;
            hit = d.name;
          }
        }
        return hit;
      }

      const tight = W < 430;
      const start = phone ? 14 : W * 0.352,
        end = W - (phone ? 15 : W * 0.03);
      const gy = phone ? 49 : 6;
      const ramp = make('linearGradient', { id: 'pew-free-religion' }, make('defs'));
      data.colors.forEach((c, i) =>
        make('stop', { offset: i / (data.colors.length - 1), 'stop-color': c }, ramp)
      );
      text(0, phone ? 8 : 10, 'Religious freedom', Math.max(fs + 1, 14), ink, 'start', 700);
      text(0, phone ? 29 : 31, 'Share saying “very important”', fs, muted);
      rect(start, gy, end - start, 10, 'url(#pew-free-religion)');
      legendX = (p) => start + ((p - 24) * (end - start)) / 66;
      for (let p of [24, 40, 60, 80, 90]) {
        let x = legendX(p);
        line(x, gy + 10, x, gy + 14, muted);
        text(x, gy + 26, p + '%', Math.max(11, fs - 1.5), muted, 'middle');
      }
      marker = make('g', { 'pointer-events': 'none' });
      line(0, -3, 0, 12, white, 4, marker);
      line(0, -3, 0, 12, ink, 1.8, marker);
      path('M-4 -7 L4 -7 L0 -3 Z', ink, 1, marker).setAttribute('fill', ink);
      legendY = gy;
      const heading = gy + 57;
      text(0, heading, 'Tolerance of controversial expressions ↑', fs + 1, ink, 'start', 700);
      text(
        tight ? 0 : W,
        heading + (tight ? 21 : 0),
        'Factor correlation   +' + data.rho.toFixed(2),
        fs,
        tight ? muted : ink,
        tight ? 'start' : 'end',
        tight ? 500 : 700
      );
      const top = heading + (tight ? 43 : 29),
        height = Math.round(Math.max(W < 350 ? 585 : W < 400 ? 526 : 460, W * 0.704)),
        bottom = top + height;
      const pad = tight ? 23 : Math.max(38, W * 0.053),
        right = W - 5;
      const X = (x) => pad + ((x + 1.93) * (right - pad)) / 3.86;
      const Y = (y) => top + ((2.06 - y) * height) / 4.12;

      for (let t = -2; t <= 2; t += 0.5) {
        if (tight && t % 1 !== 0) continue;
        const c = t === 0 ? zero : grid,
          w = t === 0 ? 1.2 : 1;
        line(pad, Y(t), right, Y(t), c, w);
        text(pad - (phone ? 6 : 11), Y(t), tick(t), Math.max(fs - 1, 11), muted, 'end');
        if (Math.abs(t) < 2) {
          line(X(t), top, X(t), bottom, c, w);
          text(X(t), bottom + 17, tick(t), Math.max(fs - 1, 11), muted, 'middle');
        }
      }
      text(X(0), bottom + 45, 'Support for democratic freedoms →', fs + 1, ink, 'middle', 700);
      const r = clamp(W * 0.0065, 3.9, 5.7),
        font = Math.max(11, fs - 0.15);
      rows.forEach((d) => {
        d.cx = X(d.x);
        d.cy = Y(d.y);
      });
      const points = rows.map((d) => [d.cx, d.cy]);
      const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
      const dist = (x, y, box) => Math.hypot(x - clamp(x, box[0], box[2]), y - clamp(y, box[1], box[3]));
      // Start with the static chart offsets. At narrower widths, place
      // constrained labels first and reject collisions with dots and labels.
      const options = new Map();
      for (const d of rows) {
        const x = d.cx,
          y = d.cy,
          w = width(d.name, font) + 3,
          h = font + 4,
          opts = [];
        const fit = (cx, cy, cost) => {
          const bounds = [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
          if (bounds[0] < pad - 4 || bounds[2] > W || bounds[1] < top - 5 || bounds[3] > bottom + 1) return;
          if (points.some(([xx, yy]) => dist(xx, yy, bounds) < r + 1.3)) return;
          const tx = clamp(x, bounds[0], bounds[2]),
            ty = clamp(y, bounds[1], bounds[3]),
            dx = tx - x,
            dy = ty - y;
          const len = Math.hypot(dx, dy);
          for (const [xx, yy] of points) {
            // Two dots can be closer than a label's clearance on phones.
            // Only test neighbors in the direction of the leader line.
            const projection = (xx - x) * dx + (yy - y) * dy;
            if (projection <= 0) continue;
            const f = Math.min(projection / (len * len), 1);
            if (Math.hypot(xx - x - f * dx, yy - y - f * dy) < r + 1.2) return;
          }
          opts.push({ cx, cy, bounds, cost: cost + 0.12 * Math.hypot(cx - x, cy - y), tx, ty, len });
        };
        const [u, v] = d.offset,
          scale = clamp(W / 844, 0.8, 1.15);
        fit(x + u * scale + (Math.sign(u) * (w - 3)) / 2, y + v * scale, -5);
        for (const gap of [r + 3, r + 8, r + 14, r + 22, r + 31, r + 43, r + 57, r + 73]) {
          for (let sign of [-1, 1]) {
            for (let j of [0, -0.27, 0.27, -0.46, 0.46]) {
              fit(x + j * w, y + sign * (h / 2 + gap), gap + Math.abs(j) * 5);
            }
            for (let j of [0, 1, -1, 2, -2])
              fit(x + sign * (w / 2 + gap), y + j * h * 0.73, gap + Math.abs(j) * 9);
          }
        }
        options.set(
          d,
          opts.sort((a, b) => a.cost - b.cost)
        );
      }
      const order = rows.slice().sort((a, b) => options.get(a).length - options.get(b).length);
      const labelMap = new Map();
      for (let i = 0; i < 3; i++)
        for (const d of order) {
          const opt = options.get(d).find((v) => {
            for (const [other, o] of labelMap) if (other !== d && hit(o.bounds, v.bounds)) return false;
            return true;
          });
          if (opt) labelMap.set(d, opt);
        }
      for (const d of rows) {
        const x = d.cx,
          y = d.cy,
          l = labelMap.get(d),
          g = (d.g = group(d.name));
        if (l && l.len > r + 7) line(x, y, l.tx, l.ty, '#899eaf', 0.9, g);
        if (l) {
          const b = l.bounds;
          attrs(rect(b[0], b[1] + 1, b[2] - b[0], b[3] - b[1] - 2, white, g, 1.8), { opacity: 0.86 });
          d.label = text(l.cx, l.cy, d.name, font, ink, 'middle', 400, g);
        } else d.label = null;
        d.ring = attrs(circle(x, y, r + 3.3, 'none', g), { stroke: ink, 'stroke-width': 1.6 });
        attrs(circle(x, y, r, d.fill, g), { stroke: '#526774', 'stroke-width': 0.85 });
      }
      size(bottom + 58);
      function paint(key) {
        const current = lookup(key);
        for (let d of rows) {
          d.g.style.opacity = !current || d === current ? 1 : 0.39;
          d.ring.style.display = current === d ? '' : 'none';
          if (d.label) d.label.setAttribute('font-weight', d === current ? 600 : 400);
        }
        marker.style.display = current ? '' : 'none';
        if (!current) {
          summary.textContent = '';
          return;
        }
        const d = current;
        svg.append(d.g);
        marker.setAttribute('transform', 'translate(' + legendX(d.p) + ' ' + legendY + ')');
        showPanel(d, [...countryStats(d), ['Religious freedom', d.p + '%']], d.cx, d.cy);
        summary.innerHTML =
          'Freedoms <strong>' +
          score(d.x) +
          '</strong> &nbsp;·&nbsp; Tolerance <strong>' +
          score(d.y) +
          '</strong> &nbsp;·&nbsp; Religious freedom <strong>' +
          d.p +
          '%</strong>';
      }
      return { paint, near };
    }
    function ranks() {
      rows.sort((a, b) => a.r - b.r);
      const step = phone ? 30 : clamp(W * 0.0295, 22, 25.5),
        first = 49;
      const start = phone ? Math.max(108, W * 0.305) : Math.max(185, W * 0.296),
        end = W - (phone ? 49 : Math.max(59, W * 0.086)),
        zeroX = (start + end) / 2;
      const X = (value) => zeroX + ((end - start) * value) / 3.12,
        last = first + step * 36;
      const nameX = phone ? 26 : W * 0.066,
        numX = phone ? 17 : W * 0.035;
      const f = phone ? 11.5 : fs;
      text(0, 11, phone ? '#' : 'Rank', f, muted, 'start', 650);
      text(nameX, 11, 'Country', f, muted, 'start', 650);
      text(W - 1, 11, 'Score', f, muted, 'end', 650);
      for (let i = -3; i <= 3; i++) {
        const t = i / 2;
        if (phone && i % 2 !== 0) continue;
        line(X(t), 29, X(t), last + step * 0.53, t === 0 ? zero : grid, t === 0 ? 1.4 : 1);
        text(X(t), 11, tick(t), Math.max(11, fs - 1), muted, 'middle');
        text(X(t), last + step * 0.53 + 18, tick(t), Math.max(11, fs - 1), muted, 'middle');
      }
      line(0, 29, W, 29, '#cad8e2');
      for (let d of rows) {
        const g = (d.g = group(d.name)),
          y = (d.cy = first + (d.r - 1) * step),
          c = d.z > 0 ? teal : orange;
        const en = X(d.z);
        if ((d.r - 1) % 5 === 0 && d.r > 1) line(0, y - step / 2, W, y - step / 2, grid, 0.95, g);
        d.back = rect(0, y - step / 2, W, step, 'transparent', g, 2);
        d.number = text(numX, y, d.r, Math.max(11, fs - 1), muted, 'end', 400, g);
        const name = wrap(d.name, start - nameX - 2, f, 650);
        d.labels = [];
        name.forEach((v, i) =>
          d.labels.push(
            text(nameX, y + (i - (name.length - 1) / 2) * (f + 1.5), v, f, ink, 'start', 400, g)
          )
        );
        const x = Math.min(en, zeroX);
        d.bar = rect(x, y - step * 0.235, Math.abs(en - zeroX), step * 0.47, c, g);
        text(W - 1, y, score(d.z), f, c, 'end', 700, g);
      }
      size(last + step * 0.53 + 31);
      const syncPressed = chartKeyboard(
        rows.map((d) => [
          d.g,
          [d.name, 'rank ' + d.r, 'score ' + score(d.z), ...countryStats(d).map((pair) => pair.join(' '))]
            .join(', '),
        ])
      );
      function paint(key) {
        syncPressed(selected);
        const d = lookup(key);
        for (const a of rows) {
          const hit = a === d;
          a.back.setAttribute('fill', hit ? (a.z > 0 ? '#e3f5f1' : '#fef0e9') : 'transparent');
          a.labels.forEach((el) => el.setAttribute('font-weight', hit ? 700 : 400));
          a.number.setAttribute('fill', hit ? ink : muted);
          a.bar.setAttribute('opacity', !d || hit ? 1 : 0.54);
        }
        if (!d) return;
        showPanel(d, [...countryStats(d), ['One factor', score(d.z) + '  (#' + d.r + ')']], W * 0.53, d.cy);
      }
      return { paint };
    }
    // One tab stop per chart. Arrow keys move between diagram elements or ranked rows.
    function chartKeyboard(keys) {
      const targets = keys.map(([node, label]) =>
        attrs(node, { role: 'button', 'aria-label': label, tabindex: -1 })
      );
      targets[0].setAttribute('tabindex', 0);
      for (const [i, target] of targets.entries()) {
        target.onfocus = () => {
          if (!target.matches(':focus-visible')) return;
          hover = target.dataset.key;
          update();
        };
        target.onblur = () => {
          hover = '';
          update();
        };
        target.onkeydown = (e) => {
          const key = target.dataset.key;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            choose(key === selected ? '' : key);
            return;
          }
          const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (!step) return;
          e.preventDefault();
          const next = targets[(i + step + targets.length) % targets.length];
          target.setAttribute('tabindex', -1);
          next.setAttribute('tabindex', 0);
          next.focus();
        };
      }
      return (key) =>
        targets.forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.key === key)));
    }
    function update(force = false) {
      const key = hover || selected;
      if (!force && lastKey === key) return;
      lastKey = key;
      if (!isModel) panel.hidden = true;
      if (picker) {
        clear.hidden = !selected;
        picker.value = selected;
      }
      render.paint(key);
    }
    function choose(key) {
      selected = key;
      hover = '';
      update(true);
    }
    function draw() {
      const width = Math.floor(stage.getBoundingClientRect().width);
      if (!width || W === width) return;
      W = width;
      phone = W < 560;
      fs = clamp(W * 0.0175, 12, 15);
      hover = '';
      const role = kind === 'scores' ? 'img' : 'group';
      svg = make('svg', { width: W, role, 'aria-label': image.alt }, null);
      render = isModel ? paths() : kind === 'scores' ? scores() : ranks();
      stage.replaceChildren(svg);
      if (!isModel) stage.append(panel);
      update(true);
    }
    function target(e) {
      return e.target.closest('[data-key]')?.dataset.key || render.near?.(e) || '';
    }
    stage.onpointermove = (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      const key = target(e);
      if (key !== hover) {
        hover = key;
        update();
      }
    };
    stage.onpointerleave = () => {
      hover = '';
      update();
    };
    stage.onclick = (e) => {
      const key = target(e);
      if (key || selected || hover) choose(key === selected ? '' : key);
      else if (!isModel) original.click();
    };
    document.addEventListener('pointerdown', (e) => {
      if (!root.contains(e.target) && (selected || hover)) choose('');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (selected || hover)) choose('');
    });
    root.append(shell);
    draw();
    original.setAttribute('aria-label', 'Expand ' + title);
    original.title = 'Expand image';
    original.insertAdjacentHTML(
      'beforeend',
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6m-3-3v6"/></svg>'
    );
    root.classList.add('ps-ready');
    new ResizeObserver(draw).observe(stage);
  }
  document.querySelectorAll('.pew-speech[data-chart]').forEach(enhance);
})();

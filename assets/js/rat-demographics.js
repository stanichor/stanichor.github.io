document.querySelectorAll('#gender-surveys, #race-surveys, #religion-surveys, #education-surveys, #politics-surveys').forEach(root => {
  const race = root.id === 'race-surveys';
  const religion = root.id === 'religion-surveys';
  const education = root.id === 'education-surveys';
  const politics = root.id === 'politics-surveys';
  const topic = politics ? 'Politics' : education ? 'Education' : religion ? 'Religion' : race ? 'Race' : 'Gender';
  const intro = politics
    ? 'Shares use all reported affiliations. EA asks about left–right position and offers Libertarian separately.'
    : education
    ? 'Highest degree earned. “Below bachelor’s” includes no degree, high school and two-year degrees. Shares exclude “Other” and unanswered questions.'
    : religion
    ? 'LessWrong and SSC/ACX ask about religious beliefs. EA asks about affiliation and groups atheists, agnostics and other nonreligious respondents together.'
    : race
    ? 'LessWrong and SSC/ACX report Hispanic responses separately from White. EA counted each group a respondent selected through 2019. From 2020, people who selected multiple groups appear only under Mixed.'
    : 'Share of survey responses over time. EA reports men and women without a cis/trans split.';
  const yearId = topic.toLowerCase() + '-year';
  const headings = [...root.querySelectorAll('h3')];
  const descriptions = [...root.querySelectorAll('img')].map(img => img.alt);
  if (!headings.length || descriptions.length !== headings.length) return;

  // The fallback source links carry the same survey records used by the chart.
  const number = value => value.toLocaleString('en-US');
  const bounds = JSON.parse(root.querySelector('.survey-sources').dataset.intervals);
  const groups = [...root.querySelectorAll('[data-community]')].map(node => {
    const name = node.dataset.community;
    const surveys = [...node.querySelectorAll('[data-survey]')].map(link => {
      const row = JSON.parse(link.dataset.survey);
      if (row.unplotted) return { ...row, t: row.year };
      const estimate = row.reported_race ? bounds['lw-' + row.year] : row.rounded_race && bounds['ssc-' + row.year];
      if (estimate) {
        row.shares = estimate.entries.map(entry => entry?.share ?? null);
        row.n = estimate.responses.map(number).join('–');
      }
      const n = row.respondents ?? row.n ?? row.counts?.reduce((a, b) => a + b);
      const shares = row.shares ?? row.counts.map(v => v == null ? null : 100 * v / n);
      const rounded = estimate?.entries ?? (name === 'EA' && bounds['rounded-' + row.year]);
      if (rounded && !row.counts) {
        const ranges = rounded.map(entry => {
          if (!entry) return null;
          const [lo, hi] = entry.range;
          return lo === hi ? number(lo) : number(lo) + '–' + number(hi);
        });
        return { ...row, t: row.year, ranges, intervals: rounded.map(v => v?.interval) };
      }
      const intervals = shares.map((share, j) => bounds[(row.counts?.[j] ?? share + '%') + '/' + n]);
      return { ...row, t: row.year, n, shares, intervals };
    });
    const labels = node.dataset.labels && JSON.parse(node.dataset.labels);
    return { name, labels, surveys, data: surveys.filter(row => row.n) };
  });
  if (groups.length !== headings.length) return;
  root.style.setProperty('--survey-columns', groups.length);
  const surveyYears = groups.flatMap(g => g.data.map(row => row.t));
  const start = Math.min(...surveyYears), end = Math.max(...surveyYears);
  const years = Array.from({ length: end - start + 1 }, (_, i) => start + i);

  function sourceLink(group, row, label) {
    const link = document.createElement('a');
    link.href = row.source;
    link.textContent = label;
    link.setAttribute('aria-label', group.name + ' ' + row.t + ' survey');
    return link;
  }


  const percent = value => value.toFixed(1) + '%';
  const formatBounds = interval => interval?.map(v => v < .01 ? '<0.01%' : v.toFixed(2) + '%');
  const element = document.createElement('div');
  element.innerHTML = `
    <div class="survey-title">${topic} by community</div>
    ${politics ? `<div class="survey-modes" role="group" aria-label="Political affiliation comparison">
      <button class="text-button" type="button" aria-pressed="true">All affiliations</button>
      <button class="text-button" type="button" aria-pressed="false">Comparable affiliations</button>
    </div><div class="survey-intro" aria-live="polite">${intro}</div>` : ''}
    <div class="survey-plots">
    ${politics ? '' : `<div class="survey-intro">${intro}</div>`}
    <div class="survey-controls">
      <label class="survey-year-label" for="${yearId}">Survey year · <span class="survey-year"></span></label>
      <label class="survey-bands"><input type="checkbox"> Show 90% Jeffreys intervals</label>
    </div>
    <div class="survey-availability">
      <input class="survey-year-slider" id="${yearId}" aria-label="Survey year" type="range" min="0" max="${years.length - 1}" value="${years.length - 1}">
      <div class="survey-axis" aria-hidden="true">
        <div class="survey-names">${groups.map(g => `<span>${g.name}</span>`).join('')}</div>
        ${years.map(t => `<div class="survey-stop">
          <span class="survey-date"><span>20</span>${String(t).slice(-2)}</span>
          ${groups.map(g => `<span class="${g.data.some(r => r.t === t) ? 'available' : 'missing'}"></span>`).join('')}
        </div>`).join('')}
      </div>
    </div>
    <div class="survey-grid"></div>
    </div>
    <div class="survey-credit"><span>${education ? 'LessWrong and SSC/ACX' : 'LessWrong, SSC/ACX and EA'} surveys · ${start}–${end}</span><b>stanichor.net · Dec 2026</b></div>`;
  const picker = element.querySelector('.survey-year-slider');
  const selected = element.querySelector('.survey-year');
  const stops = element.querySelectorAll('.survey-stop');
  const grid = element.querySelector('.survey-grid');
  const bands = element.querySelector('.survey-bands input');
  let preview = null;

  function setPreview(button) {
    if (preview === button) return;
    preview = button;
    draw();
  }

  for (const [index, group] of groups.entries()) {
    if (politics) {
      const colors = {
        Libertarian: 'orange', Conservative: 'pink', Liberal: 'blue', 'Social democrat': 'teal',
        Socialist: 'violet', Communist: 'red', Anarchist: 'gold', Green: 'green',
        Reactionary: 'slate', Syndicalist: 'indigo', 'Christian democrat': 'brown',
        'Social Darwinist': 'cyan', Other: 'neutral', Marxist: 'violet',
        Neoreactionary: 'slate', 'Alt-right': 'gold', Left: 'violet', 'Center-left': 'blue',
        Center: 'slate', 'Center-right': 'teal', Right: 'pink'
      };
      group.colors = group.labels.map(label => colors[label]);
    } else if (education) {
      group.labels = ['Below bachelor’s', 'Bachelor’s', 'Master’s', 'PhD / Professional'];
      group.colors = ['blue', 'orange', 'teal', 'violet'];
    } else if (religion) {
      group.labels = group.name === 'EA'
        ? ['Nonreligious', 'Christian', 'Buddhist', 'Jewish', 'Hindu', 'Muslim', 'Sikh', 'Other']
        : ['Atheist, not spiritual', 'Atheist, spiritual', 'Agnostic', 'Committed theist', 'Lukewarm theist', 'Deist/pantheist/etc.'];
      group.colors = ['blue', 'orange', 'teal', 'violet', 'pink', 'slate', 'gold', 'green'];
    } else if (race) {
      group.labels ??= ['White', 'Asian', 'Hispanic', 'Middle Eastern', 'Black', 'Other'];
      const colors = { White: 'blue', Asian: 'orange',
        Hispanic: 'teal', 'Middle Eastern': 'violet', Black: 'slate', Other: 'pink',
        Mixed: 'gold', MENA: 'indigo', 'Native American': 'green',
        'Pacific Islander': 'cyan', 'Prefer not to answer': 'neutral' };
      group.colors = group.labels.map(label => colors[label]);
    } else {
      group.labels = group.name === 'EA' ? ['Men', 'Women', 'Other'] : ['Cis men', 'Cis women', 'Trans women', 'Trans men', 'Other'];
      group.colors = group.name === 'EA' ? ['blue', 'orange', 'pink'] : ['blue', 'orange', 'teal', 'violet', 'pink'];
    }
    const panel = document.createElement('section');
    panel.innerHTML = `<div class="survey-n"></div>
      <svg class="survey-chart" role="img"></svg>
      <div class="survey-stats"></div>
      <div class="survey-note"></div>`;
    const heading = headings[index];
    if (index === 1) heading.firstChild.textContent = group.name;
    panel.prepend(heading);
    grid.append(panel);
    group.svg = panel.querySelector('svg');
    group.svg.setAttribute('aria-label', race && group.name === 'EA'
      ? 'EA race shares. White falls from 86.6% in 2017 to 78.3% in 2018 and returns to 86.9% in 2019. With Mixed reported separately from 2020, White alone is about 75–76%.'
      : politics ? group.name + ' political affiliations over time. Select a year to read the shares below.' : descriptions[index]);
    group.n = panel.querySelector('.survey-n');
    group.note = panel.querySelector('.survey-note');
    const stats = panel.querySelector('.survey-stats');
    stats.setAttribute('role', 'group');
    stats.setAttribute('aria-label', group.name + ' chart lines');
    stats.innerHTML = group.labels.map((label, j) =>
      `<button type="button" class="survey-stat text-button" style="--tone:var(--${group.colors[j]})" aria-pressed="true">${label} <span class="survey-count"></span> <b></b></button>`).join('');
    group.buttons = [...stats.querySelectorAll('button')];
    group.counts = stats.querySelectorAll('.survey-count');
    group.values = stats.querySelectorAll('b');
    group.buttons.forEach(button => {
      button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') setPreview(button);
      });
      button.addEventListener('pointerleave', () => {
        if (preview === button) setPreview(null);
      });
      button.addEventListener('focus', () => {
        if (button.matches(':focus-visible')) setPreview(button);
      });
      button.addEventListener('blur', () => {
        if (preview === button) setPreview(null);
      });
      button.addEventListener('click', () => {
        button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
        draw();
      });
    });
  }
  root.classList.add('enhanced');
  root.replaceChildren(element);

  function show() {
    const index = picker.valueAsNumber;
    const t = years[index];
    selected.textContent = t;
    const available = groups.filter(g => g.data.some(r => r.t === t));
    picker.setAttribute('aria-valuetext', available.length
      ? t + ', plotted for ' + available.map(g => g.name).join(', ')
      : t + ', no survey plotted');
    picker.parentElement.style.setProperty('--progress', 100 * index / (years.length - 1) + '%');
    stops.forEach((stop, i) => {
      stop.classList.toggle('current', i === index);
      stop.classList.toggle('past', i < index);
    });
    for (const g of groups) {
      const row = g.data.find(r => r.t === t);
      const survey = row || g.surveys.find(r => r.t === t);
      if (survey) {
        let label = 'Not plotted';
        if (row) {
          label = row.excluded
            ? `${number(row.n)} of ${number(row.n + row.excluded)} responded`
            : number(row.n) + (row.respondents || (race && g.name === 'EA') ? ' respondents' : ' responses');
        }
        g.n.replaceChildren(sourceLink(g, survey, t + ' survey'), ' · ' + label);
      } else {
        g.n.textContent = t + ' · No survey shown';
      }
      const notes = [];
      if (survey?.note) notes.push(survey.note);
      if (survey?.unplotted) notes.push('See the table’s survey notes for the original breakdown.');
      if (survey?.other) notes.push(survey.other + '.');
      if (survey && !row && !survey.unplotted) notes.push('The number who answered this question is unclear.');
      else if (row?.rounded_race) notes.push('Count ranges reflect rounding.');
      else if (row?.ranges && !row.reported_race) notes.push('Count ranges reflect rounding to one decimal place.');
      else if (row && !row.counts && !row.reported_race) notes.push('Intervals account for rounding in the reported percentages.');
      g.note.textContent = notes.join(' ');
      g.guide.setAttribute('transform', 'translate(' + g.x(t) + ' 0)');
      g.values.forEach((value, j) => {
        const count = survey?.counts?.[j];
        g.counts[j].textContent = survey?.ranges?.[j] ?? (count == null ? '—' : number(count));
        value.textContent = survey?.shares?.[j] != null ? percent(survey.shares[j]) : '—';
        const limits = survey?.intervals?.[j]?.map(percent);
        const button = g.buttons[j];
        if (limits) {
          button.setAttribute('aria-description', '90% Jeffreys interval: ' + limits.join('–'));
          value.title = ''; // Suppress the parent’s native line-toggle tooltip.
        } else {
          button.removeAttribute('aria-description');
          value.removeAttribute('title');
        }
      });
      g.indices.forEach((j, k) => {
        const mark = g.guide.children[k + 1];
        const present = row?.shares[j] != null;
        mark.setAttribute('visibility', present ? 'visible' : 'hidden');
        if (present) mark.setAttribute('cy', g.y(row.shares[j]));
      });
    }
  }

  function ribbon(rows, j, x, y, color) {
    if (rows.some(row => !row.intervals[j])) return '';
    const upper = rows.map(row => [x(row.t), y(row.intervals[j][1])]);
    const lower = rows.map(row => [x(row.t), y(row.intervals[j][0])]).reverse();
    if (rows.length === 1) {
      return `<line x1="${upper[0][0]}" x2="${lower[0][0]}" y1="${upper[0][1]}" y2="${lower[0][1]}" stroke="${color}" stroke-width="5" stroke-opacity=".35"/>`;
    }
    return `<polygon points="${upper.concat(lower).join(' ')}" fill="${color}" fill-opacity=".18"/>`;
  }

  function draw() {
    if (!grid.clientWidth) return;
    // Share one scale across panels and years, using only visible series.
    let peak = 0;
    for (const g of groups) {
      g.indices = [];
      g.banded = [];
      g.highlight = g.buttons.indexOf(preview);
      if (preview?.getAttribute('aria-pressed') === 'false') g.highlight = -1;
      g.buttons.forEach((button, j) => {
        if (button.hidden) return;
        const visible = button.getAttribute('aria-pressed') === 'true';
        button.title = (visible ? 'Hide ' : 'Show ') + g.labels[j] + ' line';
        if (!visible) return;
        g.indices.push(j);
        const banded = bands.checked || button === preview;
        if (banded) g.banded.push(j);
        for (const row of g.data) {
          const upper = banded ? row.intervals?.[j]?.[1] : undefined;
          peak = Math.max(peak, row.shares[j], upper ?? 0);
        }
      });
    }
    const scales = [[1, .25], [2, .5], [3, 1], [5, 1], [8, 2], [10, 2],
      [15, 5], [20, 5], [30, 10], [35, 5], [40, 10], [80, 20], [100, 25]];
    if (education || politics) scales.splice(-2, 0, [50, 10], [60, 10]);
    const [max, step] = scales.find(([limit]) => peak > 0 && peak <= limit) ?? [100, 25];
    const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step);
    for (const g of groups) {
      const w = g.svg.clientWidth, bottom = g.svg.clientHeight - 25;
      const left = 36, right = w - 16;
      const x = g.x = t => left + (right - left) * (t - start) / (end - start);
      const y = g.y = v => bottom - (bottom - 10) * v / max;
      const color = j => 'var(--' + g.colors[j] + ')';
      const yearsShown = w < 235 ? [start, Math.round((start + end) / 2), end]
        : [start, start + Math.round((end - start) / 3), end - Math.round((end - start) / 3), end];
      const axes = ticks.map(v => `
        <line x1="${left}" y1="${y(v)}" x2="${right}" y2="${y(v)}" stroke="var(--rule)"/>
        <text x="${left - 5}" y="${y(v) + 4}" text-anchor="end">${v}%</text>`).join('') +
        yearsShown.map(t => `<text x="${x(t)}" y="${bottom + 19}" text-anchor="middle">${t}</text>`).join('');
      // Separate incompatible survey methods even for categories present in both years.
      const breaks = g.data.flatMap((row, i) => row.break_before && i
        ? [x((g.data[i - 1].t + row.t) / 2)] : []);
      const labelY = y(max - step / 2);
      const dividers = breaks.map(u => `<g class="survey-break" fill="var(--ui-muted)">
        <line x1="${u}" x2="${u}" y1="10" y2="${bottom}" stroke="currentColor" stroke-dasharray="2 3"/>
        <text x="${left + 3}" y="${labelY - 2}" font-size="11">Mixed separate</text>
        <text x="${left + 3}" y="${labelY + 10}" font-size="11">from 2020</text>
      </g>`).join('');
      const segments = g.labels.map((_, j) => surveyRuns(g.data, row => row.shares[j]));
      const ribbons = g.banded.flatMap(j => segments[j].map(run => ribbon(run, j, x, y, color(j)))).join('');
      const opacity = j => g.highlight < 0 || j === g.highlight ? 1 : .4;
      const lines = g.indices.flatMap(j => segments[j].map(run => {
        const coords = run.map(r => [x(r.t), y(r.shares[j])]);
        return `<g data-line="${j}" opacity="${opacity(j)}"><polyline fill="none" stroke="${color(j)}" stroke-width="2.2" stroke-linejoin="round" points="${coords.join(' ')}"/>` +
          coords.map(([u, v]) => `<circle cx="${u}" cy="${v}" r="3" fill="${color(j)}"/>`).join('') + '</g>';
      })).join('');
      g.svg.innerHTML = `<g fill="var(--ui-muted)" font-size="11.5">${axes}</g>${dividers}${ribbons}${lines}
        <g><line y1="10" y2="${bottom}" stroke="var(--ui-muted)" stroke-dasharray="3 3" opacity=".65"/>
        ${g.indices.map(j => `<circle data-line="${j}" opacity="${opacity(j)}" r="4.5" fill="${color(j)}" stroke="var(--ui-surface)" stroke-width="1.4"/>`).join('')}</g>`;
      g.guide = g.svg.lastElementChild;
    }
    show();
  }

  bands.onchange = draw;
  picker.oninput = show;
  addSurveyExport(topic, element, groups, () => years[picker.value]);
  draw();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(groups[0].svg);
  else window.addEventListener('resize', draw);
  if (politics) {
    const modes = [...element.querySelectorAll('.survey-modes button')];
    const paired = groups.filter(g => g.name !== 'EA');
    for (const g of paired) {
      g.all = { labels: g.labels, surveys: g.surveys };
      const labels = g.labels.slice(0, 4);
      if (g.name === 'LessWrong') labels[3] = 'Socialist / Social democrat';
      const surveys = g.surveys.map(row => {
        const counts = row.counts.slice(0, 4);
        if (g.name === 'LessWrong' && row.year < 2014) counts[3] = row.counts[g.labels.indexOf('Socialist')];
        const n = counts.reduce((a, b) => a + b);
        return { ...row, counts, n, shares: counts.map(k => 100 * k / n),
          intervals: counts.map(k => bounds[k + '/' + n]) };
      });
      g.comparable = { labels, surveys };
    }
    modes.forEach((button, index) => button.onclick = () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      modes.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      element.querySelector('.survey-intro').textContent = index
        ? 'LessWrong and SSC/ACX shares use four choices. LessWrong renamed Socialist to Social democratic in 2014. From 2022, only Social democrat counts toward that line. EA is unchanged.'
        : intro;
      preview = null;
      for (const g of paired) {
        Object.assign(g, index ? g.comparable : g.all);
        g.data = g.surveys;
        g.buttons.forEach((b, j) => {
          b.hidden = j >= g.labels.length;
          if (!b.hidden) b.firstChild.textContent = g.labels[j] + ' ';
        });
      }
      draw();
      if (window.chartData) {
        const previous = category.value;
        category.length = 1;
        for (const label of new Set(groups.flatMap(g => g.labels))) category.add(new Option(label, label));
        category.value = previous;
        if (category.selectedIndex < 0) category.selectedIndex = 0;
        refresh();
      }
    });
  }
  if (!window.chartData) return;

  const filters = document.createElement('section');
  filters.className = 'survey-filters';
  filters.setAttribute('aria-label', 'Filter ' + topic.toLowerCase() + ' data');
  function filter(label, values) {
    const select = document.createElement('select');
    select.setAttribute('aria-label', label);
    select.add(new Option('All ' + label, ''));
    for (const value of values) select.add(new Option(value, value));
    filters.append(select);
    return select;
  }
  const community = filter('communities', groups.map(g => g.name));
  const allYears = new Set(groups.flatMap(g => g.surveys.map(row => row.t)));
  const year = filter('years', [...allYears].sort((a, b) => b - a));
  const category = filter('categories', new Set(groups.flatMap(g => g.labels)));
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.textContent = 'Reset';
  const total = document.createElement('output');
  filters.append(reset, total);

  const notes = document.createElement('details');
  notes.className = 'survey-table-notes';
  notes.innerHTML = '<summary>Survey notes</summary><ul></ul>';
  const list = notes.querySelector('ul');
  const orderedSurveys = () => groups.flatMap(g => g.surveys.map(row => ({ g, row })))
    .sort((a, b) => b.row.t - a.row.t);

  function tableRows() {
    const rows = [];
    list.replaceChildren();
    for (const { g, row } of orderedSurveys()) {
      if (community.value && community.value !== g.name) continue;
      if (year.value && Number(year.value) !== row.t) continue;
      if (category.value && !g.labels.includes(category.value)) continue;
      if (row.unplotted) {
        const item = document.createElement('li');
        item.append(sourceLink(g, row, g.name + ' ' + row.t), ' (not plotted) · ' + row.unplotted);
        list.append(item);
        continue;
      }
      g.labels.forEach((label, j) => {
        if (category.value && label !== category.value) return;
        if (row.shares[j] == null) return;
        const limits = formatBounds(row.intervals[j]);
        const source = sourceLink(g, row, row.t);
        source.dataset.communityName = g.name;
        source.dataset.category = label;
        source.setAttribute('aria-label', g.name + ' ' + row.t + ' survey, ' + label);
        const count = row.counts?.[j];
        const formatted = v => v == null ? null : number(v);
        rows.push([source, g.name, label, row.ranges?.[j] ?? formatted(count),
          percent(row.shares[j]), limits?.[0], limits?.[1], formatted(row.n)]);
      });
      const info = [];
      if (row.note) info.push(row.note);
      if (row.codebook || row.workbook) info.push('Counts from the linked ' + (row.codebook ? 'codebook.' : 'workbook.'));
      if (row.detail) info.push(row.detail);
      if (row.excluded) info.push(row.excluded + ' nonresponses excluded.');
      if (row.other && (!category.value || category.value === 'Other')) info.push(row.other + '.');
      if (!row.n) info.push('Not plotted because the number who answered is unclear.');
      else if (row.reported_race) info.push('The response range excludes blanks.');
      else if (row.ranges) info.push('Count ranges and intervals account for rounding across all categories.');
      else if (!row.counts) info.push('Intervals account for rounding to the nearest 0.1 percentage point.');
      if (info.length) {
        const item = document.createElement('li');
        item.append(sourceLink(g, row, g.name + ' ' + row.t), ' · ' + info.join(' '));
        if (row.csv) item.append(' · ', sourceLink(g, { ...row, source: row.csv }, 'CSV'));
        if (row.codebook || row.workbook) {
          const link = sourceLink(g, { ...row, source: row.codebook || row.workbook }, row.codebook ? 'Codebook' : 'Workbook');
          link.removeAttribute('aria-label');
          item.append(' · ', link);
        }
        list.append(item);
      }
    }
    notes.hidden = !list.childElementCount;
    if (!rows.length && list.childElementCount) notes.open = true;
    total.textContent = rows.length + (rows.length === 1 ? ' row' : ' rows');
    reset.disabled = !community.value && !year.value && !category.value;
    return rows;
  }

  function renderTable() {
    window.chartData.table(element,
      'Survey years link to sources. Bounds are 90% Jeffreys intervals. ' +
        (race ? 'EA shares use respondents. Multiple selections counted separately through 2019 and as Mixed from 2020. See survey notes for denominators.' : 'Dashes indicate unavailable values.'),
      ['Year', 'Community', 'Category', 'Count', 'Share', '90% lower', '90% upper', race ? 'Respondents' : 'Responses'], tableRows);
  }
  renderTable();
  const details = element.nextElementSibling;
  const summary = details.querySelector('summary');
  summary.insertAdjacentHTML('beforeend', `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3v18h18M6 15l5-6 4 3 6-8"/>
    </svg>`);
  function updateView() {
    summary.title = details.open ? 'Show graphs' : 'Show data table';
    summary.setAttribute('aria-label', summary.title + ' for ' + topic.toLowerCase() + ' by community');
    if (!details.open) draw();
  }
  details.addEventListener('toggle', updateView);
  updateView();
  const region = details.querySelector('[role="region"]');
  region.before(filters);
  region.after(notes);
  function refresh() {
    renderTable();
    region.scrollTo(0, 0);
  }
  filters.addEventListener('change', refresh);
  reset.onclick = () => {
    community.value = year.value = category.value = '';
    refresh();
    community.focus({ preventScroll: true });
  };
});

// Use the same breaks for the on-page chart and the standalone image.
function surveyRuns(rows, value) {
  const runs = [];
  let run;
  for (const row of rows) {
    if (row.break_before || row.isolated) run = null;
    if (value(row) == null) { run = null; continue; }
    if (!run) runs.push(run = []);
    run.push(row);
    if (row.isolated) run = null;
  }
  return runs;
}

function addSurveyExport(topic, element, groups, selectedYear) {
  const key = topic.toLowerCase();
  const icon = path => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const download = icon('M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4');
  const trigger = document.createElement('button');
  trigger.className = 'survey-export';
  trigger.title = 'Export ' + key + ' chart';
  trigger.setAttribute('aria-label', trigger.title);
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.innerHTML = download;
  element.prepend(trigger);

  const dialog = document.createElement('dialog');
  dialog.className = 'survey-export-dialog';
  dialog.setAttribute('aria-labelledby', key + '-export-title');
  dialog.innerHTML = `
    <header><h2 id="${key}-export-title">Export chart</h2>
      <button aria-label="Close export">${icon('M6 6l12 12M6 18 18 6')}</button>
    </header>
    <div class="export-layout">
      <div class="export-preview"><div></div><small></small></div>
      <div class="export-settings">
        <div role="group" aria-label="Chart style">
          <button data-mode="lines">${icon('M2 16l5-6 5 2 4-8m3 0h3M2 19l6-3 4 2 4-5m3 0h3')}
            <span>Direct labels<small>One community over time</small></span></button>
          <button data-mode="overlay">${icon('M2 18l6-5 5 2 9-10M2 6l6 4 6-2 8 10')}
            <span>Community overlay<small>One category across communities</small></span></button>
          <button data-mode="snapshot">${icon('M3 5h18M3 12h13M3 19h7')}
            <span>Ranked snapshot<small>One survey year, highest first</small></span></button>
        </div>
        <div class="export-fields">
          <label>Community<select name="community"></select></label>
          <label>Category<select name="category"></select></label>
          <label>Year<select name="year"></select></label>
          <label>Format<select name="format"><option>PNG</option><option>SVG</option></select></label>
        </div>
        <div class="export-actions">
          <button class="export-copy">${icon('M8 8h12v13H8zM4 16H3V3h12v1')}Copy image</button>
          <button class="export-save">${download}Download</button>
        </div>
        <div role="status"></div>
      </div>
    </div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const [community, category, year, format] = dialog.querySelectorAll('select');
  const modes = dialog.querySelectorAll('[data-mode]');
  const status = find('[role=status]');
  const copy = find('.export-copy');
  copy.hidden = !navigator.clipboard?.write || !window.ClipboardItem;
  const colors = {
    blue: '#245bb4', orange: '#bd4617', teal: '#007763', violet: '#78419f', pink: '#ab3566',
    slate: '#34606e', gold: '#896000', green: '#437323', red: '#ae2821', indigo: '#5146ac',
    brown: '#805232', cyan: '#007397', neutral: '#505865'
  };
  const combined = key === 'gender' ? { Women: ['Cis women', 'Trans women'], Men: ['Cis men', 'Trans men'] } : {};
  groups.forEach((g, i) => community.add(new Option(g.name, i)));

  // Politics can switch denominators and labels between visits to this dialog.
  const comparable = () => key === 'politics' && groups[0].labels === groups[0].comparable.labels;
  function overlayLabels(g) {
    if (comparable() && g.name === 'EA') return [];
    return g.labels.map(label => label === 'Socialist / Social democrat' ? 'Social democrat' : label);
  }
  function refreshOptions() {
    const previous = category.value;
    const labels = new Set([...Object.keys(combined), ...groups.flatMap(overlayLabels)]);
    category.replaceChildren();
    for (const label of labels) {
      if (combined[label] || groups.filter(g => overlayLabels(g).includes(label)).length >= 2) {
        category.add(new Option(label, label));
      }
    }
    if ([...category.options].some(option => option.value === previous)) category.value = previous;
  }
  function seriesFor(g, indices, name, color) {
    const value = r => indices.some(j => r.shares[j] == null) ? null : indices.reduce((v, j) => v + r.shares[j], 0);
    const runs = surveyRuns(g.data, value).map(run => run.map(r => [r.t, value(r)]));
    return { name, color, runs, points: runs.flat() };
  }
  const measure = document.createElement('canvas').getContext('2d');
  function width(text, size, weight = 'bold') {
    measure.font = weight + ' ' + size + 'px Arial';
    return Math.ceil(measure.measureText(text).width);
  }
  let mode = 'lines';
  let image, filename;

  function render(preferredYear = Number(year.value)) {
    const group = groups[community.value];
    const overlay = mode === 'overlay', snapshot = mode === 'snapshot';
    for (const b of modes) b.setAttribute('aria-pressed', b.dataset.mode === mode);
    community.parentElement.hidden = overlay;
    category.parentElement.hidden = !overlay;
    year.parentElement.hidden = !snapshot;
    year.replaceChildren(...group.data.slice().reverse().map(r => new Option(r.t, r.t)));
    const row = group.data.find(r => r.t === preferredYear) ?? group.data.at(-1);
    year.value = row.t;
    status.textContent = '';
    const label = category.value;
    const slug = (overlay ? label : group.name).toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
    const restricted = comparable() && (overlay || group.name !== 'EA');
    filename = key + '-' + slug + (restricted ? '-comparable' : '') + '-' + (snapshot ? row.t : mode);
    const topicName = key === 'politics' ? 'Political affiliations' : topic;
    let title, graph;
    let subtitle = 'Share of survey responses';
    if (snapshot) {
      title = group.name + ' · ' + topicName + ', ' + row.t;
      const unit = row.respondents || (key === 'race' && group.name === 'EA') ? ' respondents' : ' survey responses';
      subtitle = 'Share of ' + row.n.toLocaleString('en-US') + unit;
      if (row.isolated) subtitle += ' · Estimates exclude LessWrong readers';
      if (group.name === 'EA' && ((key === 'race' && row.t < 2020) || (key === 'religion' && row.t === 2019))) {
        subtitle += ' · Multiple selections allowed';
      }
      graph = bars(group.labels.map((name, j) => ({ name, share: row.shares[j] })).filter(r => r.share != null));
    } else if (overlay) {
      const series = [];
      groups.forEach((g, i) => {
        const labels = overlayLabels(g);
        const parts = labels.includes(label) ? [label] : combined[label];
        if (!parts) return;
        series.push(seriesFor(g, parts.map(l => labels.indexOf(l)), g.name, [colors.blue, colors.teal, colors.orange][i]));
      });
      title = (label === 'Other' ? topic + ' · “Other” responses' : label) + ' by community';
      if (combined[label]) subtitle += ' · Cis and trans combined for LessWrong and SSC/ACX';
      else if (label === 'Other') subtitle += ' · Definitions vary by survey';
      if (key === 'race' && series.some(s => s.name === 'EA')) {
        subtitle = 'EA counted multiple selections separately through 2019 and as Mixed from 2020.';
      }
      if (key === 'politics' && series.some(s => s.name === 'EA')) {
        subtitle = 'EA asks about left–right position and offers Libertarian separately.';
      }
      graph = lines(series);
    } else {
      title = topicName + ' of ' + group.name + ' survey respondents';
      const all = group.labels.map((_, j) => j);
      const visible = all.filter(j => group.buttons[j].getAttribute('aria-pressed') === 'true');
      const indices = visible.length ? visible : all;
      if (key === 'race' && group.name === 'EA') subtitle = 'Multiple selections counted separately through 2019 and as Mixed from 2020.';
      if (key === 'religion' && group.name === 'EA') subtitle = 'Religious affiliation · Multiple selections allowed in 2019';
      if (indices.length < all.length) subtitle += ' · Selected categories';
      graph = lines(indices.map(j => seriesFor(group, [j], group.labels[j], colors[group.colors[j]])));
    }
    if (restricted) {
      subtitle = snapshot ? subtitle + ' · Four affiliations only' : 'Share among four affiliations';
      if ((!overlay && group.name === 'LessWrong' && !snapshot) || (overlay && label === 'Social democrat')) {
        subtitle += ' · LessWrong used “Socialist” before 2014';
      }
    }
    const titleSize = Math.min(39, Math.floor(880 * 39 / width(title, 39)));
    const subtitleSize = Math.min(22, Math.floor(880 * 22 / width(subtitle, 22, 'normal')));
    image = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1215" viewBox="0 0 960 607.5"
      font-family="Arial, sans-serif" fill="#152f49" role="img" aria-label="${title}">
      <rect width="960" height="608" fill="white"/>
      <text x="38" y="60" font-size="${titleSize}" font-weight="700">${title}</text>
      <text x="38" y="99" font-size="${subtitleSize}" fill="#496078">${subtitle}</text>
      ${graph}
      <path d="M38 537H922" stroke="#c9d6df" stroke-width="2"/>
      <g font-size="20" fill="#496078"><text x="38" y="578">stanichor.net/rat-demographics/</text>
      <text x="922" y="578" text-anchor="end" font-weight="bold">Stanichor · Dec 2026</text></g>
    </svg>`;
    find('.export-preview div').innerHTML = image;
    find('.export-preview small').textContent = (format.value === 'PNG' ? '1,920 × 1,215 px' : 'Scalable vector graphic') + ' · White background';
  }

  const percent = p => p.toFixed(1) + '%';
  function bars(rows) {
    const step = 380 / rows.length;
    const size = Math.min(27, Math.floor(step * .72));
    const left = Math.max(197, ...rows.map(r => width(r.name, size, 'normal') + 24));
    const height = Math.min(38, step * .58);
    return rows.sort((a, b) => b.share - a.share).map(({ name, share }, i) => {
      const length = share * (775 - left) / 100;
      return `<g transform="translate(38 ${130 + step * (i + .5)})" font-size="${size}">
        <text y="${size / 3}">${name}</text><rect x="${left}" y="${-height / 2}" width="${length}" height="${height}" rx="3" fill="${colors.blue}"/>
        <text x="${left + 14 + length}" y="${size / 3}" font-weight="bold">${percent(share)}</text></g>`;
    }).join('');
  }

  function lines(series) {
    const points = series.flatMap(s => s.points);
    const years = points.map(p => p[0]);
    const first = Math.min(...years), last = Math.max(...years);
    const peak = Math.max(...points.map(p => p[1]));
    const step = [.25, .5, 1, 2, 3, 4, 5, 8, 10, 15, 20, 25].find(v => peak <= v * 4);
    const overlay = mode === 'overlay';
    const gap = Math.min(37, 320 / Math.max(1, series.length - 1));
    const size = Math.min(23, Math.floor(gap * .78));
    // Some response options disappear. Date the last observed value in that case.
    const caption = ({ name, points }) => {
      const t = points.at(-1)[0];
      return name + (overlay || t !== last ? ' (' + t + ')' : '');
    };
    const right = Math.min(640, 855 - width('100.0%', size) - Math.max(...series.map(s => width(caption(s), size))));
    const x = t => 105 + (right - 105) * (t - first) / Math.max(1, last - first);
    const y = p => 465 - 320 * p / (step * 4);
    let svg = '<g font-size="22" fill="#496078">';
    for (let i = 0; i <= 4; i++) {
      svg += `<path d="M105 ${y(i * step)}H${right}" stroke="#dce5ed" stroke-width="2"/>
        <text x="90" y="${y(i * step) + 7}" text-anchor="end">${i * step}%</text>`;
    }
    const ticks = Math.min(4, last - first);
    for (let i = 0; i <= ticks; i++) {
      const t = Math.round(first + (last - first) * i / Math.max(1, ticks));
      svg += `<text x="${x(t)}" y="507" text-anchor="middle">${t}</text>`;
    }
    svg += '</g>';
    // Pack labels up from the baseline, keeping the latest values in order.
    series.sort((a, b) => a.points.at(-1)[1] - b.points.at(-1)[1]);
    let limit = 465;
    for (const [i, line] of series.entries()) {
      const { color, points, runs } = line;
      const [t, share] = points.at(-1);
      const pos = Math.min(limit, Math.max(y(share), 145 + (series.length - 1 - i) * gap));
      limit = pos - gap;
      svg += runs.map(run => `<polyline points="${run.map(([t, p]) => [x(t), y(p)]).join(' ')}" stroke="${color}" fill="none" stroke-width="4" stroke-linejoin="round"/>`).join('');
      svg += `<g fill="${color}" font-size="${size}" font-weight="bold">
        ${points.map(([t, p]) => `<circle cx="${x(t)}" cy="${y(p)}" r="5.5"/>`).join('')}
        <path d="M${x(t) + 7} ${y(share)} L${right + 41} ${pos}" stroke="${color}" stroke-width="1.5" fill="none"/>
        <text x="${right + 51}" y="${pos + 8}">${caption(line)}</text><text x="922" y="${pos + 8}" text-anchor="end">${percent(share)}</text></g>`;
    }
    return svg;
  }

  async function png(blob) {
    const url = URL.createObjectURL(blob);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext('2d').drawImage(img, 0, 0);
      return await new Promise((resolve, reject) => canvas.toBlob(b => b ? resolve(b) : reject()));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  trigger.onclick = () => {
    refreshOptions();
    const t = selectedYear();
    community.value = Math.max(0, groups.findIndex(g => g.data.some(r => r.t === t)));
    render(t);
    dialog.showModal();
  };
  find('header button').onclick = () => dialog.close();
  modes.forEach(b => b.onclick = () => { mode = b.dataset.mode; render(); });
  dialog.onchange = () => render();
  copy.onclick = async () => {
    try {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': png(new Blob([image], { type: 'image/svg+xml' })) })]);
      status.textContent = 'Image copied as PNG.';
    } catch {
      status.textContent = 'Could not copy. Download the image instead.';
    }
  };
  find('.export-save').onclick = async () => {
    const svg = new Blob([image], { type: 'image/svg+xml' });
    const name = filename + '.' + format.value.toLowerCase();
    try {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(format.value === 'PNG' ? await png(svg) : svg);
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      status.textContent = 'Could not save the image. Try SVG.';
    }
  };
}

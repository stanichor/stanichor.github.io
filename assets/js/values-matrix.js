(() => {
  const img = document.querySelector('.values-im-figure img[src*="/values-im/factor-corr-"]');
  if (!img) return;
  // Lower triangle of the joint fit, with the same rounding and colors as square-original.png.
  const names = ["Impression Management", "Self-Deceptive Enhancement", "Universalism", "Benevolence", "Tradition", "Conformity", "Security", "Power", "Achievement", "Hedonism", "Stimulation", "Self-Direction", "Spirituality"];
  const rows = [
    [["1", "#016500", "white"]],
    [[".02", "#f6fef6", "#06121d"], ["1", "#016500", "white"]],
    [["0", "#ffffff", "#06121d"], ["0", "#ffffff", "#06121d"], ["1", "#016500", "white"]],
    [[".20", "#b3f4b1", "#06121d"], ["−.01", "#fff9f8", "#06121d"], ["−.04", "#feedeb", "#06121d"], ["1", "#016500", "white"]],
    [[".02", "#f6fef6", "#06121d"], [".06", "#eafcea", "#06121d"], ["−.18", "#fcb9b4", "#06121d"], ["−.10", "#fdd8d4", "#06121d"], ["1", "#016500", "white"]],
    [[".16", "#c4f7c3", "#06121d"], ["−.03", "#fef3f2", "#06121d"], ["−.27", "#fa988f", "#06121d"], [".05", "#edfded", "#06121d"], [".18", "#bbf6ba", "#06121d"], ["1", "#016500", "white"]],
    [["−.09", "#fededb", "#06121d"], [".27", "#97f095", "#06121d"], [".21", "#b0f4ae", "#06121d"], ["−.17", "#fcbcb7", "#06121d"], [".05", "#edfded", "#06121d"], [".75", "#09a908", "#06121d"], ["1", "#016500", "white"]],
    [["−.24", "#fba49d", "#06121d"], [".18", "#bbf6ba", "#06121d"], ["−.22", "#fbaaa3", "#06121d"], ["−.66", "#cd1b25", "white"], ["−.03", "#fef3f2", "#06121d"], ["−.14", "#fdc8c4", "#06121d"], ["−.02", "#fff6f5", "#06121d"], ["1", "#016500", "white"]],
    [["−.28", "#fa9289", "#06121d"], [".31", "#86eb85", "#06121d"], ["−.17", "#fcbfba", "#06121d"], ["−.18", "#fcbcb7", "#06121d"], ["−.46", "#f24b3d", "#06121d"], ["−.26", "#fa988f", "#06121d"], ["−.11", "#fdd5d1", "#06121d"], [".74", "#0aaa09", "#06121d"], ["1", "#016500", "white"]],
    [["−.27", "#fa988f", "#06121d"], [".12", "#d3f9d2", "#06121d"], [".01", "#fcfffc", "#06121d"], ["−.13", "#fdcbc7", "#06121d"], ["−.28", "#fa9289", "#06121d"], ["−.15", "#fdc5c1", "#06121d"], ["0", "#fffcfc", "#06121d"], [".11", "#d3f9d2", "#06121d"], [".21", "#b0f4ae", "#06121d"], ["1", "#016500", "white"]],
    [["−.10", "#fdd8d4", "#06121d"], [".04", "#f0fdf0", "#06121d"], ["−.04", "#fef0ef", "#06121d"], ["−.10", "#fdd8d4", "#06121d"], ["−.08", "#fee1de", "#06121d"], ["−.45", "#f24e40", "#06121d"], ["−.39", "#f5675a", "#06121d"], [".08", "#dffbde", "#06121d"], [".11", "#d6f9d5", "#06121d"], [".33", "#7de97b", "#06121d"], ["1", "#016500", "white"]],
    [["−.05", "#feeae8", "#06121d"], [".19", "#b8f5b7", "#06121d"], [".03", "#f3fdf3", "#06121d"], ["−.17", "#fcbcb7", "#06121d"], ["−.50", "#ee3a2c", "black"], ["−.40", "#f46457", "#06121d"], ["−.23", "#fba49d", "#06121d"], ["−.13", "#fdcbc7", "#06121d"], [".04", "#f0fdf0", "#06121d"], [".06", "#eafcea", "#06121d"], [".22", "#aaf3a8", "#06121d"], ["1", "#016500", "white"]],
    [[".14", "#caf8c9", "#06121d"], ["−.07", "#fee1de", "#06121d"], ["−.18", "#fcb9b4", "#06121d"], [".07", "#e5fbe4", "#06121d"], ["−.66", "#cf1d26", "white"], [".09", "#dcfadb", "#06121d"], ["0", "#ffffff", "#06121d"], ["−.19", "#fcb6b0", "#06121d"], [".07", "#e8fce7", "#06121d"], [".33", "#7de97b", "#06121d"], ["−.15", "#fdc5c1", "#06121d"], [".51", "#34d533", "#06121d"], ["1", "#016500", "white"]],
  ];
  const ramp = '#67001f,#bb0a22,#f03c2c,#fb9e96,#ffffff,#a1f29f,#37d836,#09a908,#016500';
  // 90% highest-density intervals from the same joint fit, excluding the fixed diagonal.
  const intervals = [
    [],
    ["[−.06, .11]"],
    ["[−.05, .04]", "[−.05, .05]"],
    ["[.12, .30]", "[−.09, .06]", "[−.11, .03]"],
    ["[−.03, .08]", "[0, .11]", "[−.25, −.11]", "[−.16, −.04]"],
    ["[.07, .25]", "[−.11, .06]", "[−.35, −.16]", "[−.04, .14]", "[.09, .27]"],
    ["[−.17, 0]", "[.17, .36]", "[.12, .30]", "[−.27, −.08]", "[−.04, .14]", "[.66, .84]"],
    ["[−.31, −.17]", "[.10, .25]", "[−.28, −.15]", "[−.73, −.59]", "[−.12, .05]", "[−.23, −.05]", "[−.12, .08]"],
    ["[−.37, −.20]", "[.22, .39]", "[−.26, −.09]", "[−.26, −.09]", "[−.55, −.37]", "[−.36, −.16]", "[−.21, −.01]", "[.67, .81]"],
    ["[−.35, −.18]", "[.05, .19]", "[−.06, .08]", "[−.20, −.06]", "[−.36, −.20]", "[−.23, −.07]", "[−.08, .08]", "[.03, .18]", "[.12, .29]"],
    ["[−.17, −.03]", "[−.03, .11]", "[−.11, .04]", "[−.17, −.03]", "[−.15, −.01]", "[−.54, −.36]", "[−.47, −.30]", "[.01, .17]", "[.03, .19]", "[.26, .41]"],
    ["[−.14, .04]", "[.09, .27]", "[−.06, .13]", "[−.25, −.08]", "[−.60, −.41]", "[−.50, −.31]", "[−.33, −.12]", "[−.25, −.01]", "[−.09, .17]", "[−.07, .17]", "[.10, .32]"],
    ["[−.01, .29]", "[−.23, .08]", "[−.32, −.02]", "[−.07, .22]", "[−.79, −.53]", "[−.11, .24]", "[−.17, .17]", "[−.36, −.04]", "[−.11, .24]", "[.19, .49]", "[−.33, .01]", "[.35, .65]"],
  ];
  const labels = ['IM','SDE','Univ.','Benev.','Trad.','Conf.','Sec.','Power','Achiev.','Hedon.','Stim.','Self-dir.','Spirit.'];
  const chart = img.parentElement;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const title = make('span','vm-title');
  const expand = make('a','vm-expand','Correlations among value and social desirability factors');
  expand.href = img.src;
  expand.title = 'Open full-size chart';
  const download = make('a','vm-download');
  download.href = img.src;
  download.download = 'value-correlations.png';
  download.title = 'Download chart as PNG';
  download.setAttribute('aria-label',download.title);
  download.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
  title.append(expand,download);
  const scroll = make('span','vm-scroll');
  const grid = make('span','vm-grid');
  grid.setAttribute('role','grid');
  grid.setAttribute('aria-label',img.alt);
  scroll.append(grid);
  const tip = make('span','vm-tip');
  tip.hidden = true;
  tip.setAttribute('aria-hidden','true');
  const legend = make('span','vm-legend');
  const scale = make('span','vm-scale');
  scale.style.background = 'linear-gradient(to right,'+ramp+')';
  legend.append('Correlation',' −1',scale,'+1');
  const credit = make('span','vm-credit');
  credit.append('Danioni & Barni (2021) data',make('span','','stanichor.net · Dec 2026'));
  const cells = [], headers = [], columns = [];
  let active, pinned, current;
  function clear() {
    if (!active) return;
    const {i,j} = active;
    active.classList.remove('selected');
    headers[i].classList.remove('marked');
    columns[j].classList.remove('marked');
    cells[i].forEach((cell,k) => {
      cell.classList.remove('along');
      cells[k][j].classList.remove('along');
    });
    active = null;
    tip.hidden = true;
  }
  function show(cell) {
    clear();
    if (!cell) return;
    active = cell;
    const {i,j} = cell;
    headers[i].classList.add('marked');
    columns[j].classList.add('marked');
    cells[i].forEach((el,k) => {
      el.classList.add('along');
      cells[k][j].classList.add('along');
    });
    cell.classList.add('selected');
    tip.textContent = cell.getAttribute('aria-label');
    tip.hidden = false;
    const box = chart.getBoundingClientRect(), rect = cell.getBoundingClientRect();
    const x = rect.left + rect.width/2 - box.left;
    tip.style.left = Math.max(0,Math.min(box.width-tip.offsetWidth,x-tip.offsetWidth/2))+'px';
    tip.style.top = (rect.top < tip.offsetHeight+10 ? rect.bottom+7 : rect.top-tip.offsetHeight-7)-box.top+'px';
  }
  function reset() { pinned = null; clear(); }
  function move(cell) {
    if (current) current.tabIndex = -1;
    current = cell;
    cell.tabIndex = 0;
  }
  const header = make('span','vm-row');
  header.setAttribute('role','row');
  header.append(make('span','vm-label'));
  labels.forEach((label,j) => {
    const col = make('span','vm-col',label);
    col.setAttribute('role','columnheader');
    col.setAttribute('aria-label',names[j]);
    columns.push(col);
    header.append(col);
  });
  grid.append(header);
  names.forEach((name,i) => {
    const row = make('span','vm-row');
    row.setAttribute('role','row');
    const head = make('span','vm-label',name);
    head.setAttribute('role','rowheader');
    headers.push(head);
    row.append(head);
    cells.push(names.map((other,j) => {
      const [value,bg,fg] = rows[Math.max(i,j)][Math.min(i,j)];
      const cell = make('span','vm-cell',value);
      Object.assign(cell,{i,j,tabIndex:-1});
      cell.style.backgroundColor = bg;
      cell.style.color = fg;
      cell.setAttribute('role','gridcell');
      const interval = intervals[Math.max(i,j)][Math.min(i,j)];
      const label = i === j ? name+' · r = 1'
        : name+' × '+other+'\nr = '+value+' · 90% credible interval '+interval;
      cell.setAttribute('aria-label',label);
      cell.onpointerenter = e => { if (e.pointerType !== 'touch') show(cell); };
      cell.onfocus = () => { move(cell); show(cell); };
      cell.setAttribute('aria-haspopup','dialog');
      cell.onkeydown = e => {
        if (e.key === 'Escape') return reset();
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          return cell.click();
        }
        const next = {ArrowLeft:[i,j-1],ArrowRight:[i,j+1],ArrowDown:[i+1,j],
          ArrowUp:[i-1,j],Home:[i,0],End:[i,names.length-1]}[e.key];
        if (!next) return;
        e.preventDefault();
        const target = cells[next[0]]?.[next[1]];
        if (!target) return;
        pinned = null;
        target.scrollIntoView({block:'nearest',inline:'nearest'});
        target.focus({preventScroll:true});
      };
      row.append(cell);
      return cell;
    }));
    grid.append(row);
  });
  // Reuse the site's image viewer. Touch needs a first tap to inspect the interval.
  let touch = false;
  chart.onpointerdown = e => { touch = e.pointerType === 'touch'; };
  chart.onclick = e => {
    if (e.target.closest('a')) return;
    const cell = e.target.closest('.vm-cell');
    if (cell && touch && e.detail && pinned !== cell) {
      move(cell);
      pinned = cell;
      show(cell);
      return;
    }
    reset();
    expand.click();
  };
  move(cells[8][0]);
  grid.onpointerover = e => {
    if (e.pointerType !== 'touch' && !e.target.classList.contains('vm-cell')) show(pinned);
  };
  grid.onpointerleave = e => { if (e.pointerType !== 'touch') show(pinned); };
  grid.onfocusout = e => { if (!grid.contains(e.relatedTarget)) reset(); };
  scroll.onscroll = () => {
    if (active && active === document.activeElement && active.matches(':focus-visible')) show(active);
    else reset();
  };
  window.addEventListener('resize',reset);
  document.addEventListener('pointerdown',e => { if (!grid.contains(e.target)) reset(); });
  chart.classList.add('vm-chart');
  img.loading = 'eager';
  img.hidden = true;
  expand.append(img);
  chart.append(title,scroll,legend,credit,tip);
})();

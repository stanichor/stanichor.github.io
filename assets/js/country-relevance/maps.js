(() => {
  const data = window.countryAtlas;
  if (!data) return; // Keep the static images and links if the data failed to load.
  const codes = Object.keys(data.names).sort((a,b) => data.names[a].localeCompare(data.names[b], 'en'));
  // The opening sentence uses names like “the Philippines” and “Ireland”.
  const countryKey = name => name.replace(/^the /i, '').replace(/^Republic of Ireland$/, 'Ireland');
  const reader = countryKey(document.getElementById('reader-country')?.textContent.trim() || '');
  const readerIndex = codes.findIndex(code => countryKey(data.names[code]) === reader);
  if (readerIndex > 0) codes.unshift(codes.splice(readerIndex, 1)[0]);

  const compact = matchMedia('(max-width: 42rem)');
  const fmt = n => {
    const value = Math.abs(n).toFixed(2);
    return value === '0.00' ? value : (n < 0 ? '−' : '+') + value;
  };
  const node = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const credit = 'stanichor.net · Dec 2026';
  const attention = 'Wikipedia links (2026) · Pageviews & Google Trends (2021–2026)';
  const populationSources = attention + ' · UN population (2023)';
  function figureCredit(sources) {
    const footer = node('span','figure-credit');
    footer.append(node('span','',sources),node('strong','',credit));
    return footer;
  }
  function button(label, action) {
    const el = node('button', '', label);
    el.type = 'button';
    el.onclick = action;
    return el;
  }
  const svgNode = (tag, attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
    return el;
  };
  const world = svgNode('svg', {viewBox:'30 152 1540 760', role:'img'});
  // Project the antimeridian using the same Equal Earth transform as the land.
  const east = [];
  for (let degree = -90; degree <= 90; degree++) {
    const t = Math.asin(Math.sqrt(3) / 2 * Math.sin(degree * Math.PI / 180));
    const x = 2 * Math.sqrt(3) * Math.PI * Math.cos(t) /
      (3 * (1.340264 - 3*.081106*t**2 + 7*.000893*t**6 + 9*.003796*t**8));
    const y = t * (1.340264 - .081106*t**2 + .000893*t**6 + .003796*t**8);
    east.push([800 + 280*x, 532 - 280*y]);
  }
  const west = east.map(([x,y]) => [1600-x,y]).reverse();
  const points = east.concat(west).map(([x,y]) => x.toFixed(2)+','+y.toFixed(2)).join(' ');
  world.append(svgNode('polygon', {points, fill:'var(--sea)', stroke:'none', 'pointer-events':'none'}));
  for (const [code, d] of Object.entries(data.paths)) {
    world.append(svgNode('path', {d, 'data-code':code, 'fill-rule':'evenodd'}));
  }
  for (const [code,[cx,cy]] of Object.entries(data.dots)) {
    world.append(svgNode('circle', {cx,cy,r:3.4,'data-code':code}));
  }

  // Match each fill to its position on the diverging legend in either theme.
  const ramp = ['low','lower','warm','mid','cool','higher','high'];
  const position = (value,limit) => Math.asinh(4*value/limit)/Math.asinh(4);
  function scoreColor(value,limit) {
    const t = 3 + 3*Math.max(-1,Math.min(1,position(value,limit)));
    const i = Math.min(5,Math.floor(t));
    return `color-mix(in srgb, var(--${ramp[i]}) ${100*(1+i-t)}%, var(--${ramp[i+1]}))`;
  }

  // The smoothed regions have different memberships from the original factors.
  const regionNames = {
    'General relevance': 'The West',
    'East Asian': 'East Asia & Indochina',
    'Southeast Asian': 'Maritime Southeast Asia',
    'South Asian': 'South Asia',
    'Central Asian': 'Inner Eurasia',
    'Arab': 'Middle East & North Africa',
    'African': 'Eastern & Southern Africa',
    'Latin American': 'Latin America',
    'Balkan': 'The Balkans',
    'Central European': 'Central Europe',
    'Belarusian / post-Soviet': 'Eastern Europe',
    'Baltic': 'Baltic States',
    'Nordic': 'Nordic Countries',
    'West African': 'West & Central Africa',
    'Pacific': 'Oceania',
    'Caribbean': 'Greater Caribbean',
    'Anglophone': 'British Empire'
  };

  function build(source, version, mode) {
    const fit = data[version];
    const gallery = mode === 'factors';
    const categorical = mode === 'highest' || mode === 'final';
    const palette = {...(mode === 'final' ? data.finalPalette : fit.palette), 'General relevance':'var(--general)'};
    const layers = gallery ? fit.layers.slice(1) : [fit.layers[0]];
    const id = 'atlas-' + version + '-' + mode;
    const title = mode === 'final' ? 'Regional affinities' :
      mode === 'highest' ? 'Highest factor by country' : 'Country relevance';
    const root = node('div', 'country-atlas' + (gallery ? ' values-im-explorer values-im-enhanced' : ''));
    const panel = node('div', 'atlas-panel' + (gallery ? ' values-im-panel' : ''));
    panel.id = id;
    const heading = node('strong','atlas-title');
    const header = node('div','atlas-heading');
    const download = chartDownload();
    header.append(heading,download);
    const note = node('span','atlas-note');
    const controls = node('div','atlas-controls');
    const select = node('select');
    select.setAttribute('aria-label','Find a country');
    select.add(new Option('Find a country…',''));
    for (const code of codes) select.add(new Option(data.names[code],code));
    const viewport = node('div','atlas-viewport');
    const map = world.cloneNode(true);
    viewport.append(map);
    const shapes = [...map.querySelectorAll('[data-code]')];
    const readout = node('div','atlas-readout');
    readout.setAttribute('aria-live','polite');
    const legend = node('div','atlas-legend');
    const extremes = node('div','atlas-extremes');
    const tools = node('div','atlas-tools');
    const footer = node('div','atlas-footer');
    const original = node('a', '', 'Open image');
    const links = gallery ? [...source.querySelectorAll('.atlas-links a')] : [source.querySelector('a')];
    if (links.length !== layers.length) return;
    const sources = node('span','atlas-sources');
    footer.append(sources,original,node('strong','',credit));
    controls.append(select,tools);
    panel.append(header,note,controls,viewport,readout,legend,extremes,footer);
    const tooltip = node('div','atlas-tip');
    tooltip.hidden = true;
    tooltip.setAttribute('aria-hidden','true');
    panel.append(tooltip);
    let current, pinned = '', shown = '', zoom = 1;
    const groupLabel = name => mode === 'final' ? (regionNames[name] || name) : name;
    let groups = mode === 'final' ? data.final : fit.winners;
    let slider;
    function setupHierarchy() {
      const steps = data.regionMerges;
      const total = steps.length + 1;
      const minimum = 5;
      const stage = node('div','atlas-regional-stage');
      const rail = node('div','atlas-region-rail');
      const status = node('div','atlas-merge');
      status.setAttribute('aria-live','polite');
      slider = node('input','atlas-region-slider');
      slider.type = 'range';
      slider.min = minimum;
      slider.max = total;
      slider.value = total;
      slider.setAttribute('aria-orientation','vertical');
      slider.setAttribute('aria-label','Number of regions');
      const ruler = node('div','atlas-ruler');
      ruler.setAttribute('aria-hidden','true');
      for (let n = total; n >= minimum; n--) {
        const tick = node('span','',String(n));
        tick.style.top = (total-n)*100/(total-minimum)+'%';
        ruler.append(tick);
      }
      rail.append(ruler,slider);
      viewport.replaceWith(stage);
      stage.append(viewport,rail);
      stage.after(status);
      function describe(step) {
        return groupLabel(step.left)+' + '+groupLabel(step.right);
      }
      slider.oninput = () => {
        const n = Number(slider.value);
        const count = total-n;
        const title = n+' regions';
        slider.setAttribute('aria-valuetext',title);
        ruler.style.setProperty('--position',count*100/(total-minimum)+'%');
        for (const tick of ruler.children) tick.classList.toggle('current',tick.textContent === slider.value);
        heading.textContent = 'Regional affinities · '+title;
        map.setAttribute('aria-label',heading.textContent);
        note.textContent = 'Move the slider to combine regions. Select a color to isolate a group.';
        const labels = new Map(Object.keys(data.finalPalette).map(key=>[key,key]));
        for (const step of steps.slice(0,count)) {
          for (const [key,name] of labels) {
            if (name===step.left || name===step.right) labels.set(key,step.name);
          }
          palette[step.name] = palette[step.color];
        }
        groups = Object.fromEntries(codes.map(code=>[code,[labels.get(data.final[code][0])]]));
        for (const shape of shapes) {
          shape.classList.remove('atlas-dim');
          const row = groups[shape.dataset.code];
          if (row) shape.style.fill = palette[row[0]];
        }
        status.replaceChildren();
        if (count) status.append(node('div','', 'Merged · '+describe(steps[count-1])));
        if (n>minimum) status.append(node('div','', 'Next · '+describe(steps[count])));
        legend.replaceChildren();
        groupKey();
        tooltip.hidden = true;
        shown = null;
        show(pinned);
        updateReset();
        original.href = count ? new URL('regional-'+n+'.png',links[0].href).href : links[0].href;
        setDownload(download,original.href,heading.textContent+' map');
      };
      slider.oninput();
    }

    function show(code) {
      if (shown === code) return;
      shown = code;
      // Draw the whole selected border above neighboring countries.
      for (const shape of map.querySelectorAll('.atlas-focus')) shape.classList.remove('atlas-focus');
      for (const shape of shapes) {
        if (shape.dataset.code !== code) continue;
        shape.classList.add('atlas-focus');
        if (shape.tagName === 'path') map.insertBefore(shape, map.querySelector('circle'));
      }
      if (!code) {
        readout.textContent = 'Hover or tap a country to see its ' + (categorical ? 'assignment.' : 'score and rank.');
        return;
      }
      const label = node('strong','',data.names[code]);
      let detail;
      if (mode === 'highest') {
        const [category,first,a,second,b] = groups[code];
        detail = (category === first ? '' : category + ' · ') + first + ' ' + fmt(a) + ' · ' + second + ' ' + fmt(b);
      } else if (mode === 'final') {
        const [group,score,previous] = data.final[code];
        detail = groups[code][0] !== group ? groupLabel(groups[code][0]) +
          (groupLabel(groups[code][0]) === groupLabel(group) ? '' : ' · Original region: ' + groupLabel(group))
          : groupLabel(group) + ' ' + fmt(score) + (group !== previous ? ' · Before smoothing: ' + groupLabel(previous) : '');
      } else {
        const [value, rank] = current.values[code];
        detail = fmt(value) + ' SD · #' + rank + ' of ' + codes.length;
      }
      readout.replaceChildren(label, node('span','',detail));
    }

    function pin(code) {
      pinned = code;
      updateReset();
      select.value = code;
      show(code);
      if (zoom > 1 && code) {
        const bounds = map.querySelector('circle[data-code="'+code+'"],path[data-code="'+code+'"]').getBoundingClientRect();
        const frame = viewport.getBoundingClientRect();
        viewport.scrollBy(bounds.x+bounds.width/2-frame.x-frame.width/2,bounds.y+bounds.height/2-frame.y-frame.height/2);
      }
    }
    select.onchange = () => pin(select.value);
    const hit = e => data.names[e.target.dataset.code] ? e.target.dataset.code : '';
    map.onpointermove = e => {
      const code = hit(e);
      tooltip.hidden = !code || e.pointerType !== 'mouse' || e.buttons !== 0;
      if (e.pointerType === 'touch' || e.buttons) return;
      show(code || pinned);
      if (tooltip.hidden) return;
      tooltip.textContent = data.names[code] + ' · ' + (categorical ? groupLabel(groups[code][0]) : fmt(current.values[code][0]));
      const rect = panel.getBoundingClientRect();
      tooltip.style.left = Math.max(2, Math.min(e.clientX-rect.left+12, rect.width-tooltip.offsetWidth-5))+'px';
      tooltip.style.top = e.clientY-rect.top-tooltip.offsetHeight-12+'px';
    };
    viewport.onpointerleave = () => { tooltip.hidden = true; show(pinned); };
    map.onclick = e => pin(hit(e) === pinned ? '' : hit(e));

    function scale(next) {
      zoom = next;
      map.style.width = zoom * 100 + '%';
      minus.disabled = zoom === 1;
      plus.disabled = zoom === 8;
      updateReset();
      viewport.tabIndex = zoom > 1 ? 0 : -1;
      if (pinned) pin(pinned);
      else viewport.scrollTo((viewport.scrollWidth-viewport.clientWidth)/2,(viewport.scrollHeight-viewport.clientHeight)/2);
    }
    const minus = button('−', () => scale(zoom/2));
    const plus = button('+', () => scale(zoom*2));
    const reset = button('Reset', () => {
      for (const chip of legend.querySelectorAll('[aria-pressed=true]')) chip.click();
      if (slider) { slider.value = slider.max; slider.oninput(); }
      pin('');
      scale(1);
    });
    function updateReset() {
      reset.disabled = (!slider || slider.value === slider.max) && zoom === 1 && !pinned && !legend.querySelector('[aria-pressed=true]');
    }
    minus.setAttribute('aria-label','Zoom out');
    plus.setAttribute('aria-label','Zoom in');
    tools.append(minus,plus,reset);
    let drag;
    viewport.onpointerdown = e => {
      if (zoom > 1 && e.pointerType === 'mouse' && e.button === 0)
        drag = {x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};
    };
    viewport.onpointermove = e => {
      if (!drag || !e.buttons) return;
      const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
      if (Math.abs(dx)+Math.abs(dy)>4) {
        viewport.setPointerCapture(e.pointerId);
        viewport.scrollTo(drag.left-dx,drag.top-dy);
      }
    };
    viewport.onpointerup = viewport.onpointercancel = () => { drag = null; };

    function groupKey() {
      for (const [name, color] of Object.entries(palette)) {
        const members = codes.filter(c => groups[c][0] === name);
        if (!members.length) continue;
        const chip = button(groupLabel(name) + ' (' + members.length + ')', () => {
          const active = chip.getAttribute('aria-pressed') !== 'true';
          for (const other of legend.children) other.setAttribute('aria-pressed',String(active && other === chip));
          updateReset();
          for (const s of shapes) s.classList.toggle('atlas-dim',active && !members.includes(s.dataset.code));
        });
        chip.style.setProperty('--swatch',color);
        chip.setAttribute('aria-pressed','false');
        legend.append(chip);
      }
    }
    function scoreKey() {
      const limit = gallery ? 6 : 3;
      const bar = node('div','atlas-bar');
      const ticks = node('div','atlas-ticks');
      for (const n of [-limit,-2,-1,0,1,2,limit]) {
        const tick = node('span','',n>0?'+'+n:String(n).replace('-','−'));
        tick.style.left = (50+50*position(n,limit))+'%';
        ticks.append(tick);
      }
      legend.append(bar,ticks);
    }
    function ranking() {
      const ordered = codes.slice().sort((a,b)=>current.values[a][1]-current.values[b][1]);
      extremes.replaceChildren();
      for (const end of ['Highest','Lowest']) {
        const list = node('div');
        list.append(node('strong','',end));
        if (end === 'Lowest') ordered.reverse();
        for (const code of ordered.slice(0,5)) {
          const item = button('',()=>pin(code));
          item.append(node('span','',data.names[code]),node('b','',fmt(current.values[code][0])));
          list.append(item);
        }
        extremes.append(list);
      }
    }
    const tabs = node('div','values-im-tabs');
    function activate(index) {
      tooltip.hidden = true;
      current = layers[index];
      heading.textContent = gallery ? current.title + ' affinity' : title;
      const searchOnly = gallery && version === 'new' && index >= 12;
      sources.textContent = (searchOnly ? 'Google Trends (2021–2026)' : attention) +
        ' · Natural Earth · Equal Earth projection';
      note.textContent = gallery ? (searchOnly ? 'Google Trends only · Adjusted for general relevance' : 'Attention after accounting for general relevance') :
        mode === 'highest' ? 'General relevance and '+(fit.layers.length-1)+' cultural factors · Select a color to isolate a group' :
        mode === 'final' ? 'Combined scores with geographic smoothing · Select a color to isolate a group' :
        (version === 'new' ? 'Revised' : 'Original') + ' scores in standard deviations';
      map.setAttribute('aria-label',heading.textContent + '. Use the country list for individual results.');
      original.href = links[index].href;
      const downloadURL = version === 'old' && mode === 'relevance'
        ? new URL('country-relevance.png', original.href).href : original.href;
      setDownload(download,downloadURL,heading.textContent+' map');
      for (const s of shapes) {
        const code = s.dataset.code;
        if (data.names[code]) s.style.fill = categorical ? palette[groups[code][0]] : scoreColor(current.values[code][0],gallery ? 6 : 3);
      }
      if (gallery) {
        [...tabs.children].forEach((tab,i) => {
          tab.setAttribute('aria-selected',String(i===index));
          tab.tabIndex = i===index ? 0 : -1;
        });
        panel.setAttribute('aria-labelledby',tabs.children[index].id);
        ranking();
      }
      shown = null;
      show(pinned);
    }
    if (gallery) {
      tabs.setAttribute('role','tablist');
      tabs.setAttribute('aria-label',source.dataset.version+' cultural factors');
      tabs.setAttribute('aria-orientation','horizontal');
      panel.setAttribute('role','tabpanel');
      layers.forEach((layer,i)=>{
        const tab = button(layer.title,()=>{
          activate(i);
          if (compact.matches) tabs.scrollLeft = tab.offsetLeft - (tabs.clientWidth-tab.offsetWidth)/2;
        });
        tab.id = id+'-'+i;
        tab.setAttribute('role','tab');
        tab.setAttribute('aria-controls',id);
        tab.onkeydown = e => {
          const keys = {Home:0,End:layers.length-1,ArrowLeft:(i+layers.length-1)%layers.length,
            ArrowRight:(i+1)%layers.length};
          if (!Object.hasOwn(keys,e.key)) return;
          e.preventDefault();
          activate(keys[e.key]);
          tabs.children[keys[e.key]].focus();
        };
        tabs.append(tab);
      });
      root.append(tabs);
    }
    if (categorical) groupKey(); else scoreKey();
    root.append(panel);
    activate(0);
    if (mode === 'final' && data.regionMerges) setupHierarchy();
    source.replaceWith(root);
    scale(1);
  }

  function setDownload(download,src,label) {
    download.href = src;
    download.download = new URL(download.href).pathname.split('/').pop();
    download.title = 'Download '+label+' as PNG';
    download.setAttribute('aria-label',download.title);
  }
  function chartDownload(img) {
    const download = node('a','relevance-download');
    if (img) setDownload(download,img.src,'chart');
    download.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
    return download;
  }
  function enablePredictions(img) {
    const colors = {'Expanded Europe':'#245cc4','Everyone else':'#007c72',Africa:'#ca491e'};
    const rows = codes.filter(code=>data.predictions[code]).map(code=>{
      const [group,...predicted] = data.predictions[code];
      return {code,group,predicted,actual:data.old.layers[0].values[code][0]};
    });
    const chart=img.closest('p');
    chart.classList.add('relevance-plot','prediction-chart');
    img.loading='eager';
    img.closest('a').setAttribute('aria-label','Open full-size prediction comparison');
    const title=node('span','relevance-title','How well can we predict country relevance?');
    title.append(chartDownload(img));
    const legend=node('span','continent-legend three-legend');
    legend.setAttribute('role','group');
    legend.setAttribute('aria-label','Highlight a region in both panels');
    const grid=node('span','prediction-panels');
    const controls=node('span','population-controls');
    const select=node('select');
    select.setAttribute('aria-label','Compare predictions for a country');
    select.add(new Option('Find a country…',''));
    for (const row of rows) select.add(new Option(data.names[row.code],row.code));
    const details=node('span','population-details');
    details.setAttribute('aria-live','polite');
    controls.append(select,details);
    const x = v=>48+(v+2.5)*68;
    const y = v=>14+(3.12-v)*62;
    let active='', pinned='', chosen;
    const panels=['Population and region','Population, region and consumption'].map((name,i)=>{
      const panel=node('span','prediction-panel');
      const svg=svgNode('svg',{viewBox:'0 0 440 403','aria-hidden':true});
      const add=(tag,attrs,parent=svg)=>{
        const el=svgNode(tag,attrs);
        parent.append(el);
        return el;
      };
      const line=(x1,y1,x2,y2,stroke)=>add('line',{x1,y1,x2,y2,stroke});
      const label=(value,x,y,anchor='middle')=>{
        const el=add('text',{x,y,'text-anchor':anchor,fill:'#51677a','font-size':14});
        el.textContent=value;
        return el;
      };
      for(let n=-2;n<=3;n++){
        line(x(n),14,x(n),y(-2.18),'#e0e8ec');
        line(48,y(n),x(3.05),y(n),'#e0e8ec');
        label(String(n).replace('-','−'),x(n),364);
        label(String(n).replace('-','−'),39,y(n)+5,'end');
      }
      label('Predicted relevance',235,391);
      label('Actual relevance',13,179).setAttribute('transform','rotate(-90 13 179)');
      const diagonal=line(x(-2.18),y(-2.18),x(3.05),y(3.05),'#51677a');
      diagonal.setAttribute('stroke-dasharray','6 5');
      diagonal.setAttribute('stroke-width',1.5);
      const points=add('g',{});
      const dots=rows.map(row=>add('circle',{cx:x(row.predicted[i]),cy:y(row.actual),r:4,
        stroke:'white','stroke-width':.7,'data-country':row.code},points));
      const annotations=add('g',{'pointer-events':'none'});
      const positions=i===0?{USA:[347,34],JPN:[209,80],ZAF:[179,131],SYC:[57,226],GTM:[260,267]}:
        {USA:[347,34],MAR:[210,121],SYR:[161,154],CPV:[58,204],GTM:[260,267]};
      const names=[];
      for (const row of rows) {
        const pos=positions[row.code];
        if (!pos) continue;
        const [tx,ty]=pos, cx=x(row.predicted[i]), cy=y(row.actual);
        const g=add('g',{},annotations);
        add('line',{x1:tx,y1:ty-4,x2:cx,y2:cy,stroke:'#738394','stroke-width':.8},g);
        const t=add('text',{x:tx,y:ty,'text-anchor':tx>cx?'start':'end',fill:'#142e46',
          'font-size':13,'font-weight':650,stroke:'white','stroke-width':3,'paint-order':'stroke'},g);
        if (row.code==='SYC'||row.code==='CPV') t.setAttribute('text-anchor','start');
        t.textContent=data.names[row.code];
        names.push([g,row]);
      }
      const mark=add('g',{'pointer-events':'none'});
      const tip=node('span','population-tip');
      const stage=node('span','population-stage');
      stage.append(svg,tip);
      const heading=node('strong','',name);
      panel.append(heading,stage);
      grid.append(panel);
      const r=label(i===0?'r = 0.93':'r = 0.96',59,37,'start');
      r.setAttribute('font-weight',700);
      function hit(e) {
        const rect=svg.getBoundingClientRect();
        let distance=e.pointerType==='touch'?24:13, nearest;
        for (const row of rows) {
          if(active && active!==row.group) continue;
          const delta=Math.hypot(e.clientX-rect.left-x(row.predicted[i])*rect.width/440,
            e.clientY-rect.top-y(row.actual)*rect.height/403);
          if(delta<distance) {distance=delta; nearest=row;}
        }
        return nearest;
      }
      stage.onpointermove=e=>{
        if(e.pointerType==='touch')return;
        const row=hit(e);
        show(row||chosen,row?i:-1);
      };
      stage.onpointerleave=()=>show(chosen);
      stage.onclick=e=>choose(hit(e));
      let lastRow, lastGroup, lastHover;
      return function render(row,hover) {
        if(row===lastRow && active===lastGroup && hover===lastHover)return;
        lastRow=row; lastGroup=active; lastHover=hover;
        tip.hidden=true;
        mark.replaceChildren();
        annotations.style.display=row?'none':'';
        for (const [g,p] of names) g.style.display=active && active!==p.group?'none':'';
        points.setAttribute('opacity',row ? .32 : 1);
        dots.forEach((dot,j)=>{
          const p=rows[j];
          dot.setAttribute('fill',active && p.group!==active?'#dae1e7':colors[p.group]);

        });
        if(!row)return;
        const cx=x(row.predicted[i]),cy=y(row.actual),color=colors[row.group];
        add('circle',{cx,cy,r:8,stroke:color,'stroke-width':1.7,fill:'white'},mark);
        add('circle',{cx,cy,r:5,fill:color},mark);
        if(hover!==i)return;
        tip.replaceChildren(node('strong','',data.names[row.code]),document.createTextNode(
          '\nActual  '+fmt(row.actual)+'\nWithout consumption  '+fmt(row.predicted[0])+
          '\nWith consumption  '+fmt(row.predicted[1])));
        tip.hidden=false;
        const px=cx*stage.clientWidth/440,py=cy*svg.clientHeight/403;
        tip.style.left=Math.max(0,Math.min(stage.clientWidth-tip.offsetWidth,px-tip.offsetWidth/2))+'px';
        tip.style.top=(py>tip.offsetHeight+13?py-tip.offsetHeight-12:py+12)+'px';
      };
    });
    function show(row,hover=-1) {
      if (active && row?.group!==active) row=null;
      panels.forEach(render=>render(row,hover));
    }
    function choose(row) {
      if (!row || (active && row.group!==active)) filter('',true);
      chosen=row;
      select.value=row?.code||'';
      details.textContent=row?'Actual '+fmt(row.actual)+' · Without consumption '+fmt(row.predicted[0])+
        ' · With consumption '+fmt(row.predicted[1]):'';
      show(row);
    }
    function filter(group,lock=false) {
      if(lock)pinned=group;
      active=group;
      for(const el of legend.children) {
        el.classList.toggle('muted',!!active && active!==el.textContent);
        el.setAttribute('aria-pressed',String(pinned===el.textContent));
      }
      show(chosen);
    }
    for(const [group,color] of Object.entries(colors)) {
      const item=button(group,()=>filter(pinned===group?'':group,true));
      item.style.setProperty('--continent',color);
      item.onpointerenter=e=>{if(e.pointerType!=='touch')filter(group);};
      item.onpointerleave=()=>filter(pinned);
      item.onfocus=()=>{if(item.matches(':focus-visible'))filter(group);};
      item.onblur=()=>filter(pinned);
      legend.append(item);
    }
    select.onchange=()=>choose(rows.find(p=>p.code===select.value));
    chart.addEventListener('keydown',e=>{if(e.key==='Escape')choose();});
    chart.append(title,node('span','relevance-note','The closer a country sits to the diagonal, the closer its predicted score is to its actual score.'),
      legend,grid,controls,node('span','relevance-foot','Each country’s prediction uses the other 165 countries.'));
    chart.append(figureCredit(populationSources+' · World Bank ICP (2021)'));
    filter('');
  }
  const comparison=document.querySelector('.post-content img[src$="/country-relevance/predicted_vs_actual.png"]');
  if(comparison && data.predictions)enablePredictions(comparison);

  const additions = ['USA','CAN','AUS','NZL'];
  const groupPrediction = (fit,pop,region) =>
    fit.levels[region] + fit.slope*Math.log2(pop/1e7);

  function enableErrors(img) {
    const {people,geographic,expanded} = data.population;
    const chart = img.closest('p');
    chart.classList.add('relevance-plot','error-chart');
    img.loading = 'eager';
    img.closest('a').setAttribute('aria-label','Open full-size prediction errors');
    const heading = node('span','relevance-title','How far off were the predictions?');
    heading.append(chartDownload(img));
    const key = node('span','error-key');
    key.append(node('span','before','Before'),node('span','after','After'));
    const plot = node('span','error-plot');
    const axis = node('span','error-axis');
    const readout = node('span','error-readout');
    readout.setAttribute('aria-live','polite');
    const position = gap => (gap+.6)/2.6*100+'%';
    for(const tick of [-.5,0,.5,1,1.5]) {
      const grid = node('span','error-grid');
      grid.style.left = position(tick);
      const text = node('span','',tick===0?'0':(tick>0?'+':'−')+Math.abs(tick));
      grid.append(text);
      if (!tick) grid.classList.add('zero');
      axis.append(grid);
    }
    plot.append(axis);
    let pinned;
    const rows = [];
    function preview(row) {
      for (const item of rows) {
        item.classList.toggle('current',row===item);
        item.setAttribute('aria-pressed',String(pinned===item));
      }
      readout.textContent = row?.getAttribute('aria-label') || 'Actual relevance minus predicted relevance';
    }
    for (const code of additions) {
      const actual = data.old.layers[0].values[code][0];
      const before = groupPrediction(geographic,people[code],'Everyone else');
      const after = groupPrediction(expanded,people[code],'Expanded Europe');
      const row = button('',()=>{
        pinned = pinned===row ? null : row;
        preview(pinned);
      });
      row.setAttribute('aria-label',data.names[code]+' · Actual '+fmt(actual)+' · Predicted before '+fmt(before)+' · After '+fmt(after));
      const track = node('span','error-track');
      const bar = node('span','error-bar');
      bar.style.left = position(actual-after);
      bar.style.right = 'calc(100% - '+position(actual-before)+')';
      track.append(bar);
      for (const [cls,predicted] of [['before',before],['after',after]]) {
        const dot=node('span',cls,fmt(actual-predicted));
        dot.style.left=position(actual-predicted);
        track.append(dot);
      }
      row.append(node('span','',data.names[code]),track);
      row.onpointerenter=e=>{if(e.pointerType!=='touch')preview(row);};
      row.onpointerleave=()=>preview(pinned);
      row.onfocus=()=>preview(row);
      row.onblur=()=>preview(pinned);
      row.onkeydown=e=>{if(e.key==='Escape'){pinned=null;preview();}};
      rows.push(row);
      plot.append(row);
    }
    preview();
    chart.append(heading,node('span','relevance-note','Grouping the four countries with Europe brings all four predictions closer to the actual scores.'),key,plot,readout,figureCredit(populationSources));
  }
  const errorImage=document.querySelector('.post-content img[src$="/country-relevance/expanded-europe.png"]');
  if (errorImage && data.population?.expanded) enableErrors(errorImage);

  function enablePopulation(img, view='population') {
    const regroup = view==='regrouping-gaps';
    const grouped = regroup || view==='three-groups' || view==='four-countries';
    const four = view==='four-countries';
    const hasLegend = view!=='population';
    const featured = new Set(regroup ? ['ISR','CYP','TUR','GEO','ARM','EGY','MAR','TUN','LBY','DZA'] : additions);
    const spotlight = four || regroup;
    const europe = regroup ? 'Expanded Europe' : 'Europe';
    const palette = grouped ? {[europe]:'#245cc4','Everyone else':'#007c72',Africa:'#ca491e'} : {Europe:'#245cc4', Africa:'#cf481e', Asia:'#008273',
      'North America':'#9342aa', 'South America':'#d78600', Oceania:'#319ed1'};
    const title = regroup ? 'Who still stands out?' : four ? 'Four countries close to the European line' :
      grouped ? 'How much does geography matter?' : hasLegend ? 'Country relevance by continent' : 'Country relevance and population';
    const {people,intercept,slope,continents} = data.population;
    const geographic = regroup ? data.population.expanded : data.population.geographic;
    const predict = (pop,region) => grouped
      ? groupPrediction(geographic,pop,region)
      : intercept + slope*Math.log(pop/1e6);
    const points = codes.map(code => {
      const pop = people[code], score = data.old.layers[0].values[code][0];
      const continent = continents?.[code];
      const region = !grouped ? continent :
        continent==='Europe' || (regroup && additions.includes(code)) ? europe :
        continent==='Africa' ? 'Africa' : 'Everyone else';
      const predicted = predict(pop,region);
      return {code,pop,score,predicted,gap:score-predicted,region};
    }).sort((a,b)=>b.gap-a.gap);
    const extremes = [...points.slice(0,5),...points.slice(-5)];
    const chart = img.closest('p');
    chart.classList.add('relevance-plot','population-chart');
    img.loading = 'eager';
    img.closest('a').setAttribute('aria-label','Open full-size chart: '+title);
    const heading = node('span','relevance-title',title);
    heading.append(chartDownload(img));
    const stage = node('span','population-stage');
    const svg = svgNode('svg',{'aria-hidden':true});
    const tip = node('span','population-tip');
    tip.hidden = true;
    stage.append(svg,tip);
    const select = node('select');
    select.setAttribute('aria-label','Highlight a country: '+title);
    select.add(new Option('Find a country…',''));
    for (const code of codes) select.add(new Option(data.names[code],code));
    const controls = node('span','population-controls');
    const details = node('span','population-details');
    details.setAttribute('aria-live','polite');
    controls.append(select,details);
    chart.append(heading);
    let active = '', pinned = '';
    const legend = node('span','continent-legend');
    const summary = node('span','relevance-note');
    const instruction = regroup ? 'The ten highlighted countries receive more attention than their group and population predict.' :
      four ? 'The four highlighted countries are still in the “Everyone else” group.' :
      grouped ? 'At the same population, the European and African predictions differ by 1.94 points.' :
      'The line shows the relevance predicted by population alone.';
    function emphasize(region) {
      if (region === active) return;
      active = region;
      if (!grouped) {
        const group = points.filter(p => p.region === region);
        const above = group.filter(p => p.gap > 0).length;
        summary.textContent = region
          ? region+' · '+above+' out of '+group.length+' ('+Math.round(100*above/group.length)+'%) above the line'
          : instruction;
      }
      for (const item of legend.children) {
        item.classList.toggle('muted', !!active && item.textContent !== active);
      }
      layout(true);
    }
    function pin(region) {
      pinned = region;
      for (const item of legend.children)
        item.setAttribute('aria-pressed',String(item.textContent === pinned));
      emphasize(pinned);
    }
    if (hasLegend) {
      summary.setAttribute('aria-live','polite');
      summary.textContent = instruction;
      legend.setAttribute('role','group');
      legend.setAttribute('aria-label',grouped?'Highlight a group':'Highlight a continent');
      for (const [region,fill] of Object.entries(palette)) {
        const item = button(region,()=>pin(pinned === region ? '' : region));
        item.style.setProperty('--continent',fill);
        item.setAttribute('aria-pressed','false');
        item.onpointerenter = e => { if (e.pointerType !== 'touch') emphasize(region); };
        item.onpointerleave = e => { if (e.pointerType !== 'touch') emphasize(pinned); };
        item.onfocus = () => { if (item.matches(':focus-visible')) emphasize(region); };
        item.onblur = () => emphasize(pinned);
        legend.append(item);
      }
      chart.append(summary,legend);
      if (grouped) legend.classList.add('three-legend');
    } else {
      chart.append(node('span','relevance-note','The five countries furthest above the line and the five furthest below it are highlighted.'));
    }
    chart.append(stage);
    if (four) chart.append(node('span','relevance-note','The dashed line extends the European fit to the US population.'));
    chart.append(controls,figureCredit(populationSources));
    const color = p => hasLegend ? palette[p.region] : p.gap>0 ? '#00796e' : '#b14a1a';
    const muted = p => active && p.region !== active;
    const highlight = svgNode('g',{'pointer-events':'none'});
    let width=0, height, selected;
    const add = (tag,attrs,parent=svg) => {
      const child=svgNode(tag,attrs);
      parent.append(child);
      return child;
    };
    const line = (x1,y1,x2,y2,stroke,sw=1,parent) => add('line',{x1,y1,x2,y2,stroke,'stroke-width':sw},parent);
    function textAt(x,y,label,anchor='middle',fill='#506780',bold=false) {
      const t=add('text',{x,y,fill,'text-anchor':anchor,'dominant-baseline':'middle',
        'font-size':width<600?11.5:13,'font-weight':bold?650:400,stroke:'white','stroke-width':3,'paint-order':'stroke'});
      t.textContent=label;
    }
    function show(p, hover=false) {
      highlight.replaceChildren();
      tip.hidden = true;
      if (!p || muted(p)) return;
      const c=color(p);
      line(p.x,p.y,p.x,p.base,c,2,highlight);
      for (const [cy,fill] of [[p.base,'white'],[p.y,c]])
        add('circle',{cx:p.x,cy,r:4.6,fill,stroke:c,'stroke-width':1.6},highlight);
      add('circle',{cx:p.x,cy:p.y,r:7.5,fill:'none',stroke:c},highlight);
      if (!hover) return;
      tip.replaceChildren(node('strong','',data.names[p.code]+(hasLegend?' · '+p.region:'')),document.createTextNode(
        '\nPopulation  '+p.pop.toLocaleString('en-US')+'\nActual  '+fmt(p.score)+'   Predicted  '+fmt(p.predicted)+'\nGap  '+fmt(p.gap)));
      tip.hidden=false;
      tip.style.left=Math.max(0,Math.min(width-tip.offsetWidth,p.x-tip.offsetWidth/2))+'px';
      tip.style.top=(p.y>tip.offsetHeight+15?p.y-tip.offsetHeight-13:p.y+13)+'px';
    }
    function choose(p) {
      if (hasLegend && (!p || muted(p))) pin('');
      selected=p;
      select.value=p?.code || '';
      details.textContent=p ? p.pop.toLocaleString('en-US')+' people · Actual '+fmt(p.score)+' · Predicted '+fmt(p.predicted)+' · Gap '+fmt(p.gap) : '';
      show(p);
    }
    select.onchange=()=>choose(points.find(p=>p.code===select.value));
    function drawGroups(X,Y,small) {
      const other = 'Everyone else';
      const mutedLine = '#cbd6df';
      for (const [group,c] of Object.entries(palette)) {
        const pops = points.filter(p=>p.region===group).map(p=>p.pop);
        const lo=Math.min(...pops), hi=Math.max(...pops);
        const stroke=active && active!==group ? mutedLine : c;
        const at = pop=>Y(predict(pop,group));
        line(X(lo),at(lo),X(hi),at(hi),stroke,2.2);
        if (four && group==='Europe')
          line(X(hi),at(hi),X(people.USA),at(people.USA),stroke,2).setAttribute('stroke-dasharray','5 4');
        if (active && active!==group) continue;
        if (spotlight) {
          const pop = {[europe]:regroup?2000:4500, Africa:260000, [other]:7800}[group];
          if (!small) textAt(X(pop),at(pop)+(group===europe?(regroup?-31:-17):16),group,'middle',c,true);
        } else if (!small) {
          textAt(X(270000),at(270000),group,'end',c,true);
        }
      }
      if (spotlight || active) return;
      const pop=small?180000:480000, x=X(pop), base=Y(predict(pop,other));
      for (const group of ['Europe','Africa']) {
        const y=Y(predict(pop,group)), dir=Math.sign(base-y);
        const ink='#142e46';
        line(x,base,x,y,ink,1.5);
        for (const dx of [-4,4]) {
          line(x,base,x+dx,base-dir*5,ink,1.5);
          line(x,y,x+dx,y+dir*5,ink,1.5);
        }
        textAt(x+8,(base+y)/2,fmt(geographic.levels[group]-geographic.levels[other]),'start',ink,true);
      }
    }
    function layout(force=false) {
      if (!stage.clientWidth || (!force && width===stage.clientWidth)) return;
      width=stage.clientWidth;
      height=Math.max(340,Math.round(width*.55));
      svg.setAttribute('viewBox','0 0 '+width+' '+height);
      svg.replaceChildren();
      const small=width<690, left=width<500?38:54, right=width-12, bottom=height-55;
      const X=pop=>left+(Math.log10(pop)-2.4)/7.1*(right-left);
      const Y=score=>12+(3.2-score)/6.1*(bottom-12);
      const ink='#142e46', grid='#e2eaed';
      for (let j=-2;j<=3;j++) {
        line(left,Y(j),right,Y(j),grid);
        textAt(left-6,Y(j),String(j).replace('-','−'),'end');
      }
      for (let j=3;j<=9;j+=width<460?2:1) {
        const x=X(10**j);
        line(x,12,x,bottom,grid);
        const tick=width<740?['1k','10k','100k','1M','10M','100M','1B']:['1,000','10,000','100,000','1 million','10 million','100 million','1 billion'];
        textAt(x,bottom+14,tick[j-3]);
      }
      textAt((left+right)/2,height-12,'Population in 2023 (log scale)','middle',ink);
      textAt(8,(bottom+12)/2,'Relevance score','middle',ink);
      svg.lastChild.setAttribute('transform','rotate(-90 8 '+(bottom+12)/2+')');
      if (grouped) drawGroups(X,Y,small);
      else {
        const lo=Math.min(...Object.values(people)),hi=Math.max(...Object.values(people));
        line(X(lo),Y(predict(lo)),X(hi),Y(predict(hi)),ink,1.8);
      }
      for (const p of points) {
        p.x=X(p.pop); p.y=Y(p.score); p.base=Y(p.predicted);
        if (regroup && featured.has(p.code) && !muted(p))
          line(p.x,p.y,p.x,p.base,color(p),1.5);
        if (four && featured.has(p.code) && !muted(p))
          line(p.x,p.y,p.x,p.base,color(p),1.4).setAttribute('stroke-dasharray','2 3');
        if (!hasLegend && extremes.includes(p)) line(p.x,p.y,p.x,p.base,color(p),.85).setAttribute('opacity',.62);
      }
      const ordered = points.slice().reverse();
      if (spotlight) ordered.sort((a,b)=>Number(featured.has(a.code))-Number(featured.has(b.code)));
      if (active) ordered.sort((a,b)=>Number(muted(b))-Number(muted(a)));
      for (const p of ordered) {
        const featuredDot=spotlight && featured.has(p.code) && !muted(p);
        const bold=!hasLegend && extremes.includes(p);
        const fill = muted(p) ? '#d7e0e6' : spotlight && !active && !featuredDot ? '#b1c1cd' :
          hasLegend || bold ? color(p) : '#a1b5c2';
        add('circle',{cx:p.x,cy:p.y,r:featuredDot?5:bold?4:width<500?2.45:3.25,
          fill,opacity:grouped && !spotlight && !active ? .62 : 1,stroke:'white','stroke-width':.7,'data-country':p.code});
      }
      // Label positions follow the print figure, with fewer callouts on narrow plots.
      const labels=small ? {VAT:[.01,.44,'start'],SSD:[.72,.947,'middle'],USA:[.99,.02,'end']} : {
        VAT:[.01,.46,'start'],FRA:[.72,.09,'end'],DEU:[.77,.015,'end'],USA:[.995,.03,'end'],
        GBR:[.72,.17,'end'],CAF:[.54,.96,'end'],SLE:[.66,.85,'end'],BDI:[.73,.82,'start'],
        BFA:[.775,.73,'start'],SSD:[.68,.95,'start']
      };
      const continentLabels = small ? labels : {
        VAT:[.01,.44,'start'], FRA:[.70,.075,'end'], USA:[.90,.02,'middle'],
        AUS:[.61,.19,'end'], CHN:[.94,.16,'end'], BRA:[.88,.225,'middle'], SSD:[.78,.91,'start']
      };
      const candidates = {
        ISR:[.56,.23,'end'], CYP:[.45,.36,'end'], TUR:[.77,.085,'end'],
        GEO:[.515,.29,'end'], ARM:[.51,.535,'end'], EGY:[.86,.29,'start'],
        MAR:[.71,.39,'end'], TUN:[.605,.52,'end'], LBY:[.52,.73,'end'], DZA:[.83,.58,'start']
      };
      const groupLabels=regroup ? (small && !active ?
        {ISR:[.59,.20,'end'],TUR:[.83,.075,'end'],EGY:[.99,.40,'end'],CYP:[.48,.34,'end']} :
        candidates) : four ? {
        USA:[.99,.03,'end'], NZL:[.54,.32,'end'], AUS:[.66,.13,'end'], CAN:[.845,.207,'start']
      } : {VAT:[.01,.44,'start'], USA:[.94,.02,'end'], SSD:[.73,.94,'middle']};
      const callouts=[];
      for (const p of hasLegend ? points : extremes) {
        if (muted(p)) continue;
        const pos=(grouped ? groupLabels : hasLegend ? continentLabels : labels)[p.code];
        if (!pos) continue;
        const [u,v,anchor]=pos, x=left+u*(right-left), y=12+v*(bottom-12);
        if ((!small || spotlight) && p.code!=='VAT' && p.code!=='USA') line(p.x,p.y,x,y,'#718396',.85);
        callouts.push([x+(anchor==='end'?-3:3),y,data.names[p.code]+(hasLegend?'':'  '+fmt(p.gap)),anchor,hasLegend && !regroup?ink:color(p),true]);
      }
      for (const args of callouts) textAt(...args);
      svg.append(highlight);
      show(selected);
    }
    function hit(e) {
      const rect=svg.getBoundingClientRect();
      let best=e.pointerType==='touch'?24:13, nearest;
      for (const p of points) {
        if (muted(p)) continue;
        const dist=Math.hypot(e.clientX-rect.left-p.x,e.clientY-rect.top-p.y);
        if (dist<best) { nearest=p; best=dist; }
      }
      return nearest;
    }
    stage.onpointermove=e=>{
      if(e.pointerType==='touch')return;
      const p=hit(e);
      show(p || selected,!!p);
    };
    stage.onpointerleave=()=>show(selected);
    stage.onclick=e=>choose(hit(e));
    chart.addEventListener('keydown',e=>{if(e.key==='Escape')choose();});
    layout();
    new ResizeObserver(()=>layout()).observe(stage);
  }
  const populationChart=document.querySelector('.post-content img[src$="/country-relevance/population.png"]');
  if (populationChart && data.population) enablePopulation(populationChart);

  const continentChart=document.querySelector('.post-content img[src$="/country-relevance/continents.png"]');
  if (continentChart && data.population?.continents) enablePopulation(continentChart,'continents');

  for (const view of ['three-groups','four-countries','regrouping-gaps']) {
    const img = document.querySelector('.post-content img[src$="/country-relevance/'+view+'.png"]');
    if (img && data.population?.geographic && (view!=='regrouping-gaps' || data.population.expanded)) enablePopulation(img,view);
  }

  function enableDistribution(img) {
    const link = img.closest('a');
    const chart = link.parentElement;
    const values = data.old.layers[0].values;
    const dots = codes.slice().sort((a,b) => values[b][1] - values[a][1]).map(code => {
      const [score,rank] = values[code];
      return {name:data.names[code], score, rank, label:data.names[code] + ' · ' + fmt(score),
        el:node('span',rank <= 10 ? 'high' : rank > codes.length-10 ? 'low' : '')};
    });
    const plot = node('span','relevance-dots');
    const tip = node('span','relevance-tip');
    tip.setAttribute('aria-hidden','true');
    const ticks = [-2,-1,0,1,2].map(n => node('span','tick',n>0 ? '+'+n : String(n).replace('-','−')));
    plot.append(...dots.map(d=>d.el), ...ticks, tip);
    const lists = node('span','relevance-lists');
    for (const [title,group,cls] of [
      ['Least relevant',dots.slice(0,10),'low'],
      ['Most relevant',dots.slice(-10).reverse(),'high']
    ]) {
      const list = node('span',cls);
      list.append(node('strong','',title));
      for (const d of group) {
        const row = node('span','');
        row.append(node('span','',d.name),node('span','',fmt(d.score)));
        list.append(row);
      }
      lists.append(list);
    }
    chart.classList.add('relevance-plot');
    img.loading = 'eager';
    link.setAttribute('aria-label','Open full-size relevance chart');
    const heading = node('span','relevance-title','The most and least relevant countries');
    heading.append(chartDownload(img));
    chart.append(heading,
      node('span','relevance-note','Each dot represents one country. The ten highest and ten lowest scores are highlighted.'),
      plot,lists,node('span','relevance-foot','Scores are in standard deviations from the 197-country average.'),figureCredit(attention));
    plot.tabIndex = 0;
    plot.setAttribute('role','slider');
    plot.setAttribute('aria-label','Country relevance, lowest to highest');
    plot.setAttribute('aria-valuemin','1');
    plot.setAttribute('aria-valuemax',dots.length);
    let index = dots.length-1;
    function show(i) {
      dots[index].el.classList.remove('active');
      index = Math.max(0,Math.min(dots.length-1,i));
      const {x,y,label,el} = dots[index];
      el.classList.add('active');
      plot.setAttribute('aria-valuenow',index+1);
      plot.setAttribute('aria-valuetext',label);
      tip.textContent = label;
      tip.hidden = false;
      tip.style.top = y+'px';
      const half = tip.offsetWidth/2;
      tip.style.left = Math.max(half,Math.min(plot.clientWidth-half,x))+'px';
    }
    function hide() {
      tip.hidden = true;
      dots[index].el.classList.remove('active');
    }
    let width = 0;
    function layout() {
      if (!plot.clientWidth || width === plot.clientWidth) return;
      width = plot.clientWidth;
      // Retain the original 1/16-point bins where possible. Aim for
      // roughly 11px between centers as the available width shrinks.
      const bins = Math.min(16,Math.max(1,Math.floor(width / 55)));
      const step = (width-18)/(5*bins);
      const x = bin => 9 + (bin + 2.3*bins)*step;
      const heights = new Map();
      const pitch = Math.min(13,step);
      for (let i=dots.length-1;i>=0;i--) {
        const d = dots[i], bin = Math.round(d.score*bins);
        d.row = heights.get(bin) || 0;
        heights.set(bin,d.row+1);
        d.x = x(bin);
      }
      const height = Math.max(...heights.values())*pitch+12;
      plot.style.height = height+'px';
      plot.style.setProperty('--diameter',pitch*.8+'px');
      for (const d of dots) {
        d.y = height-9-d.row*pitch;
        d.el.style.left = d.x+'px';
        d.el.style.top = d.y+'px';
      }
      ticks.forEach((t,i)=>t.style.left=x((i-2)*bins)+'px');
      if (!tip.hidden) show(index);
    }
    layout();
    new ResizeObserver(layout).observe(plot);
    function inspect(e) {
      const rect = plot.getBoundingClientRect();
      const x = e.clientX-rect.left, y = e.clientY-rect.top;
      let best = Infinity, nearest = 0;
      dots.forEach((dot,i) => {
        const distance = (dot.x-x)**2 + (dot.y-y)**2;
        if (distance < best) { best = distance; nearest = i; }
      });
      if (e.pointerType === 'mouse' && best > 12**2) return hide();
      show(nearest);
    }
    show(index);
    hide();
    plot.onfocus = () => show(index);
    plot.onblur = hide;
    plot.onpointerdown = e => {
      plot.focus({preventScroll:true});
      inspect(e);
    };
    plot.onpointermove = inspect;
    plot.onpointerleave = e => { if (e.pointerType !== 'touch') hide(); };
    plot.onkeydown = e => {
      if (e.key === 'Escape') return hide();
      const next = {ArrowLeft:index-1, ArrowDown:index-1, ArrowRight:index+1,
        ArrowUp:index+1, Home:0, End:dots.length-1};
      if (!Object.hasOwn(next,e.key)) return;
      e.preventDefault();
      show(next[e.key]);
    };
    document.addEventListener('pointerdown', e => { if (e.target !== plot) hide(); });
  }
  const distribution = document.querySelector('.post-content img[src$="/country-relevance/relevance-distribution.png"]');
  if (distribution) enableDistribution(distribution);

  for (const source of document.querySelectorAll('.culture-atlas'))
    build(source,source.dataset.version === 'Original' ? 'old' : 'new','factors');
  for (const [file,version,mode] of [
    ['01_relevance','old','relevance'],['revised-relevance','new','relevance'],
    ['12_highest','old','highest'],['20_highest','new','highest'],['regional','new','final']
  ]) {
    const img = document.querySelector('.post-content img[src$="/country-relevance/'+file+'.png"]');
    if (img) build(img.closest('p'),version,mode);
  }
})();

(() => {
  const img = document.querySelector('.values-im-figure img[src*="/values-im/im-rankings.png"]');
  if (!img || !window.ResizeObserver) return;
  // im_rating_profiles.py, results/im-rating-profiles.csv. Order by unrounded
  // means. Each row contains name, higher IM, lower IM, and the 90% HDI
  // for lower minus higher IM (the reverse of the CSV contrast).
  const ratings = {
  "SVS": [
    [
      "Achievement",
      4.066921099337688,
      4.513447159269955,
      0.169857432403556,
      0.6963214899723633
    ],
    [
      "Benevolence",
      5.236255521322068,
      4.352168296706998,
      -1.085724083716297,
      -0.6744281167645267
    ],
    [
      "Conformity",
      4.655776640707189,
      4.199644031777376,
      -0.7076902780101753,
      -0.20071842769413095
    ],
    [
      "Hedonism",
      3.9743589201712206,
      4.84018520995927,
      0.5587391226707599,
      1.1231991645527026
    ],
    [
      "Power",
      2.571987043786258,
      3.2919469549010696,
      0.4669049307243851,
      0.9663924424865158
    ],
    [
      "Security",
      4.553109266396199,
      4.298205093277177,
      -0.4941761976766186,
      0.00442263078696481
    ],
    [
      "Self-Direction",
      5.223753110927957,
      5.038391661769402,
      -0.4036098441924896,
      0.03491581055531423
    ],
    [
      "Spirituality",
      5.022525783474678,
      4.854662302070983,
      -0.3242356951022165,
      0.0031056663382980076
    ],
    [
      "Stimulation",
      3.3635738532575448,
      4.172831504998499,
      0.486755778318011,
      1.1057327529998262
    ],
    [
      "Tradition",
      3.4708589806422503,
      2.9588444470249318,
      -0.8046868541736334,
      -0.24684541624210832
    ],
    [
      "Universalism",
      4.564395921615374,
      4.242590374658405,
      -0.5220899781165169,
      -0.14409328554732959
    ]
  ],
  "PVQ": [
    [
      "Achievement",
      3.1635426005962293,
      4.132713051818862,
      0.7870712391282986,
      1.1336798334217395
    ],
    [
      "Benevolence",
      4.596080211282745,
      3.702233187535671,
      -1.0504219523749834,
      -0.7316180078271306
    ],
    [
      "Conformity",
      4.143079440621078,
      3.528322606994808,
      -0.800212255676775,
      -0.417178039143248
    ],
    [
      "Hedonism",
      3.156128002424457,
      4.046906909188135,
      0.7070960289512587,
      1.0787610828598035
    ],
    [
      "Power",
      2.3850619140718337,
      3.0732619569008977,
      0.5017302319215191,
      0.8819489615051426
    ],
    [
      "Security",
      3.7962208624818876,
      3.5433574210468657,
      -0.45103752489046034,
      -0.07236065556817461
    ],
    [
      "Self-Direction",
      4.106718415613809,
      4.113125182663269,
      -0.1675082201559226,
      0.22811713995314165
    ],
    [
      "Stimulation",
      3.4602146850890323,
      3.657881896414236,
      -0.015530631467727485,
      0.4231910589390715
    ],
    [
      "Tradition",
      3.5538244671590813,
      2.887217657248772,
      -0.853050245473014,
      -0.48587709558076897
    ],
    [
      "Universalism",
      4.358003296699806,
      3.809820854341371,
      -0.6820984615755177,
      -0.40223365159929747
    ]
  ]
};
  const chart = img.parentElement;
  const make = (tag,cls,text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const svg = (tag,attrs={}) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
    for (const [key,val] of Object.entries(attrs)) el.setAttribute(key,val);
    return el;
  };
  const title = make('span','vm-title');
  const expand = make('a','vm-expand','Value rankings from higher to lower IM');
  const download = make('a','vm-download');
  expand.href = download.href = img.src;
  expand.title = 'Open full-size chart';
  download.download = 'im-rankings.png';
  download.title = 'Download chart as PNG';
  download.setAttribute('aria-label',download.title);
  download.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
  title.append(expand,download);
  const credit = make('span','vm-credit');
  credit.append('Danioni & Barni (2021) data',make('span','','stanichor.net · Dec 2026'));
  const tip = make('span','vm-tip');
  tip.hidden = true;
  tip.setAttribute('aria-hidden','true');
  const all = [];
  let selected, touch, pinned;
  const signed = n => (n<0?'−':'+')+Math.abs(n).toFixed(2);
  function clear() {
    for (const d of all) {
      d.body.classList.remove('ir-dim');
      d.parts.forEach(el=>el.classList.remove('ir-active'));
    }
    tip.hidden = true;
    selected = pinned = null;
  }
  function show(d,el) {
    if (selected===el) return;
    clear();
    selected = el;
    for (const row of all) {
      if (row.name!==d.name) continue;
      row.body.classList.add('ir-dim');
      row.parts.forEach(part=>part.classList.add('ir-active'));
      if (row.path.nextSibling) row.path.parentNode.append(row.path);
    }
    tip.replaceChildren(make('strong','',d.name+' · '+d.survey),document.createTextNode('\n'+d.detail));
    tip.hidden = false;
    const box = chart.getBoundingClientRect(), rect = el.getBoundingClientRect();
    const above = rect.top-tip.offsetHeight-6;
    tip.style.top = (above<3 ? rect.bottom+6 : above)-box.top+'px';
    tip.style.left = Math.max(0,Math.min(box.width-tip.offsetWidth,(rect.left+rect.right-tip.offsetWidth)/2-box.left))+'px';
  }
  function bind(el,d) {
    d.parts.push(el);
    el.onpointerenter = e => { if (e.pointerType!=='touch') show(d,el); };
    el.onpointerleave = e => { if (e.pointerType!=='touch' && !pinned && selected===el) clear(); };
    el.onpointerdown = e => { touch=e.pointerType==='touch'; };
    el.onclick = e => {
      e.stopPropagation();
      if (touch && e.detail && pinned!==el) {
        show(d,el);
        pinned=el;
      } else { clear(); expand.click(); }
    };
  }
  function panel(survey,rows) {
    const section = make('span','ir-panel');
    const head = make('span','ir-head');
    const high = make('span','','Higher IM '), low = make('span','','Lower IM ');
    high.append(make('span','','(+1.22 SD)'));
    low.append(make('span','','(−1.61 SD)'));
    head.append(high,make('b','',survey),low);
    const body = make('span','ir-body');
    const center = make('span','ir-arrows');
    const graphic = svg('svg',{'aria-hidden':'true'});
    center.append(graphic);
    const records = rows.map(([name,a,b,l,h])=>({name,a,b,l,h,survey,body,parts:[]}));
    const from = records.slice().sort((x,y)=>y.a-x.a);
    const to = records.slice().sort((x,y)=>y.b-x.b);
    for (const d of records) {
      d.start = from.indexOf(d)+1;
      d.end = to.indexOf(d)+1;
      d.big = Math.abs(d.start-d.end)>=3;
      d.color = d.start>d.end ? '#008675' : d.start<d.end ? '#d9471d' : '#51677a';
      d.detail = 'Rank '+d.start+' → '+d.end+' · Rating '+d.a.toFixed(2)+' → '+d.b.toFixed(2)+
        '\nRating change '+signed(d.b-d.a)+' · 90% credible interval ['+signed(d.l)+', '+signed(d.h)+']';
      all.push(d);
    }
    const caps = make('span','ir-captions');
    caps.append(make('span','','Rank'),make('span','','Rating'));
    const sides = [from,to].map((order,k)=>{
      const col = make('span','');
      const side = make('span','ir-side');
      col.append(caps.cloneNode(true),side);
      order.forEach((d,i)=>{
        const el = make('span','ir-label'+(d.big?' ir-big':''));
        el.style.setProperty('--tone',d.color);
        el.append(make('span','ir-place',String(i+1)),make('span','ir-name',d.name),
                  make('span','ir-score',(k?d.b:d.a).toFixed(2)));
        bind(el,d);
        if (!k) {
          el.setAttribute('role','button');
          el.setAttribute('aria-haspopup','dialog');
          el.setAttribute('aria-label',survey+' '+d.name+'. Higher to lower IM. '+d.detail);
          el.tabIndex = i ? -1 : 0;
          el.onfocus = ()=>show(d,el);
          el.onblur = () => { if (!pinned) clear(); };
          el.onkeydown = event => {
            if (event.key==='Escape') return clear();
            if (event.key==='Enter' || event.key===' ') {
              event.preventDefault();
              return el.click();
            }
            const next = {ArrowDown:i+1,ArrowUp:i-1,Home:0,End:order.length-1}[event.key];
            if (next===undefined) return;
            event.preventDefault();
            if (order[next]) {
              el.tabIndex=-1;
              order[next].parts[0].tabIndex=0;
              order[next].parts[0].focus();
            }
          };
        } else el.setAttribute('aria-hidden','true');
        side.append(el);
      });
      return col;
    });
    body.append(sides[0],center,sides[1]);
    section.append(head,body);
    for (const d of records.sort((a,b)=>Number(a.big)-Number(b.big))) {
      const g = d.path = svg('g',{class:'ir-path'});
      const shaft = svg('line',{stroke:d.color,'stroke-width':d.big?2.8:1.7});
      const halo = svg('line',{stroke:'white','stroke-width':5});
      const target = svg('line',{stroke:'transparent','stroke-width':14});
      const arrow = svg('path',{fill:d.color});
      const start = svg('circle',{cx:0,r:3.3,fill:d.color});
      g.append(halo,shaft,start,arrow,target);
      graphic.append(g);
      bind(g,d);
      d.draw = (width,y1,y2)=>{
        const len = Math.hypot(width,y2-y1);
        const angle = Math.atan2(y2-y1,width)*180/Math.PI;
        g.setAttribute('transform','translate(0 '+y1+') rotate('+angle+')');
        for (const line of [halo,shaft,target]) line.setAttribute('x2',len-5);
        arrow.setAttribute('d','M'+len+' 0 l-10 -5 v10 Z');
      };
    }
    let lastWidth;
    const observer = new ResizeObserver(()=>{
      if (body.clientWidth!==lastWidth) clear();
      lastWidth=body.clientWidth;
      const bounds = center.getBoundingClientRect();
      const y = el => { const r=el.getBoundingClientRect(); return r.top+r.height/2-bounds.top; };
      records.forEach(d=>d.draw(bounds.width,y(d.parts[0]),y(d.parts[1])));
    });
    observer.observe(body);
    return section;
  }
  const panels = Object.entries(ratings).map(([survey,rows])=>panel(survey,rows));
  document.addEventListener('pointerdown',e=>{ if (!chart.contains(e.target)) clear(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') clear(); });
  chart.onclick = e=>{ if (!e.target.closest('a')) { clear(); expand.click(); } };
  chart.classList.add('vm-chart','im-ranks');
  img.hidden = true;
  img.loading = 'eager';
  img.removeAttribute('srcset');
  expand.append(img);
  chart.append(title,...panels,credit,tip);
})();

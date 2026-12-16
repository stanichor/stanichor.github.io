(() => {
  const image = document.querySelector('.values-im-figure img[src*="/values-im/im-swarm-by-value.png"]');
  if (!image || !window.ResizeObserver) return;
  // Generated with export_im_swarm.py from the 11 ordered-probit IM-CFAs.
  const items = [
    {"group": "Achievement", "instrument": "PVQ", "text": "Being very successful is important to him/her. He/She likes to impress other people.", "x": -0.3872806323985741, "loading": "−.39", "interval": "[−.48, −.31]"},
    {"group": "Hedonism", "instrument": "PVQ", "text": "He/She really wants to enjoy life. Having a good time is very important to him/her.", "x": -0.33576444018737517, "loading": "−.34", "interval": "[−.42, −.25]"},
    {"group": "Power", "instrument": "SVS", "text": "SOCIAL POWER (control over others, dominance)", "x": -0.32582855541271466, "loading": "−.33", "interval": "[−.41, −.24]"},
    {"group": "Hedonism", "instrument": "SVS", "text": "ENJOYING LIFE (enjoying food, sex, leisure, etc)", "x": -0.27549369908470667, "loading": "−.28", "interval": "[−.37, −.19]"},
    {"group": "Achievement", "instrument": "PVQ", "text": "It's very important to him/her to show his/her abilities. He/She wants people to admire what he/she does.", "x": -0.26553715477958373, "loading": "−.27", "interval": "[−.36, −.16]"},
    {"group": "Hedonism", "instrument": "PVQ", "text": "Enjoying life's pleasures is important to him/her. He/She likes to 'spoil' himself/herself.", "x": -0.25758228927890225, "loading": "−.26", "interval": "[−.35, −.17]"},
    {"group": "Power", "instrument": "PVQ", "text": "It is important to him/her to be rich. He/She wants to have a lot of money and expensive things.", "x": -0.24840320806502197, "loading": "−.25", "interval": "[−.35, −.13]"},
    {"group": "Power", "instrument": "PVQ", "text": "It is important to him/her to be in charge and tell others what to do. He/She wants people to do what he/she says.", "x": -0.2352920273771671, "loading": "−.24", "interval": "[−.33, −.14]"},
    {"group": "Power", "instrument": "SVS", "text": "AUTHORITY (the right to lead or command)", "x": -0.21024218927881413, "loading": "−.21", "interval": "[−.30, −.12]"},
    {"group": "Achievement", "instrument": "PVQ", "text": "He/She thinks it is important to be ambitious. He/She wants to show how capable he/she is.", "x": -0.20029257265645412, "loading": "−.20", "interval": "[−.29, −.11]"},
    {"group": "Achievement", "instrument": "SVS", "text": "INFLUENTIAL (having an impact on people and events)", "x": -0.19994536879733482, "loading": "−.20", "interval": "[−.31, −.09]"},
    {"group": "Power", "instrument": "SVS", "text": "WEALTH (material possessions, money)", "x": -0.19951756586591973, "loading": "−.20", "interval": "[−.29, −.11]"},
    {"group": "Stimulation", "instrument": "SVS", "text": "DARING (seeking adventure, risk)", "x": -0.19793894268397788, "loading": "−.20", "interval": "[−.29, −.11]"},
    {"group": "Hedonism", "instrument": "SVS", "text": "PLEASURE (gratification of desires)", "x": -0.18556611557467817, "loading": "−.19", "interval": "[−.28, −.09]"},
    {"group": "Stimulation", "instrument": "SVS", "text": "AN EXCITING LIFE (stimulating experiences)", "x": -0.18101796198709025, "loading": "−.18", "interval": "[−.28, −.08]"},
    {"group": "Hedonism", "instrument": "PVQ", "text": "He/She seeks every chance he/she can to have fun. It is important to him/her to do things that give him/her pleasure.", "x": -0.17577873718922143, "loading": "−.18", "interval": "[−.27, −.08]"},
    {"group": "Power", "instrument": "PVQ", "text": "He/She always wants to be the one who makes the decisions. He/She likes to be the leader.", "x": -0.17545985067211042, "loading": "−.18", "interval": "[−.27, −.07]"},
    {"group": "Achievement", "instrument": "PVQ", "text": "Getting ahead in life is important to him/her. He/She strives to do better than others.", "x": -0.17046202932558743, "loading": "−.17", "interval": "[−.27, −.08]"},
    {"group": "Power", "instrument": "SVS", "text": "PRESERVING MY PUBLIC IMAGE (protecting my “face”)", "x": -0.16914682401768538, "loading": "−.17", "interval": "[−.28, −.06]"},
    {"group": "Stimulation", "instrument": "PVQ", "text": "He/She likes to take risks. He/She is always looking for adventures.", "x": -0.1375810004420217, "loading": "−.14", "interval": "[−.23, −.04]"},
    {"group": "Achievement", "instrument": "SVS", "text": "SUCCESSFUL (achieving goals)", "x": -0.10722657516671211, "loading": "−.11", "interval": "[−.20, −.01]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "SENSE OF BELONGING (feeling that others care about me)", "x": -0.07671501995816224, "loading": "−.08", "interval": "[−.19, .03]"},
    {"group": "Stimulation", "instrument": "SVS", "text": "A VARIED LIFE (filled with challenge, novelty and change)", "x": -0.07395782055922749, "loading": "−.07", "interval": "[−.18, .02]"},
    {"group": "Achievement", "instrument": "SVS", "text": "AMBITIOUS (hard working, aspiring)", "x": -0.05832514838545226, "loading": "−.06", "interval": "[−.15, .04]"},
    {"group": "Conformity", "instrument": "SVS", "text": "SELF DISCIPLINE (self restraint, resistance to temptation)", "x": -0.05715394265705801, "loading": "−.06", "interval": "[−.18, .06]"},
    {"group": "Hedonism", "instrument": "SVS", "text": "SELF-INDULGENT (doing pleasant things)", "x": -0.051572226579066585, "loading": "−.05", "interval": "[−.16, .06]"},
    {"group": "Stimulation", "instrument": "PVQ", "text": "He/She thinks it is important to do lots of different things in life. He/She always looks for new things to try.", "x": -0.05094789379732579, "loading": "−.05", "interval": "[−.15, .05]"},
    {"group": "Universalism", "instrument": "PVQ", "text": "It is important to him/her to adapt to nature and to fit into it. He/She believes that people should not change nature.", "x": -0.04241390771048917, "loading": "−.04", "interval": "[−.14, .05]"},
    {"group": "Universalism", "instrument": "SVS", "text": "A WORLD OF BEAUTY (beauty of nature and the arts)", "x": -0.04060339117670971, "loading": "−.04", "interval": "[−.14, .06]"},
    {"group": "Self-Direction", "instrument": "PVQ", "text": "He/She thinks it's important to be interested in things. He/She likes to be curious and to try to understand all sorts of things.", "x": -0.03788766712173691, "loading": "−.04", "interval": "[−.15, .08]"},
    {"group": "Self-Direction", "instrument": "PVQ", "text": "It is important to him/her to make his/her own decisions about what he/she does. He/She likes to be free to plan and to choose his/her activities for himself/herself.", "x": -0.028809326474140175, "loading": "−.03", "interval": "[−.15, .09]"},
    {"group": "Tradition", "instrument": "SVS", "text": "MODERATE (avoiding extremes of feeling & action)", "x": -0.022567803738668974, "loading": "−.02", "interval": "[−.14, .10]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "SELF RESPECT (belief in one's own worth)", "x": -0.02151452965297317, "loading": "−.02", "interval": "[−.13, .08]"},
    {"group": "Self-Direction", "instrument": "PVQ", "text": "Thinking up new ideas and being creative is important to him/her. He/She likes to do things in his/her own original way.", "x": -0.010042385885683394, "loading": "−.01", "interval": "[−.11, .12]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "INNER HARMONY (at peace with myself)", "x": -0.007823592916666311, "loading": "−.01", "interval": "[−.12, .11]"},
    {"group": "Universalism", "instrument": "SVS", "text": "UNITY WITH NATURE (fitting into nature)", "x": -0.00691032461976328, "loading": "−.01", "interval": "[−.10, .10]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "TRUE FRIENDSHIP (close, supportive friends)", "x": -0.005635668142695453, "loading": "−.01", "interval": "[−.11, .10]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "SOCIAL RECOGNITION (respect, approval by others)", "x": -0.005184106972539308, "loading": "−.01", "interval": "[−.11, .10]"},
    {"group": "Self-Direction", "instrument": "SVS", "text": "CHOOSING OWN GOALS (selecting own purposes)", "x": -0.002095473031093282, "loading": ".00", "interval": "[−.12, .12]"},
    {"group": "Universalism", "instrument": "SVS", "text": "BROADMINDED (tolerant of different ideas and beliefs)", "x": 0.002972562659176281, "loading": ".00", "interval": "[−.10, .11]"},
    {"group": "Universalism", "instrument": "SVS", "text": "PROTECTING THE ENVIRONMENT (preserving nature)", "x": 0.003952413197683871, "loading": ".00", "interval": "[−.07, .09]"},
    {"group": "Security", "instrument": "SVS", "text": "RECIPROCATION OF FAVOURS (avoidance of indebtedness)", "x": 0.007405105214288294, "loading": ".01", "interval": "[−.11, .13]"},
    {"group": "Stimulation", "instrument": "PVQ", "text": "He/She likes surprises. It is important to him/her to have an exciting life.", "x": 0.020364961153775576, "loading": ".02", "interval": "[−.08, .13]"},
    {"group": "Self-Direction", "instrument": "SVS", "text": "FREEDOM (freedom of action and thought)", "x": 0.02527180387550142, "loading": ".03", "interval": "[−.09, .14]"},
    {"group": "Security", "instrument": "PVQ", "text": "It is important to him/her to live in secure surroundings. He/She avoids anything that might endanger his/her safety.", "x": 0.03244915315230586, "loading": ".03", "interval": "[−.09, .16]"},
    {"group": "Self-Direction", "instrument": "SVS", "text": "CREATIVITY (uniqueness, imagination)", "x": 0.03251476913269717, "loading": ".03", "interval": "[−.07, .15]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "MATURE LOVE (deep emotional & spiritual intimacy)", "x": 0.04321687313243039, "loading": ".04", "interval": "[−.06, .17]"},
    {"group": "Security", "instrument": "SVS", "text": "SOCIAL ORDER (stability of society)", "x": 0.050115435862723545, "loading": ".05", "interval": "[−.07, .16]"},
    {"group": "Achievement", "instrument": "SVS", "text": "CAPABLE (competent, effective, efficient)", "x": 0.05248729934293452, "loading": ".05", "interval": "[−.06, .16]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "INTELLIGENT (logical, thinking)", "x": 0.05385787216786808, "loading": ".05", "interval": "[−.07, .15]"},
    {"group": "Security", "instrument": "SVS", "text": "FAMILY SECURITY (safety for loved ones)", "x": 0.056876944404648126, "loading": ".06", "interval": "[−.07, .17]"},
    {"group": "Security", "instrument": "PVQ", "text": "It is very important to him/her that his/her country be safe from threats from within and without. He/She is concerned that social order be protected.", "x": 0.057044068123210424, "loading": ".06", "interval": "[−.05, .15]"},
    {"group": "Conformity", "instrument": "PVQ", "text": "It is important to him/her always to behave properly. He/She wants to avoid doing anything people would say is wrong.", "x": 0.06335880903774521, "loading": ".06", "interval": "[−.05, .17]"},
    {"group": "Conformity", "instrument": "SVS", "text": "OBEDIENT (dutiful, meeting obligations)", "x": 0.06640225809112162, "loading": ".07", "interval": "[−.04, .16]"},
    {"group": "Security", "instrument": "SVS", "text": "CLEAN (neat, tidy)", "x": 0.06846119161165833, "loading": ".07", "interval": "[−.04, .17]"},
    {"group": "Security", "instrument": "SVS", "text": "NATIONAL SECURITY (protection of my nation from enemies)", "x": 0.0698719034942811, "loading": ".07", "interval": "[−.03, .17]"},
    {"group": "Universalism", "instrument": "SVS", "text": "SOCIAL JUSTICE (correcting injustice, care for the weak)", "x": 0.07147854630259917, "loading": ".07", "interval": "[−.03, .19]"},
    {"group": "Security", "instrument": "PVQ", "text": "It is important to him/her that things be organized and clean. He/She doesn't want things to be a mess.", "x": 0.07154148456664267, "loading": ".07", "interval": "[−.05, .18]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "HEALTHY (not being sick physically or mentally)", "x": 0.07250689034412228, "loading": ".07", "interval": "[−.03, .19]"},
    {"group": "Self-Direction", "instrument": "SVS", "text": "INDEPENDENT (self reliant, self sufficient)", "x": 0.0743229701132421, "loading": ".07", "interval": "[−.03, .17]"},
    {"group": "Self-Direction", "instrument": "PVQ", "text": "It is important to him/her to be independent. He/She likes to rely on himself/herself.", "x": 0.07517913291442217, "loading": ".08", "interval": "[−.03, .18]"},
    {"group": "Tradition", "instrument": "SVS", "text": "ACCEPTING MY PORTION IN LIFE (submitting to life's circumstances)", "x": 0.07533026109363315, "loading": ".08", "interval": "[−.04, .20]"},
    {"group": "Self-Direction", "instrument": "SVS", "text": "CURIOUS (interested in everything, exploring)", "x": 0.07802027233484832, "loading": ".08", "interval": "[−.02, .19]"},
    {"group": "Security", "instrument": "PVQ", "text": "He/She tries hard to avoid getting sick. Staying healthy is very important to him/her.", "x": 0.08122185262975838, "loading": ".08", "interval": "[−.04, .21]"},
    {"group": "Universalism", "instrument": "PVQ", "text": "He/She strongly believes that people should care for nature. Looking after the environment is important to him/her.", "x": 0.0833625984300526, "loading": ".08", "interval": "[.01, .17]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "A SPIRITUAL LIFE (emphasis on spiritual not material matters)", "x": 0.08759919467116828, "loading": ".09", "interval": "[−.02, .20]"},
    {"group": "Benevolence", "instrument": "SVS", "text": "LOYAL (faithful to my friends, group)", "x": 0.09290461617699554, "loading": ".09", "interval": "[−.01, .19]"},
    {"group": "Tradition", "instrument": "SVS", "text": "RESPECT FOR TRADITION (preservation of time honoured customs)", "x": 0.09505077664446651, "loading": ".10", "interval": "[.00, .20]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "MEANING IN LIFE (a purpose in life)", "x": 0.10064966673225521, "loading": ".10", "interval": "[−.02, .20]"},
    {"group": "Security", "instrument": "PVQ", "text": "Having a stable government is important to him/her. He/She is concerned that the social order be protected.", "x": 0.10173478986162313, "loading": ".10", "interval": "[.00, .21]"},
    {"group": "Benevolence", "instrument": "SVS", "text": "RESPONSIBLE (dependable, reliable)", "x": 0.10907397478736813, "loading": ".11", "interval": "[.01, .21]"},
    {"group": "Tradition", "instrument": "SVS", "text": "DEVOUT (holding to religious faith & belief)", "x": 0.11551165316286195, "loading": ".12", "interval": "[.04, .20]"},
    {"group": "Universalism", "instrument": "SVS", "text": "WISDOM (a mature understanding of life)", "x": 0.11576450335968297, "loading": ".12", "interval": "[.01, .22]"},
    {"group": "Tradition", "instrument": "PVQ", "text": "He/She believes it is best to do things in traditional ways. It is important to him/her to follow the customs he/she has learned.", "x": 0.12499060115029556, "loading": ".12", "interval": "[.03, .23]"},
    {"group": "Spirituality", "instrument": "SVS", "text": "PRIVACY (the right to have a private sphere)", "x": 0.12657233220579464, "loading": ".13", "interval": "[.02, .23]"},
    {"group": "Conformity", "instrument": "PVQ", "text": "He/She believes that people should do what they're told. He/She thinks people should follow rules at all times, even when no-one is watching.", "x": 0.1332214727751679, "loading": ".13", "interval": "[.02, .24]"},
    {"group": "Universalism", "instrument": "PVQ", "text": "It is important to him/her to listen to people who are different from him/her. Even when he/she disagrees with them, he/she still wants to understand them.", "x": 0.15659888209846282, "loading": ".16", "interval": "[.04, .28]"},
    {"group": "Universalism", "instrument": "SVS", "text": "EQUALITY (equal opportunity for all)", "x": 0.157237704782555, "loading": ".16", "interval": "[.06, .26]"},
    {"group": "Conformity", "instrument": "SVS", "text": "HONOURING OF PARENTS AND ELDERS (showing respect)", "x": 0.17289782991971975, "loading": ".17", "interval": "[.07, .27]"},
    {"group": "Universalism", "instrument": "PVQ", "text": "He/She believes all the worlds' people should live in harmony. Promoting peace among all groups in the world is important to him/her.", "x": 0.17383961784321156, "loading": ".17", "interval": "[.07, .26]"},
    {"group": "Universalism", "instrument": "SVS", "text": "A WORLD AT PEACE (free of war and conflict)", "x": 0.19639696981183652, "loading": ".20", "interval": "[.09, .31]"},
    {"group": "Benevolence", "instrument": "PVQ", "text": "Forgiving people who might have wronged him/her is important to him/her. He/She tries to see what is good in them and not to hold a grudge.", "x": 0.1971423642631393, "loading": ".20", "interval": "[.08, .30]"},
    {"group": "Tradition", "instrument": "PVQ", "text": "He/She thinks it's important not to ask for more than what you have. He/She believes that people should be satisfied with what they have.", "x": 0.19919926474839522, "loading": ".20", "interval": "[.07, .32]"},
    {"group": "Tradition", "instrument": "SVS", "text": "HUMBLE (modest, self effacing)", "x": 0.20081093331262678, "loading": ".20", "interval": "[.09, .31]"},
    {"group": "Benevolence", "instrument": "SVS", "text": "FORGIVING (willing to pardon others)", "x": 0.204626866020085, "loading": ".20", "interval": "[.11, .31]"},
    {"group": "Conformity", "instrument": "PVQ", "text": "It is important to him/her to be polite to other people all the time. He/She tries never to disturb or irritate others.", "x": 0.21307251332716085, "loading": ".21", "interval": "[.10, .32]"},
    {"group": "Tradition", "instrument": "PVQ", "text": "Religious belief is important to him/her. He/She tries hard to do what his/her religion requires.", "x": 0.2133527487485187, "loading": ".21", "interval": "[.13, .31]"},
    {"group": "Tradition", "instrument": "PVQ", "text": "It is important to him/her to be humble and modest. He/She tries not to draw attention to himself/herself.", "x": 0.22009325505945304, "loading": ".22", "interval": "[.11, .33]"},
    {"group": "Conformity", "instrument": "SVS", "text": "POLITENESS (courtesy, good manners)", "x": 0.24143106243173543, "loading": ".24", "interval": "[.14, .33]"},
    {"group": "Benevolence", "instrument": "SVS", "text": "HELPFUL (working for the welfare of others)", "x": 0.2470797720770949, "loading": ".25", "interval": "[.15, .34]"},
    {"group": "Benevolence", "instrument": "PVQ", "text": "It is important to him/her to be loyal to his/her friends. He/She wants to devote himself/herself to people close to him/her.", "x": 0.2577719943684496, "loading": ".26", "interval": "[.15, .36]"},
    {"group": "Universalism", "instrument": "PVQ", "text": "He/She thinks it is important that every person in the world be treated equally. He/She wants justice for everybody, even for people he/she doesn't know.", "x": 0.2654602961365259, "loading": ".27", "interval": "[.18, .37]"},
    {"group": "Benevolence", "instrument": "SVS", "text": "HONEST (genuine, sincere)", "x": 0.27715658886960937, "loading": ".28", "interval": "[.19, .37]"},
    {"group": "Power", "instrument": "SVS", "text": "OBSERVING SOCIAL NORMS (to maintain face)", "x": 0.2820555243212632, "loading": ".28", "interval": "[.18, .40]"},
    {"group": "Conformity", "instrument": "PVQ", "text": "It is important to him/her to be obedient. He/She believes he/she should always show respect to his/her parents and to older people.", "x": 0.2838220404430567, "loading": ".28", "interval": "[.20, .38]"},
    {"group": "Benevolence", "instrument": "PVQ", "text": "It is important to him/her to respond to the needs of others. He/She tries to support those he/she knows.", "x": 0.3184209678231107, "loading": ".32", "interval": "[.24, .40]"},
    {"group": "Universalism", "instrument": "PVQ", "text": "He/She wants everyone to be treated justly, even people he/she doesn't know. It is important to him/her to protect the weak in society.", "x": 0.33332801611167373, "loading": ".33", "interval": "[.24, .44]"},
    {"group": "Benevolence", "instrument": "PVQ", "text": "It's very important to him/her to help the people around him/her. He/She wants to care for other people.", "x": 0.34797265419312334, "loading": ".35", "interval": "[.27, .44]"}
  ];
  const chart = image.parentElement;
  const original = image.src;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const title = make('span','vm-title');
  const expand = make('a','vm-expand');
  const heading = make('span','');
  const download = make('a','vm-download');
  download.title = 'Download chart as PNG';
  download.setAttribute('aria-label',download.title);
  download.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>';
  expand.title = 'Open full-size chart';
  title.append(expand,download);
  const plot = make('span','swarm-plot');
  plot.setAttribute('role','group');
  plot.setAttribute('aria-label',image.alt);
  const tip = make('span','vm-tip');
  tip.hidden = true;
  tip.setAttribute('aria-hidden','true');
  const credit = make('span','vm-credit');
  credit.append('Danioni & Barni (2021) data',make('span','','stanichor.net · Dec 2026'));

  // export_im_swarm.group_means(): equal-weight means within each posterior draw.
  const means = [
    {"group": "Benevolence", "x": 0.22801664428655288, "loading": "+.23", "interval": "[.20, .26]"},
    {"group": "Conformity", "x": 0.1396315054210812, "loading": "+.14", "interval": "[.10, .18]"},
    {"group": "Tradition", "x": 0.13575241002017577, "loading": "+.14", "interval": "[.10, .17]"},
    {"group": "Universalism", "x": 0.1050331776590356, "loading": "+.11", "interval": "[.08, .13]"},
    {"group": "Security", "x": 0.059672192892113986, "loading": "+.06", "interval": "[.02, .09]"},
    {"group": "Spirituality", "x": 0.033411810146418405, "loading": "+.03", "interval": "[.00, .07]"},
    {"group": "Self-Direction", "x": 0.022941566206450822, "loading": "+.02", "interval": "[−.01, .06]"},
    {"group": "Stimulation", "x": -0.10351310971931127, "loading": "−.10", "interval": "[−.15, −.06]"},
    {"group": "Power", "x": -0.16022933704602127, "loading": "−.16", "interval": "[−.20, −.12]"},
    {"group": "Achievement", "x": -0.16707277277084548, "loading": "−.17", "interval": "[−.20, −.13]"},
    {"group": "Hedonism", "x": -0.21362625131565838, "loading": "−.21", "interval": "[−.25, −.17]"},
  ].sort((a,b)=>b.x-a.x);
  const groups = means.map(m=>items.filter(d=>d.group===m.group));
  let active, current, order, width;
  function hide() {
    if (active) {
      active.dot.classList.remove('active');
      active.number?.classList.remove('active');
    }
    active = null;
    tip.hidden = true;
  }
  function inspect(d) {
    hide();
    active = d;
    d.dot.classList.add('active');
    if (d.number) {
      d.number.classList.add('active');
      tip.replaceChildren(make('strong','',d.group),make('span','',d.stats));
    } else {
      tip.replaceChildren(make('strong','',d.group+' · '+d.instrument),make('span','',d.text),
                        make('span','',d.stats.replace('interval [','interval [').replace(', ', ', ')));
    }
    tip.hidden = false;
    const box = chart.getBoundingClientRect(), r = d.dot.getBoundingClientRect();
    const above = r.top-tip.offsetHeight-9;
    tip.style.top = (above<4 ? r.bottom+9 : above)-box.top+'px';
    tip.style.left = Math.max(0,Math.min(box.width-tip.offsetWidth,r.left+r.width/2-box.left-tip.offsetWidth/2))+'px';
  }
  function select(d) {
    if (current) current.dot.tabIndex = -1;
    current = d;
    d.dot.tabIndex = 0;
  }
  for (const d of [...items,...means]) {
    const mean = !d.instrument;
    const dot = d.dot = make('span',mean?'swarm-mean':'swarm-dot');
    const color = d.x<0 ? '#df491f' : '#008675';
    if (mean) {
      d.number = make('span','swarm-average',d.loading);
      d.number.style.color = color;
      d.number.setAttribute('aria-hidden','true');
      dot.mean = d.number.mean = d;
    } else {
      dot.style.backgroundColor = color;
    }
    d.stats = (mean?'Mean IM cross-loading ':'IM cross-loading ')+d.loading+' · 90% credible interval '+d.interval;
    dot.tabIndex = -1;
    dot.setAttribute('role','button');
    dot.setAttribute('aria-label',[d.group,d.instrument,d.text,d.stats].filter(Boolean).join('. '));
    dot.onfocus = () => { select(d); inspect(d); };
    dot.onblur = hide;
    dot.onkeydown = e => {
      if (e.key==='Escape') return hide();
      if (e.key==='Enter' || e.key===' ') {
        e.preventDefault();
        return inspect(d);
      }
      const i = order.indexOf(d);
      const index = {ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:mean?order.indexOf(means[means.indexOf(d)-1]):i-1,
                     ArrowDown:mean?order.indexOf(means[means.indexOf(d)+1]):i+1,Home:0,End:order.length-1}[e.key];
      if (index===undefined) return;
      e.preventDefault();
      order[index]?.dot.focus();
    };
  }
  // Keep each x coordinate exact. Choose the nearest free vertical position.
  function pack(row, pitch) {
    row.forEach((d,i)=>{
      const near = row.slice(0,i).filter(a=>Math.abs(d.cx-a.cx)<pitch);
      const candidates = [0];
      for (const a of near) {
        const dy = Math.sqrt(pitch*pitch-(d.cx-a.cx)**2);
        candidates.push(a.y+dy,a.y-dy);
      }
      d.y = candidates.sort((a,b)=>Math.abs(a)-Math.abs(b)).find(y=>
        near.every(a=>Math.hypot(d.cx-a.cx,y-a.y)>=pitch-.001));
    });
    return Math.max(...row.map(d=>Math.abs(d.y)));
  }
  function layout() {
    hide();
    width = plot.clientWidth;
    if (!width) return;
    plot.replaceChildren();
    const narrow = width<580;
    const left = narrow ? 92 : 131;
    const meanWidth = narrow ? 40 : 60;
    const step = (width-left-meanWidth-16)/.8;
    const x = v => left+(v+.4)*step;
    const size = Math.min(11,Math.max(8,width/76));
    for (const d of items) d.cx = x(d.x);
    const rows = groups;
    order = rows.flatMap((row,i)=>[means[i],...row]);
    select(order[0]);
    const spread = Math.max(...rows.map(row=>pack(row,size+1.5)));
    const height = Math.max(42,2*spread+size+6);
    const top = 23;
    const bottom = top+rows.length*height;
    plot.style.height = bottom+33+'px';
    function place(cls,cx,cy,text) {
      const el = make('span',cls,text);
      el.style.left = cx+'px';
      el.style.top = cy+'px';
      plot.append(el);
      return el;
    }
    for (let i=-4;i<=4;i+=narrow?2:1) {
      const line = place('swarm-line',x(i/10),top);
      line.style.height = bottom-top+'px';
      if (!i) line.style.background = '#51677a';
      place('swarm-tick',x(i/10),bottom+7,i ? (i<0?'−':'')+'.'+Math.abs(i)+'0' : '0');
    }
    place('swarm-average-title',width-meanWidth,0,'Mean').style.width=meanWidth+'px';
    rows.forEach((row,i)=>{
      const y = top+(i+.5)*height;
      place('swarm-row',left,y).style.width = step*.8+'px';
      place('swarm-name',0,y,row[0].group).style.width = left-8+'px';
      const m=means[i];
      Object.assign(m.dot.style,{left:x(m.x)+'px',top:y+'px',height:Math.min(38,height*.72)+'px'});
      Object.assign(m.number.style,{left:width-meanWidth+'px',top:y+'px',width:meanWidth+'px'});
      plot.append(m.dot,m.number);
      for (const d of row) {
        d.cy = y+d.y;
        Object.assign(d.dot.style,{left:d.cx+'px',top:d.cy+'px',width:size+'px',height:size+'px'});
        plot.append(d.dot);
      }
    });
  }
  function hit(e) {
    if (e.target.mean) return e.target.mean;
    const box = plot.getBoundingClientRect();
    let best = e.pointerType==='touch' ? 23 : 12, nearest;
    for (const d of items) {
      const distance = Math.hypot(e.clientX-box.left-d.cx,e.clientY-box.top-d.cy);
      if (distance<best) { best=distance; nearest=d; }
    }
    return nearest;
  }
  plot.onpointermove = e => {
    if (e.pointerType==='touch') return;
    const d = hit(e);
    if (d!==active) d ? inspect(d) : hide();
  };
  plot.onpointerleave = e => { if (e.pointerType!=='touch') hide(); };
  plot.onclick = e => {
    const d = hit(e);
    if (!d) { hide(); expand.click(); return; }
    select(d);
    inspect(d);
  };
  document.addEventListener('pointerdown',e=>{ if (!plot.contains(e.target)) hide(); });
  document.addEventListener('keydown',e=>{ if (e.key==='Escape') hide(); });
  heading.textContent = 'Impression management cross-loadings by value';
  expand.href = download.href = original;
  download.download = 'im-swarm-by-value.png';
  chart.classList.add('vm-chart','im-swarm');
  image.hidden = true;
  image.loading = 'eager';
  image.removeAttribute('srcset');
  expand.append(heading,image);
  chart.append(title,plot,credit,tip);
  layout();
  new ResizeObserver(()=>{ if (width!==plot.clientWidth) layout(); }).observe(plot);
})();

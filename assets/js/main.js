/* Dra. Dayana Póvoa | Estética Avançada */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA = '5598991911415';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = n => `assets/img/${n}.jpg`;

  /* ---------- MENU ---------- */
  const burger = $('#burger'), menu = $('#menu');
  const toggle = f => {
    const o = f ?? !menu.classList.contains('open');
    menu.classList.toggle('open', o); burger.classList.toggle('open', o);
    document.body.classList.toggle('lock', o);
  };
  burger.addEventListener('click', () => toggle());
  $$('a', menu).forEach(a => a.addEventListener('click', () => toggle(false)));

  /* ---------- HERO: quatro tempos ---------- */
  const steps = [
    { n: '01', k: 'Avaliar.', t: 'Entender o seu rosto antes de qualquer procedimento.', title: 'Consulta de avaliação', text: 'Análise do rosto e um plano feito para você.', main: 'dayana-retrato', side: 'dayana-consultorio', tag: 'Primeiro passo', pick: null },
    { n: '02', k: 'Prevenir.', t: 'Cuidar da pele antes que o tempo apareça.', title: 'Dermocosméticos', text: 'Os produtos certos para a sua pele, em casa.', main: 'dermocosmeticos', side: 'procedimento-colageno', tag: 'Em casa', pick: 'Indicação de dermocosméticos' },
    { n: '03', k: 'Realçar.', t: 'Valorizar os traços que já são seus.', title: 'Harmonização facial', text: 'Equilíbrio dos traços, sem perder a naturalidade.', main: 'dayana-jaleco', side: 'dayana-consulta', tag: 'Natural', pick: 'Harmonização facial' },
    { n: '04', k: 'Rejuvenescer.', t: 'Devolver firmeza e viço com técnica.', title: 'Ultraformer', text: 'Firmeza com ultrassom, sem cortes.', main: 'ultraformer', side: 'tecnologia-procedimento', tag: 'Tecnologia', pick: 'Ultraformer (rosto)' }
  ];
  steps.forEach(s => { [s.main, s.side].forEach(n => { const i = new Image(); i.src = img(n); }); });
  const dots = $$('.dot-step'), line = $('#stepLine'), card = $('.c-card');
  const mainI = $('#cMain'), sideI = $('#cSide');
  const DUR = 5000;
  let cur = 0, timer = null, paused = reduce;
  document.documentElement.style.setProperty('--dur', DUR / 1000 + 's');

  const swapImg = (el, src) => {
    if (el.getAttribute('src') === src) return;
    el.classList.add('fade');
    setTimeout(() => { el.src = src; el.onload = () => el.classList.remove('fade'); if (el.complete) el.classList.remove('fade'); }, 280);
  };
  const go = i => {
    cur = (i + steps.length) % steps.length;
    const s = steps[cur];
    dots.forEach((d, k) => {
      d.classList.remove('on');
      if (k === cur) { void d.offsetWidth; d.classList.add('on'); }
    });
    line.classList.add('swap'); card.classList.add('swap');
    setTimeout(() => {
      line.innerHTML = `<span class="n">${s.n}</span> <b>${s.k}</b> <span class="t">${s.t}</span>`;
      $('#cStep').textContent = `${s.n} ${s.k.replace('.', '')}`;
      $('#cTitle').textContent = s.title; $('#cText').textContent = s.text;
      $('#cTag').textContent = s.tag; $('#cMobile').textContent = s.title;
      $('#cBtn').dataset.pick = s.pick || '';
      line.classList.remove('swap'); card.classList.remove('swap');
    }, 300);
    swapImg(mainI, img(s.main)); swapImg(sideI, img(s.side));
    schedule();
  };
  const schedule = () => { clearTimeout(timer); if (!paused) timer = setTimeout(() => go(cur + 1), DUR); };
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  const play = $('#play'), hero = $('.hero');
  const setPaused = p => {
    paused = p; hero.classList.toggle('paused', p);
    play.innerHTML = p ? '<i class="fas i-play"></i>' : '<i class="fas i-pause"></i>';
    play.setAttribute('aria-label', p ? 'Reproduzir' : 'Pausar');
    if (p) clearTimeout(timer); else go(cur + 1);
  };
  play.addEventListener('click', () => setPaused(!paused));
  dots[0].classList.add('on'); hero.classList.toggle('paused', paused);
  if (reduce) play.innerHTML = '<i class="fas i-play"></i>';
  schedule();

  /* ---------- horário (fuso de São Luís) ---------- */
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Fortaleza' }));
  const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
  const g = { 0: null, 6: [480, 780] }; const h = d in g ? g[d] : [540, 1200];
  const open = h && m >= h[0] && m < h[1];
  let msg = 'Aberto agora';
  if (!open) {
    if (h && m < h[0]) msg = `Abre hoje às ${d === 6 ? '8h' : '9h'}`;
    else if (d === 5) msg = 'Abre amanhã às 8h';
    else if (d === 6 || d === 0) msg = 'Abre segunda às 9h';
    else msg = 'Abre amanhã às 9h';
  }
  $('#openNow').textContent = msg;
  $$('#hours li').forEach(li => { const k = +li.dataset.d; li.classList.toggle('today', k === 1 ? (d >= 1 && d <= 5) : k === d); });
  $('#year').textContent = now.getFullYear();

  /* ---------- POR QUEIXA ---------- */
  const qItems = $$('#qList li');
  const qSet = li => {
    qItems.forEach(x => x.classList.toggle('on', x === li));
    swapImg($('#qImg'), img(li.dataset.img)); $('#qMini').src = img(li.dataset.img);
    $('#qChip').textContent = li.dataset.p; $('#qName').textContent = li.dataset.p; $('#qDesc').textContent = li.dataset.d;
    $('#qBtn').dataset.pick = li.dataset.p === 'Ultraformer' ? 'Ultraformer (rosto)' : li.dataset.p;
  };
  qItems.forEach(li => { li.addEventListener('click', () => qSet(li)); li.addEventListener('mouseenter', () => matchMedia('(pointer:fine)').matches && qSet(li)); });
  qSet(qItems[0]);

  /* ---------- ULTRAFORMER ---------- */
  const uBtns = $$('#uOpts button');
  const uSet = b => {
    uBtns.forEach(x => x.classList.toggle('on', x === b));
    $('#uArea').textContent = b.textContent; $('#uBtnArea').textContent = b.textContent;
    $('#uBtn').href = `https://wa.me/${WA}?text=` + encodeURIComponent(`Olá, Dra. Dayana! Vim pelo site e quero agendar uma avaliação de Ultraformer (${b.textContent.toLowerCase()}).`);
  };
  uBtns.forEach(b => b.addEventListener('click', () => uSet(b)));
  uSet(uBtns[0]);

  /* ---------- MONTE SUA AVALIAÇÃO ---------- */
  const opts = $$('.opt'), periodB = $$('#period button');
  let period = '';
  const areas = ['rosto', 'labios', 'tecnologia', 'cuidados'];
  const update = () => {
    let count = 0, total = 0;
    areas.forEach((a, i) => {
      const chosen = $$(`.bstep[data-area="${a}"] .opt.on`).map(o => o.querySelector('b').textContent);
      const li = $(`#sumList li[data-area="${a}"]`);
      li.classList.toggle('done', chosen.length > 0);
      li.querySelector('b').textContent = chosen.length ? chosen.join(', ') : 'Não escolhido';
      $$('#bars i')[i].classList.toggle('on', chosen.length > 0);
      if (chosen.length) count++; total += chosen.length;
    });
    const send = $('#send');
    send.disabled = total === 0;
    send.textContent = total === 0 ? 'Escolha um item para começar' : `Enviar pelo WhatsApp · ${total} ${total > 1 ? 'itens' : 'item'}`;
    $('#hint').textContent = total === 0 ? 'Escolha pelo menos um item para começar.' : 'A Dra. Dayana confirma o melhor plano na consulta.';
  };
  opts.forEach(o => o.addEventListener('click', () => { o.classList.toggle('on'); update(); }));
  periodB.forEach(b => b.addEventListener('click', () => {
    const on = !b.classList.contains('on');
    periodB.forEach(x => x.classList.remove('on')); if (on) b.classList.add('on');
    period = on ? b.textContent : '';
  }));
  const pick = name => {
    const o = opts.find(x => x.dataset.name === name);
    if (o && !o.classList.contains('on')) { o.classList.add('on'); update(); }
  };
  // atalhos de outros blocos
  $$('[data-pick]').forEach(a => a.addEventListener('click', () => a.dataset.pick && pick(a.dataset.pick)));
  $$('.tile[data-area]').forEach(t => t.addEventListener('click', () => {
    const st = $(`.bstep[data-area="${t.dataset.area}"]`);
    if (st) setTimeout(() => { st.animate([{ background: 'rgba(212,184,156,.35)' }, { background: 'transparent' }], { duration: 1400 }); }, 600);
  }));
  $('#send').addEventListener('click', () => {
    const items = $$('.opt.on').map(o => o.dataset.name);
    if (!items.length) return;
    const nome = $('#nome').value.trim();
    let t = `Olá, Dra. Dayana! Vim pelo site e quero agendar uma avaliação.`;
    if (nome) t += `\n\n*Nome:* ${nome}`;
    t += `\n*Tenho interesse em:*\n${items.map(i => '• ' + i).join('\n')}`;
    if (period) t += `\n*Melhor período:* ${period}`;
    window.open(`https://wa.me/${WA}?text=` + encodeURIComponent(t), '_blank');
  });
  update();

  /* ---------- AVALIAÇÕES ---------- */
  const rv = $('#reviews');
  const stepW = () => rv.querySelector('.rev').offsetWidth + 14;
  $('#rNext').addEventListener('click', () => rv.scrollBy({ left: stepW(), behavior: 'smooth' }));
  $('#rPrev').addEventListener('click', () => rv.scrollBy({ left: -stepW(), behavior: 'smooth' }));

  /* ---------- revelação + nav ativa ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  const links = $$('.nav-links a'), secs = links.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    let c = null;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) c = links[i]; });
    links.forEach(a => a.classList.toggle('active', a === c));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
})();

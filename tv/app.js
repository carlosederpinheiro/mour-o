/* =========================================================
   Mourão Consultoria Econômica — motor da apresentação em loop
   Parâmetros na URL:  ?vel=1.2 (mais lento)  ?cena=5 (começa na cena 5)  ?lite=1 (sem fundo animado)
   Teclas: ← → navegar · Espaço pausar · F tela cheia · H ajuda
   ========================================================= */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const SPEED = Math.max(0.3, parseFloat(params.get('vel')) || 1);
const LITE = params.has('lite');

/* ---------- Ícones (traços no estilo Lucide) ---------- */
const ICON = {
  trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  build: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
  grad: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/>'
};
const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;

/* ---------- Conteúdo (extraído do site oficial) ---------- */
const SERVICES = [
  { ico:'trend', img:'viab', t:'Estudos de Viabilidade Econômica', spot:true,
    d:'Modelagem e estudos econômicos para implantação, diversificação, expansão e modernização de unidades industriais na Zona Franca de Manaus, com projeções financeiras e análise de retorno.',
    f:['Viabilidade de implantação e expansão','Modelagem econômico-financeira (VPL/TIR)','Dimensionamento de investimentos e mão de obra','Análise comparativa de tributação e retorno'] },
  { ico:'cpu', img:'bianca_denso', t:'Processo Produtivo Básico (PPB)', spot:true,
    d:'Assessoria técnica regulatória para fixação, alteração e acompanhamento de etapas do PPB junto a MDIC, MCTI e SUFRAMA, garantindo a fruição dos incentivos fiscais.',
    f:['Fixação e alteração de etapas do PPB','Aprovação de portarias interministeriais','Mapeamento de insumos e processos fabris','Defesa técnica e consultas aos ministérios'] },
  { ico:'build', img:'bianca_premio', t:'Incentivos Estaduais e Federais', spot:true,
    d:'Elaboração de projetos e acompanhamento completo de pleitos para concessão de incentivos fiscais da ZFM junto a superintendências e governos.',
    f:['Projeto SUFRAMA (II, IPI, PIS/COFINS)','Projeto SEDECTI (redução de ICMS)','SUDAM e SUDENE (redução de 75% do IRPJ)','Reinvestimento de 30% do IRPJ'] },
  { ico:'brief', img:'consult', t:'Consultoria Econômica Permanente', spot:true,
    d:'Suporte contínuo para manter sua empresa em conformidade com a legislação vigente, prevenindo riscos e acompanhando sistematicamente cada pleito.',
    f:['Alterações cadastrais e de insumos','Elaboração de pareceres e laudos','Obrigações acessórias (RDAP, RADI, CEIPIM, SIAV)','Representação em reuniões e vistorias'] },
  { ico:'file', img:'contabil', t:'Auditoria e Consultoria Contábil' },
  { ico:'award', img:'estudos', t:'Projetos de PD&I e Lei de Informática' },
  { ico:'grad', img:'cursos', t:'Cursos e Treinamentos Fiscais' }
];

const ZFM = [
  { img:'suframa', t:'Projeto SUFRAMA', big:'IPI', bl:'isenção total, com redução do II e de PIS/COFINS',
    li:['Projetos técnicos e econômicos de implantação','Acompanhamento e aprovação no CAS/SUFRAMA'] },
  { img:'sedecti', t:'Projeto SEDECTI', big:'ICMS', bl:'redução significativa do imposto estadual',
    li:['Projetos técnicos e econômicos estruturados','Aprovação de projetos perante o CODAM'] },
  { img:'sudam', t:'SUDAM e SUDENE', big:'75%', bl:'de redução do Imposto de Renda (IRPJ)',
    li:['Reinvestimento de 30% do IRPJ em maquinário','Laudo constitutivo perante a Receita Federal'] },
  { img:'estudos', t:'Estudo de Competitividade', big:'9', bl:'exercícios fiscais de isenção de FTI e UEA',
    li:['Economia de 1% sobre insumos nacionais','Economia de 2% sobre insumos importados'] }
];

const TEAM = [
  ['bianca','Bianca Mourão','Diretora Operacional'],
  ['mourao','Assis Mourão','Consultor Sênior'],
  ['mouraojr','Assis Mourão Junior','Consultor Sênior'],
  ['igo','Igo Viana','Gerente de Projetos Industriais e Tributários'],
  ['meire','Lucimere Amorim','Gerente Fiscal Contábil'],
  ['carlos','Carlos Eder','Arquiteto de Sistemas'],
  ['paulo','Paulo Mourão','Associado Júnior'],
  ['paula','Paula Marinho','Associada Júnior'],
  ['scarllet','Scarlett Silva','Estagiária de Contabilidade']
];

const CLIENTS = ['coimpa','beiraalta','eternal','metalfino','tgfoods','naturalsabores','fruits','cpl','astemo','ardo','gases','ddw','adata',
  'transire','tectoy','cibea','lele','tutiplast','denso','itam','gera','mdg','conver','tpv','mitsuba','compol'];
const clientSrc = n => `assets/clientes/${n}.${n === 'mitsuba' ? 'svg' : 'png'}`;

/* ---------- Montagem das cenas dinâmicas ---------- */
$('#solGrid').innerHTML = SERVICES.map((s, i) => `
  <div class="sol a ${i === 0 ? 'hero' : ''}" style="--d:${0.7 + i * 0.18};--anim:pop">
    <img src="assets/img/${s.img}.jpg" alt=""><div>${svg(s.ico)}<h3>${s.t}</h3></div>
  </div>`).join('');

$('#spotlights').outerHTML = SERVICES.filter(s => s.spot).map(s => `
  <section class="scene s-spot" data-dur="10" data-label="${s.t}">
    <div class="spot-img"><img class="kb" src="assets/img/${s.img}.jpg" alt=""></div>
    <div class="spot-copy">
      <div class="spot-ico a" style="--d:.5;--anim:pop">${svg(s.ico)}</div>
      <p class="kicker a" style="--d:.7">Serviço em destaque</p>
      <h2 class="title a" style="--d:.9">${s.t}</h2>
      <p class="lead a" style="--d:1.3">${s.d}</p>
      <ul class="feats">${s.f.map((f, j) => `<li class="a" style="--d:${2 + j * 0.3};--anim:slideL">${f}</li>`).join('')}</ul>
    </div>
  </section>`).join('');

$('#zfmGrid').innerHTML = ZFM.map((z, i) => `
  <div class="zc a" style="--d:${0.8 + i * 0.35};--anim:slideU">
    <div class="zc-img"><img class="kb" src="assets/img/${z.img}.jpg" alt=""></div>
    <div class="zc-body"><h3>${z.t}</h3><div class="big">${z.big}</div><div class="bigl">${z.bl}</div>
      <ul>${z.li.map(l => `<li>${l}</li>`).join('')}</ul></div>
  </div>`).join('');

$('#teamGrid').innerHTML =
  `<div class="tm grp a" style="--d:.6;--anim:pop"><div class="tm-ph"><img src="assets/img/reuniao.jpg" alt=""></div>
     <div class="tm-tx"><b>Time Mourão</b><span>Desde 2004 em Manaus</span></div></div>` +
  TEAM.map(([f, n, r], i) => `
  <div class="tm a" style="--d:${0.8 + i * 0.16};--anim:pop">
    <div class="tm-ph"><img src="assets/equipe/${f}.jpg" alt=""></div>
    <div class="tm-tx"><b>${n}</b><span>${r}</span></div>
  </div>`).join('');

const half = Math.ceil(CLIENTS.length / 2);
[[CLIENTS.slice(0, half), '#mq1'], [CLIENTS.slice(half), '#mq2']].forEach(([list, sel]) => {
  const cells = list.map(n => `<div class="logo"><img src="${clientSrc(n)}" alt="${n}"></div>`).join('');
  $(sel).innerHTML = `<div class="track">${cells}${cells}</div>`;
});

$$('.bars i').forEach((b, i) => b.style.setProperty('--i', i));

/* Manifesto palavra por palavra, destacando os termos-chave */
$$('.words').forEach(h => {
  const base = parseFloat(h.dataset.d) || 0;
  const hl = ['rentabilidade', 'segurança', 'tributária'];
  h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) =>
    `<span class="w ${hl.some(k => w.toLowerCase().startsWith(k)) ? 'hl' : ''}" style="animation-delay:${base + i * 0.12}s">${w}</span>`
  ).join(' ');
});

/* ---------- Escala do palco 1920×1080 para qualquer TV ---------- */
const stage = $('#stage');
stage.style.transformOrigin = '50% 50%';
const fit = () => {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(-50%,-50%) scale(${s})`;
};
addEventListener('resize', fit); fit();

/* ---------- Relógio (horário de Manaus) ---------- */
const tick = () => {
  const now = new Date();
  $('#clkT').textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Manaus' });
  $('#clkD').textContent = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Manaus' });
};
tick(); setInterval(tick, 10000);

/* ---------- Contadores ---------- */
const runCounters = scene => {
  $$('[data-count]', scene).forEach((el, i) => {
    const to = +el.dataset.count, suf = el.dataset.suffix || '', delay = 1100 + i * 300, dur = 2000;
    el.textContent = '0' + suf;
    const t0 = performance.now() + delay;
    const step = t => {
      const p = Math.min(1, Math.max(0, (t - t0) / dur));
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1 && scene.classList.contains('on')) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
};

/* ---------- Motor das cenas ---------- */
const scenes = $$('.scene');
const segs = $('#segs');
segs.innerHTML = scenes.map(() => '<i><u></u></i>').join('');
const segEls = $$('i', segs);
let cur = -1, elapsed = 0, last = performance.now(), paused = false;
const durOf = i => (parseFloat(scenes[i].dataset.dur) || 10) * SPEED;

const show = i => {
  i = (i + scenes.length) % scenes.length;
  const prev = scenes[cur];
  if (prev && prev !== scenes[i]) {
    prev.classList.add('out');
    setTimeout(() => prev.classList.remove('on', 'out'), 1100);
  }
  const sc = scenes[i];
  sc.classList.remove('on', 'out');
  void sc.offsetWidth;                       // reinicia as animações
  sc.style.setProperty('--dur', durOf(i));
  sc.classList.add('on');
  cur = i; elapsed = 0;
  stage.classList.toggle('nobug', i === 0 || i === scenes.length - 1);
  $('#progLabel').textContent = sc.dataset.label || '';
  segEls.forEach((s, k) => { s.classList.toggle('done', k < i); s.firstChild.style.transform = 'scaleX(0)'; });
  runCounters(sc);
};

const loop = t => {
  const dt = Math.min(0.1, (t - last) / 1000); last = t;
  if (!paused && cur >= 0) {
    elapsed += dt;
    const d = durOf(cur);
    segEls[cur].firstChild.style.transform = `scaleX(${Math.min(1, elapsed / d)})`;
    if (elapsed >= d) show(cur + 1);
  }
  requestAnimationFrame(loop);
};

const start = Math.max(0, (parseInt(params.get('cena')) || 1) - 1) % scenes.length;
const go = () => { show(start); requestAnimationFrame(t => { last = t; loop(t); }); };
document.fonts && document.fonts.ready ? document.fonts.ready.then(go) : go();

/* ---------- Fundo animado: "encontro das águas" ---------- */
const cv = $('#waters'), cx = cv.getContext('2d');
const LINES = 26;
let lastDraw = 0;
const drawWaters = t => {
  if (t - lastDraw > 40) {                   // ~25 fps, leve para TV boxes
    lastDraw = t;
    const W = cv.width, H = cv.height, T = t / 1000;
    cx.clearRect(0, 0, W, H);
    for (let k = 0; k < LINES; k++) {
      const p = k / LINES, y0 = H * (0.18 + p * 0.78);
      const amp = 22 + 30 * Math.sin(p * 6 + T * 0.2);
      cx.beginPath();
      for (let x = -10; x <= W + 10; x += 12) {
        const y = y0 + Math.sin(x * 0.006 + T * 0.35 + p * 5) * amp + Math.sin(x * 0.013 - T * 0.22 + k) * amp * 0.35;
        x < 0 ? cx.moveTo(x, y) : cx.lineTo(x, y);
      }
      const teal = k % 3 !== 0;
      cx.strokeStyle = teal ? `rgba(106,218,217,${0.05 + 0.12 * (1 - p)})` : `rgba(255,255,255,${0.04 + 0.05 * p})`;
      cx.lineWidth = teal ? 1.4 : 1;
      cx.stroke();
    }
  }
  requestAnimationFrame(drawWaters);
};
LITE ? (cv.style.display = 'none') : requestAnimationFrame(drawWaters);

/* ---------- Controles, tela cheia, tela sempre acesa ---------- */
const help = $('#help');
setTimeout(() => help.classList.add('hide'), 7000);
let wake = null;
const keepAwake = async () => { try { wake = await navigator.wakeLock?.request('screen'); } catch (e) {} };
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && keepAwake());
const fullscreen = () => {
  try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
  keepAwake();
};
addEventListener('click', fullscreen);
addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown') show(cur + 1);
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') show(cur - 1);
  else if (e.key === ' ') { paused = !paused; stage.classList.toggle('paused', paused); e.preventDefault(); }
  else if (e.key === 'f' || e.key === 'F') fullscreen();
  else if (e.key === 'h' || e.key === 'H') help.classList.toggle('hide');
});
let idleT;
addEventListener('mousemove', () => {
  document.body.classList.remove('idle'); clearTimeout(idleT);
  idleT = setTimeout(() => document.body.classList.add('idle'), 2500);
});
}

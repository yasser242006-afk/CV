/* =========================================================
   projects-extra.js  —  إضافة فوق موقعك (من غير ما تغيّر أي حاجة في الكود)
   1) كروت المشاريع فوق بعض + سلايدر يمين/شمال + 3 نقط بتحمّل
   2) زر "فتح المشروع / فتح الكتاب" جوه صفحة المشروع (موقع أو PDF جوه موقعك)
   ضيف السطر ده قبل </body> وبعد السكريبت بتاعك:
   <script src="projects-extra.js"></script>
   ========================================================= */

/* ===== عدّل من هنا ===== */
const COUNT = 2;                 // عدد المشاريع الظاهرة (VAYRO + Zatona Library)
const DUR = 5000;                 // مدة تحميل كل نقطة (بالمللي ثانية)
const PV = [                      // نوع كل مشروع: "site" موقع | "pdf" كتاب + الرابط
  { type: "site", url: "https://vayro-web-mocha.vercel.app/" },   // 1) VAYRO
  { type: "pdf",  url: "" }       // 2) Zatona Library      مثال: "books/book.pdf"
];

/* ===== نص المشروع الأول (VAYRO) — عدّله من هنا =====
   الترتيب: [الاسم, وصف قصير للكارت, أيقونة, وصف كامل, المميزات, التقنيات] */
const P1 = {
  link: "https://vayro-web-mocha.vercel.app/",
  ar: ["VAYRO", "منصة لعرض المشاريع الرقمية: مواقع، هدايا، أفراح، كتب وتجارب ويب.", "fa-layer-group",
    "VAYRO منصة متكاملة تتيح للمطورين والمصممين عرض أعمالهم بشكل احترافي، مع تصنيفات متعددة للمواقع والهدايا والأفراح والأعياد والكتب وتجارب الويب، وإمكانية الإعجاب والتعليق والمشاركة.",
    ["تصنيفات متعددة: مواقع، هدايا، أفراح، أعياد، كتب وتجارب ويب", "إعجاب وتعليق ومشاركة لكل مشروع", "تسجيل الدخول بحساب Google وصفحة حساب خاصة", "وضع ليلي وتحكم في لون الثيم وحجم الخط", "لوحة تحكم لإدارة المشاريع ونشرها", "تثبيت الموقع كتطبيق على الهاتف"],
    ["HTML", "CSS", "JavaScript", "Database"]],
  en: ["VAYRO", "A platform to showcase digital projects: websites, gifts, weddings, books and web experiments.", "fa-layer-group",
    "VAYRO is an all-in-one platform that lets developers and designers showcase their work professionally, with categories for websites, gifts, weddings, holidays, books and web experiments, plus likes, comments and sharing.",
    ["Multiple categories: websites, gifts, weddings, holidays, books and web experiments", "Like, comment and share every project", "Google sign-in with a personal account page", "Dark mode with theme color and font size controls", "Admin dashboard to manage and publish projects", "Install the site as an app on your phone"],
    ["HTML", "CSS", "JavaScript", "Database"]]
};

/* صور كل مشروع (اختياري). لو سبتها فاضية بيدوّر لوحده على:
   project1-1.jpg ، project1-2.jpg ، project1-3.jpg ... (وكمان png / webp) جنب index.html
   أو اكتب المسارات بنفسك مثال: ["shots/a.jpg","shots/b.jpg"] */
const SHOTS = [ [], [] ];

(function () {
  const $ = s => document.querySelector(s);
  const ar = () => document.documentElement.lang === 'ar';
  const TX = {
    ar: { site: "فتح المشروع", pdf: "فتح الكتاب", none: "لم يتم إضافة رابط لهذا المشروع بعد.\nافتح ملف projects-extra.js وضع الرابط داخل PV.", hint: "لو الموقع مش بيظهر: بعض المواقع بتمنع العرض داخل موقع تاني، افتحه في تبويب جديد.", err: "تعذر عرض الملف هنا، افتحه في تبويب جديد.", close: "إغلاق", ext: "فتح في تبويب جديد" },
    en: { site: "Open project", pdf: "Open book", none: "No link was added for this project yet.\nOpen projects-extra.js and put the link in PV.", hint: "If the site doesn't show: some sites block embedding. Open it in a new tab.", err: "Couldn't display the file here. Open it in a new tab.", close: "Close", ext: "Open in new tab" }
  };
  const t = () => TX[ar() ? 'ar' : 'en'];

  /* ---------- CSS ---------- */
  const st = document.createElement('style');
  st.textContent = `
#pj{display:block!important;position:relative;--ch:250px;height:calc(var(--ch) + 46px);max-width:760px;margin-inline:auto;touch-action:pan-y;user-select:none;-webkit-user-select:none;clip-path:inset(-110px -40px 0 -40px)}
@media(min-width:761px){#pj{--ch:340px}}
#pj .pc{position:absolute;top:0;inset-inline:0;height:var(--ch);transform-origin:50% 100%;touch-action:pan-y;-webkit-user-drag:none;transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .45s,filter .45s;will-change:transform}
#pj .pc img{-webkit-user-drag:none;pointer-events:none}
#pj .pc[data-k="0"]{transform:none}
#pj .pc[data-k="1"]{transform:translateY(16px) scale(.94);filter:brightness(.72);pointer-events:none}
#pj .pc[data-k="2"]{transform:translateY(32px) scale(.88);filter:brightness(.5);pointer-events:none}
#pj .pc[data-k="3"]{transform:translateY(32px) scale(.88);opacity:0;pointer-events:none}
#pj .pc[data-k="out"]{pointer-events:none}
#pj .pc.lift{transform:translateY(-34px) scale(1.03);box-shadow:0 26px 44px #0009;transition:transform .38s cubic-bezier(.25,.8,.3,1),box-shadow .38s}
#pj .pc.sink{transform:translateY(32px) scale(.88);opacity:0;filter:brightness(.5);transition:transform .42s cubic-bezier(.45,0,.25,1),opacity .36s ease-in .06s,filter .42s}
#pj .pc .bg{display:none}
#pj .pc.x,#projects .more{display:none!important}
.pg{display:flex;justify-content:center;gap:10px;margin-top:16px}
.pg button{position:relative;width:12px;height:12px;padding:0;border:0;border-radius:99px;background:var(--line);overflow:hidden;cursor:pointer;transition:width .45s cubic-bezier(.2,.8,.2,1)}
.pg button.on{width:46px}
.pg i{position:absolute;inset:0;width:0;background:var(--gold2)}
.vw{position:fixed;inset:0;z-index:300;background:var(--bg);display:none;flex-direction:column}
.vw.open{display:flex;animation:vwIn .35s cubic-bezier(.2,.8,.2,1)}
@keyframes vwIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
.vb{display:flex;align-items:center;gap:10px;padding:10px 14px;padding-top:max(10px,env(safe-area-inset-top));background:var(--nav);color:#F3EFE5}
.vb .vt{flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vb a,.vb button{width:38px;height:38px;border-radius:8px;border:1px solid #C7AD7B99;background:none;color:#F3EFE5;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:1rem}
.vb a:hover,.vb button:hover{color:var(--gold)}
.vh{font-size:.75rem;color:var(--muted);background:var(--surface);padding:5px 14px}
.vc{position:relative;flex:1;min-height:0}
.vc iframe{width:100%;height:100%;border:0;background:#fff}
.vp{position:absolute;inset:0;overflow:auto;padding:12px 8px 40px;-webkit-overflow-scrolling:touch}
.vp canvas{display:block;margin:0 auto 12px;max-width:100%;background:#fff;border-radius:4px;box-shadow:0 6px 20px #0004}
.vs{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:var(--muted);text-align:center;padding:24px;white-space:pre-line;pointer-events:none}
.vs .sp{width:34px;height:34px;border:3px solid var(--line);border-top-color:var(--gold2);border-radius:50%;animation:vsp .8s linear infinite}
@keyframes vsp{to{transform:rotate(360deg)}}
/* صفحة المشروع: الصورة ثابتة جوه الإطار، والكارت كله هو اللي بيتحرك بنعومة */
body .pd .cover img{animation:none!important;top:28px;height:calc(100% - 28px);min-height:0;object-fit:cover;object-position:center}
body .pd .cover>i{animation:none}
body .pd .cover{animation:pdIn .6s cubic-bezier(.2,.8,.2,1) .18s both,coverFloat 5s ease-in-out .9s infinite alternate}
@keyframes coverFloat{from{transform:translateY(0);box-shadow:0 18px 40px #172A3A44}to{transform:translateY(-12px);box-shadow:0 30px 50px #172A3A55}}
/* معرض الصور */
.gal{margin-top:24px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:24px 0 22px;overflow:hidden}
.gal h3{padding-inline:26px;margin-bottom:12px;font-size:1.15rem}
.gt{display:flex;align-items:flex-start;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 11% 16px;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.gt::-webkit-scrollbar{display:none}
.gs{position:relative;flex:0 0 100%;scroll-snap-align:center;aspect-ratio:16/10;border-radius:12px;overflow:hidden;border:1px solid #C7AD7B55;background:linear-gradient(135deg,#27465f,#0d1823);cursor:zoom-in;transform:scale(.9);opacity:.55;transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .55s}
.gs.on{transform:none;opacity:1}
.gs img{width:100%;height:100%;object-fit:cover;display:block;-webkit-user-drag:none;user-select:none}
.gs .zm{position:absolute;bottom:10px;inset-inline-end:10px;width:32px;height:32px;border-radius:8px;background:#0b1620b3;color:#F3EFE5;display:flex;align-items:center;justify-content:center;font-size:.85rem;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.gs.ph2{cursor:default;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;color:#C7AD7B99;font:.78rem 'Poppins',sans-serif}
.gs.ph2 i{font-size:2.2rem}
@media(min-width:761px){.gt{padding-inline:20%}}
.lb{position:fixed;inset:0;z-index:320;background:#050b11f2;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:none;flex-direction:column}
.lb.open{display:flex;animation:lbIn .3s ease}
@keyframes lbIn{from{opacity:0}to{opacity:1}}
.lbt{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;padding-top:max(10px,env(safe-area-inset-top));color:#F3EFE5;font:500 .9rem 'Poppins',sans-serif}
.lbt button,.lbn{width:42px;height:42px;border-radius:50%;border:1px solid #C7AD7B99;background:#ffffff14;color:#F3EFE5;cursor:pointer;display:flex;align-items:center;justify-content:center}
.lbt button:hover,.lbn:hover{color:var(--gold)}
.lbs{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:8px 12px 24px;touch-action:none}
.lbi{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px;box-shadow:0 20px 60px #000a;user-select:none;-webkit-user-drag:none;transition:transform .25s}
.lbn{position:absolute;top:50%;margin-top:-21px}
.lbp{inset-inline-start:10px}.lbf{inset-inline-end:10px}`;
  document.head.appendChild(st);

  /* ---------- السلايدر: الكارت الأمامي يطلع فوق ← ينزل ورا الكومة ← اللي تحته يطلع ---------- */
  const pj = $('#pj');
  const pg = document.createElement('div'); pg.className = 'pg'; pj.after(pg);
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let cur = 0, n = 0, elapsed = 0, leaving = null, t1 = 0, t2 = 0, vis = false, hover = false, dragging = false, moved = false, last = 0;

  const cards = () => [...pj.querySelectorAll('.pc')].filter(c => getComputedStyle(c).display !== 'none');

  function layout() {
    const v = cards(); n = v.length;
    v.forEach((c, i) => {
      if (c === leaving) return;
      const k = (i - cur + n) % n;
      c.dataset.k = Math.min(k, 3); c.style.zIndex = n - k; c.style.transform = ''; c.draggable = false;
    });
  }
  function paint() {
    pg.querySelectorAll('button').forEach((b, i) => {
      b.classList.toggle('on', i === cur);
      b.firstChild.style.width = (i < cur ? 100 : i === cur ? Math.min(elapsed / DUR, 1) * 100 : 0) + '%';
    });
  }
  function build() {
    leaving = null; clearTimeout(t1); clearTimeout(t2);
    n = cards().length; if (cur >= n) cur = 0;
    pg.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="${i + 1}"><i></i></button>`).join('');
    pg.querySelectorAll('button').forEach((b, i) => b.onclick = () => { if (i !== cur) go(i); });
    elapsed = 0; layout(); paint();
  }
  /* المرحلة 3: الكارت يستقر في آخر الكومة ويظهر بنعومة */
  function tuck() {
    if (!leaving) return;
    const c = leaving; leaving = null; c.classList.remove('lift', 'sink'); layout();
  }
  function finish() { clearTimeout(t1); clearTimeout(t2); tuck(); }
  function go(to) {
    if (n < 2) return;
    finish();
    const old = cards()[cur];
    leaving = old; old.style.transition = ''; old.style.transform = '';
    old.dataset.k = 'out'; old.style.zIndex = n + 2;
    old.classList.add('lift');                                   // 1) يطلع لفوق
    cur = to % n; elapsed = 0; paint();
    t1 = setTimeout(() => {                                      // 2) ينزل ورا + اللي تحته يطلع
      if (leaving !== old) return;
      old.classList.remove('lift'); old.classList.add('sink'); layout();
    }, 380);
    t2 = setTimeout(tuck, 800);                                  // 3) يستقر ورا الكومة
  }
  function tick(ts) {
    const dt = Math.min(ts - last, 100); last = ts;
    if (vis && !hover && !dragging && !document.hidden && n > 1 && !reduce) {
      elapsed += dt;
      if (elapsed >= DUR) go((cur + 1) % n); else paint();
    }
    requestAnimationFrame(tick);
  }

  /* بالإيد: اسحب الكارت يمين/شمال وهو بيطلع لفوق مع صباعك، وسيبه يكمل ينزل ورا */
  let sx = 0, dx = 0, front = null;
  pj.addEventListener('pointerdown', e => {
    if (n < 2 || leaving || (e.pointerType === 'mouse' && e.button)) return;
    front = cards()[cur]; sx = e.clientX; dx = 0; moved = false; dragging = true;
  });
  pj.addEventListener('pointermove', e => {
    if (!dragging || !front) return;
    dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 8) { moved = true; front.style.transition = 'none'; try { pj.setPointerCapture(e.pointerId); } catch (_) {} }
    if (moved) {
      const p = Math.min(Math.abs(dx) / 90, 1);
      front.style.transform = `translateY(${-34 * p}px) translateX(${dx * .15}px) scale(${1 + .03 * p}) rotate(${dx / 160}deg)`;
    }
  });
  const up = () => {
    if (!dragging) return; dragging = false;
    if (front) {
      const fire = moved && Math.abs(dx) > 50;
      front.style.transition = ''; front.style.transform = '';
      if (fire) go((cur + 1) % n);
    }
    front = null; setTimeout(() => moved = false, 60);
  };
  pj.addEventListener('pointerup', up); pj.addEventListener('pointercancel', up);
  pj.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  pj.addEventListener('dragstart', e => e.preventDefault());
  pj.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
  pj.addEventListener('pointerleave', () => hover = false);

  new MutationObserver(build).observe(pj, { childList: true });   // لما اللغة تتغير
  new IntersectionObserver(es => vis = es[0].isIntersecting, { threshold: .35 }).observe(pj);
  build(); requestAnimationFrame(tick);

  /* ---------- نافذة العرض جوه الموقع (موقع / PDF) ---------- */
  const vw = document.createElement('div'); vw.className = 'vw';
  vw.innerHTML = `<div class="vb"><span class="vt"></span><a class="ext" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i></a><button class="x"><i class="fa-solid fa-xmark"></i></button></div><div class="vh" hidden></div><div class="vc"></div>`;
  document.body.appendChild(vw);
  const vt = vw.querySelector('.vt'), ext = vw.querySelector('.ext'), xb = vw.querySelector('.x'), vh = vw.querySelector('.vh'), vc = vw.querySelector('.vc');
  let tok = 0, isOpen = false;
  const spin = () => { const s = document.createElement('div'); s.className = 'vs'; s.innerHTML = '<div class="sp"></div>'; vc.appendChild(s); return s; };
  const note = m => { vc.innerHTML = ''; const s = document.createElement('div'); s.className = 'vs'; s.textContent = m; vc.appendChild(s); };

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve();
    return new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      s.onload = () => { pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; ok(); };
      s.onerror = no; document.head.appendChild(s);
    });
  }
  async function showPdf(url, my) {
    const sp = spin();
    try {
      await loadPdfJs();
      const pdf = await pdfjsLib.getDocument(url).promise;
      if (my !== tok) return;
      const box = document.createElement('div'); box.className = 'vp'; vc.insertBefore(box, sp);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      for (let i = 1; i <= pdf.numPages; i++) {
        const pg = await pdf.getPage(i); if (my !== tok) return;
        const v0 = pg.getViewport({ scale: 1 }), sc = Math.min(box.clientWidth - 16, 1000) / v0.width, vp = pg.getViewport({ scale: sc * dpr });
        const cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
        cv.style.width = vp.width / dpr + 'px'; cv.style.height = vp.height / dpr + 'px'; box.appendChild(cv);
        await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
        if (i === 1) sp.remove();
      }
    } catch (e) { if (my === tok) note(t().err); }
  }
  function showSite(url) {
    const sp = spin(), f = document.createElement('iframe');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups allow-downloads');
    f.allow = 'fullscreen'; f.onload = () => sp.remove(); f.src = url;
    vc.insertBefore(f, sp);
  }
  function openViewer(i) {
    const cfg = PV[i] || {}, my = ++tok;
    vt.textContent = ($('#pd h2') || {}).textContent || ''; xb.setAttribute('aria-label', t().close); ext.title = t().ext;
    ext.hidden = !cfg.url; if (cfg.url) ext.href = cfg.url;
    vh.hidden = !(cfg.url && cfg.type !== 'pdf'); vh.textContent = t().hint;
    vc.innerHTML = ''; vw.classList.add('open'); document.body.style.overflow = 'hidden'; isOpen = true;
    history.pushState({ v: 1 }, '');
    if (!cfg.url) return note(t().none);
    cfg.type === 'pdf' ? showPdf(cfg.url, my) : showSite(cfg.url);
  }
  function closeViewer() {
    if (!isOpen) return; isOpen = false; tok++;
    vw.classList.remove('open'); vc.innerHTML = ''; document.body.style.overflow = '';
  }
  xb.onclick = () => (history.state && history.state.v) ? history.back() : closeViewer();
  addEventListener('popstate', closeViewer);
  addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen) xb.onclick(); });

  /* ---------- زر الفتح جوه صفحة المشروع ---------- */
  const pd = $('#pd');
  function inject() {
    const m = location.hash.match(/^#project-(\d+)$/); if (!m) return;
    const acts = pd.querySelector('.acts'); if (!acts || acts.querySelector('[data-open]')) return;
    const i = m[1] - 1, cfg = PV[i] || { type: 'site' }, b = document.createElement('button');
    b.className = 'btn p'; b.dataset.open = 1;
    b.innerHTML = `<i class="fa-solid ${cfg.type === 'pdf' ? 'fa-book-open' : 'fa-play'}"></i>${cfg.type === 'pdf' ? t().pdf : t().site}`;
    b.onclick = () => openViewer(i);
    acts.prepend(b);
  }
  /* ---------- معرض صور المشروع + التكبير ---------- */
  const okImg = src => new Promise(r => { const m = new Image(); m.onload = () => r(true); m.onerror = () => r(false); m.src = src; });
  const shotCache = {};
  async function findShots(i) {
    if (SHOTS[i] && SHOTS[i].length) return SHOTS[i];
    if (shotCache[i]) return shotCache[i];
    const out = [];
    for (let k = 1; k <= 12; k++) {
      let u = null;
      for (const e of ['jpg', 'png', 'webp']) { const f = `project${i + 1}-${k}.${e}`; if (await okImg(f)) { u = f; break; } }
      if (!u) break; out.push(u);
    }
    return (shotCache[i] = out);
  }
  let G = null, gTok = 0, isLB = false, gLast = 0;
  const GDUR = 3800;

  function slideTo(k, instant) {
    if (!G || !G.slides[k]) return;
    const tr = G.track.getBoundingClientRect(), sr = G.slides[k].getBoundingClientRect();
    G.track.scrollBy({ left: (sr.left + sr.width / 2) - (tr.left + tr.width / 2), behavior: instant ? 'auto' : 'smooth' });
  }
  async function injectGallery() {
    const m = location.hash.match(/^#project-(\d+)$/);
    if (!m || pd.querySelector('.gal')) return;
    const i = m[1] - 1, my = ++gTok, g = document.createElement('div');
    g.className = 'gal'; pd.appendChild(g);
    const list = await findShots(i);
    if (my !== gTok || !g.isConnected) return;
    const real = list.length > 0, items = real ? list : [1, 2, 3].map(k => `project${i + 1}-${k}.jpg`);
    g.innerHTML = `<h3>${ar() ? 'صور المشروع' : 'Project gallery'}</h3><div class="gt">${items.map((u, k) => real
      ? `<div class="gs" data-i="${k}"><img src="${u}" alt="" draggable="false"><span class="zm"><i class="fa-solid fa-expand"></i></span></div>`
      : `<div class="gs ph2"><i class="fa-regular fa-image"></i><span>${u}</span></div>`).join('')}</div><div class="pg">${items.map(() => '<button><i></i></button>').join('')}</div>`;
    const track = g.querySelector('.gt'), slides = [...g.querySelectorAll('.gs')], dots = g.querySelector('.pg');
    G = { g, track, slides, dots, cur: -1, elapsed: 0, hold: false, hover: false, vis: false, list: real ? list : [] };
    const me = G;
    G.paint = () => dots.querySelectorAll('button').forEach((b, k) => {
      b.classList.toggle('on', k === me.cur);
      b.firstChild.style.width = (k < me.cur ? 100 : k === me.cur ? Math.min(me.elapsed / GDUR, 1) * 100 : 0) + '%';
    });
    const setCur = k => {
      if (me.cur === k) return; me.cur = k; me.elapsed = 0;
      slides.forEach((s, j) => s.classList.toggle('on', j === k)); me.paint();
    };
    let raf = 0;
    track.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0; const tr = track.getBoundingClientRect(), c = tr.left + tr.width / 2; let best = 0, bd = 1e9;
        slides.forEach((s, j) => { const r = s.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - c); if (d < bd) { bd = d; best = j; } });
        setCur(best);
      });
    }, { passive: true });
    dots.querySelectorAll('button').forEach((b, k) => b.onclick = () => slideTo(k));
    track.addEventListener('pointerdown', () => me.hold = true);
    const rel = () => setTimeout(() => me.hold = false, 1500);
    track.addEventListener('pointerup', rel); track.addEventListener('pointercancel', rel);
    g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') me.hover = true; });
    g.addEventListener('pointerleave', () => me.hover = false);
    track.addEventListener('click', e => { const s = e.target.closest('.gs[data-i]'); if (s) openLB(+s.dataset.i, s); });
    new IntersectionObserver(es => me.vis = es[0].isIntersecting, { threshold: .4 }).observe(g);
    setCur(0);
  }
  function galTick(ts) {
    const dt = Math.min(ts - gLast, 100); gLast = ts;
    if (G && G.g.isConnected && G.vis && !G.hold && !G.hover && !isLB && !document.hidden && !reduce && G.slides.length > 1) {
      G.elapsed += dt;
      if (G.elapsed >= GDUR) { G.elapsed = 0; slideTo((G.cur + 1) % G.slides.length); } else G.paint();
    }
    requestAnimationFrame(galTick);
  }
  requestAnimationFrame(galTick);

  /* التكبير (Lightbox) */
  const lb = document.createElement('div'); lb.className = 'lb';
  lb.innerHTML = '<div class="lbt"><span class="lbc"></span><button class="lbx" aria-label="close"><i class="fa-solid fa-xmark"></i></button></div><div class="lbs"><img class="lbi" alt="" draggable="false"></div><button class="lbn lbp"><i></i></button><button class="lbn lbf"><i></i></button>';
  document.body.appendChild(lb);
  const lbi = lb.querySelector('.lbi'), lbc = lb.querySelector('.lbc'), lbx = lb.querySelector('.lbx'), lbs = lb.querySelector('.lbs'), lbp = lb.querySelector('.lbp'), lbf = lb.querySelector('.lbf');
  let LB = { i: 0 };
  function lbShow(i, dirN) {
    const len = G.list.length; LB.i = (i + len) % len;
    lbi.src = G.list[LB.i]; lbc.textContent = `${LB.i + 1} / ${len}`;
    lbp.hidden = lbf.hidden = len < 2;
    lbp.firstChild.className = 'fa-solid fa-chevron-' + (ar() ? 'right' : 'left');
    lbf.firstChild.className = 'fa-solid fa-chevron-' + (ar() ? 'left' : 'right');
    if (dirN && !reduce) lbi.animate([{ opacity: 0, transform: `translateX(${(ar() ? -1 : 1) * dirN * 40}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function openLB(i, thumb) {
    if (!G || !G.list.length) return;
    isLB = true; lbShow(i, 0); lb.classList.add('open'); document.body.style.overflow = 'hidden'; history.pushState({ lb: 1 }, '');
    if (thumb && !reduce) {
      const anim = () => {
        const a = thumb.getBoundingClientRect(), b = lbi.getBoundingClientRect(); if (!b.width) return;
        lbi.animate([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px,${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`, opacity: .5 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
      lbi.complete ? anim() : (lbi.onload = () => { lbi.onload = null; anim(); });
    }
  }
  function closeLB() {
    if (!isLB) return; isLB = false; lb.classList.remove('open'); document.body.style.overflow = '';
    if (G) slideTo(LB.i, true);
  }
  lbx.onclick = () => (history.state && history.state.lb) ? history.back() : closeLB();
  lbp.onclick = () => lbShow(LB.i - 1, -1); lbf.onclick = () => lbShow(LB.i + 1, 1);
  addEventListener('popstate', closeLB);
  addEventListener('keydown', e => {
    if (!isLB) return;
    if (e.key === 'Escape') lbx.onclick();
    const l = e.key === 'ArrowLeft', r = e.key === 'ArrowRight';
    if (l || r) { const nx = ar() ? l : r; lbShow(LB.i + (nx ? 1 : -1), nx ? 1 : -1); }
  });
  let lx = 0, ld = 0, lg = false;
  lbs.addEventListener('pointerdown', e => { lx = e.clientX; ld = 0; lg = true; });
  lbs.addEventListener('pointermove', e => { if (!lg) return; ld = e.clientX - lx; lbi.style.transition = 'none'; lbi.style.transform = `translateX(${ld * .6}px)`; });
  const lup = e => {
    if (!lg) return; lg = false; lbi.style.transition = ''; lbi.style.transform = '';
    if (Math.abs(ld) > 50) { const nx = ar() ? ld > 0 : ld < 0; lbShow(LB.i + (nx ? 1 : -1), nx ? 1 : -1); }
    else if (Math.abs(ld) < 6 && e.target === lbs) lbx.onclick();
  };
  lbs.addEventListener('pointerup', lup); lbs.addEventListener('pointercancel', lup);

  new MutationObserver(() => { inject(); injectGallery(); }).observe(pd, { childList: true });
  inject(); injectGallery();

  /* تطبيق نص المشروع الأول فوق الموجود في index.html */
  function applyP1() {
    if (typeof T === 'undefined' || typeof render !== 'function') return;
    T.ar.P[0] = P1.ar; T.en.P[0] = P1.en;
    T.ar.P = T.ar.P.slice(0, COUNT); T.en.P = T.en.P.slice(0, COUNT);   // شيل سوقنا ونظام المبيعات
    if (typeof PL !== 'undefined' && PL[0]) PL[0].live = P1.link;
    render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', applyP1); else applyP1();
})();

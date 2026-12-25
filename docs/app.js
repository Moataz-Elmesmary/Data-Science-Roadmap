/* Page logic: routes, steps, progress and library. Content lives in data.js, the moving points in field.js. No build step. */
{
  const D = window.ROADMAP, F = window.FIELD;
  const T = Object.fromEntries(D.topics.map(t => [t.id, t]));
  const $ = s => document.querySelector(s);
  const KIND = { v: ["Video", "فيديو"], c: ["Course", "كورس"], b: ["Book", "كتاب"], a: ["Article", "مقال"], x: ["Practice", "تمرين"], t: ["Tool", "أداة"] };
  const calm = matchMedia("(prefers-reduced-motion:reduce)");

  const S = {
    en: {
      skip: "Skip to the roadmap", name: "Moataz Elmesmary", navPick: "Routes", navRoute: "Roadmap", navLib: "Resources", lang: "عربي", langAria: "التبديل إلى العربية",
      h1a: "Data Science", h1b: "Roadmap 2027",
      lede: "Pick a job. Follow the steps. Start with the best free resource for each one, in English or Arabic.",
      start: "Choose a route", cont: "Continue: {t}", quizCta: "Not sure? Three questions", by: "Curated by",
      pickT: "What do you want to become?", steps: "{n} steps", mo: n => `about ${n} months`, wk: n => n + (n === 1 ? " week" : " weeks"),
      hours: "Hours a week", meta: "<b>{d}</b> of {n} steps done. At {h} hours a week you finish around <b>{m}</b>.", metaDone: "<b>You finished every step.</b>",
      all: "All steps", stage: "Stage {i}: {t}", step: "Step {i} of {n}", opt: "Can wait", skills: "You will be able to", first: "Start here", build: "Project", more: "{n} more resources",
      mark: "I finished this", marked: "Finished. Undo", nextS: "Next: {t}", check: "At this point",
      endT: "That is the whole route", endP: "Pick another route: every step you finished here already counts there.", endD: "You finished the whole route", other: "See the other routes", reset: "Reset my progress", sure: "Reset everything?",
      toast: "{t} finished", undo: "Undo",
      libT: "Every resource, one place", libL: "{r} resources across {t} topics, plus projects, competitions, interview prep and CV help.", search: "Search", ph_q: "Search: Spark, DAX, interview…",
      fAr: "Arabic", fFree: "Free only", fNew: "New in 2027", topic: "Topic", kit: "Career kit", none: "Nothing matches. Remove a filter or try another word.", ph: ["", "Foundations", "Core", "Advanced"],
      paid: "Paid", fresh: "New", ar: "Arabic",
      aTxt: "I keep this roadmap free and open source under the MIT licence. If it helped you, star it so it reaches someone who is just starting.",
      star: "Star on GitHub", video: "Roadmap video", suggest: "Suggest a resource", close: "Close",
      quiz: [
        ["What sounds most like you?", ["Turning numbers into decisions for a business", "Building systems that move and store data", "Maths, patterns and predictions", "Building products powered by AI"]],
        ["How do you feel about writing code?", ["As little as possible", "Happy to learn it", "I love it"]],
        ["How soon do you want to be applying?", ["In about half a year", "I can give it a year"]]
      ],
      fit: "Your best fit: {t}", second: "Close second: {t}", take: "Take this route", again: "Start over"
    },
    ar: {
      skip: "انتقل للخارطة", name: "معتز المسماري", navPick: "المسارات", navRoute: "الخارطة", navLib: "المصادر", lang: "English", langAria: "Switch to English",
      h1a: "خارطة طريق", h1b: "علم البيانات 2027",
      lede: "اختار الوظيفة، وامشي خطوة خطوة، وابدأ كل خطوة بأحسن مصدر مجاني ليها، بالعربي أو الإنجليزي.",
      start: "اختار مسار", cont: "كمّل: {t}", quizCta: "محتار؟ تلات أسئلة", by: "إعداد",
      pickT: "عايز تبقى إيه؟", steps: "{n} خطوة", mo: n => `حوالي ${n} ${n <= 10 ? "شهور" : "شهر"}`, wk: n => n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعين" : n <= 10 ? n + " أسابيع" : n + " أسبوع",
      hours: "ساعات في الأسبوع", meta: "خلصت <b>{d}</b> من {n} خطوة. بـ {h} ساعات في الأسبوع هتخلص تقريبًا في <b>{m}</b>.", metaDone: "<b>خلصت كل الخطوات.</b>",
      all: "كل الخطوات", stage: "المرحلة {i}: {t}", step: "خطوة {i} من {n}", opt: "ممكن تستنى", skills: "هتبقى تقدر", first: "ابدأ من هنا", build: "المشروع", more: "{n} مصدر كمان",
      mark: "خلصت الخطوة دي", marked: "خلصتها. تراجع", nextS: "اللي بعدها: {t}", check: "عند النقطة دي",
      endT: "ده المسار كله", endP: "شوف مسار تاني: كل خطوة خلصتها هنا محسوبة ليك هناك.", endD: "خلصت المسار كله", other: "شوف باقي المسارات", reset: "امسح تقدمي", sure: "تمسح كل حاجة؟",
      toast: "خلصت {t}", undo: "تراجع",
      libT: "كل المصادر في مكان واحد", libL: "{r} مصدر في {t} موضوع، ومعاهم مشاريع ومسابقات وتحضير للانترفيو والسي في.", search: "ابحث", ph_q: "ابحث: Spark، DAX، انترفيو…",
      fAr: "عربي", fFree: "المجاني بس", fNew: "جديد في 2027", topic: "الموضوع", kit: "عدّة الشغل", none: "مفيش نتايج. شيل فلتر أو جرّب كلمة تانية.", ph: ["", "الأساسيات", "المتوسط", "المتقدم"],
      paid: "مدفوع", fresh: "جديد", ar: "عربي",
      aTxt: "الخارطة مجانية ومفتوحة المصدر برخصة MIT. لو فادتك، اعملها Star عشان توصل لحد تاني لسه بيبدأ.",
      star: "Star على GitHub", video: "فيديو شرح الخارطة", suggest: "اقترح مصدر", close: "إغلاق",
      quiz: [
        ["إيه أقرب حاجة ليك؟", ["أحوّل الأرقام لقرارات تفيد الشغل", "أبني أنظمة بتنقل الداتا وتخزنها", "رياضيات وأنماط وتوقعات", "أبني منتجات شغالة بالـ AI"]],
        ["علاقتك بالكود إيه؟", ["أقل كود ممكن", "معنديش مانع أتعلمه", "بحبه"]],
        ["عايز تبدأ تقدّم على شغل إمتى؟", ["بعد حوالي نص سنة", "أقدر أديها سنة"]]
      ],
      fit: "أنسب مسار ليك: {t}", second: "وقريب منه: {t}", take: "اختار المسار ده", again: "من الأول"
    }
  };
  // points each quiz answer gives to a route
  const PTS = [
    [{ da: 3, bi: 2.5 }, { de: 3, bi: 1 }, { ds: 3, mle: 2.2 }, { aie: 3, mle: 2 }],
    [{ da: 1.5, bi: 2 }, { ds: 1, da: 1, bi: .5, de: .5 }, { de: 1.5, mle: 1.5, aie: 1.5, ds: .5 }],
    [{ da: 1.5, bi: 1, de: .5 }, { ds: 1, mle: 1, aie: 1, de: .5 }]
  ];

  const store = {
    get(k, d) { try { const v = localStorage.getItem("dsr26." + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("dsr26." + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  D.tracks.forEach(t => { t.route = t.stages.flatMap(s => s.ids); });
  let lang = store.get("lang", (navigator.language || "").toLowerCase().startsWith("ar") ? "ar" : "en");
  if (!S[lang]) lang = "en";
  let trackId = store.get("track", "da");
  if (!D.tracks.some(t => t.id === trackId)) trackId = "da";
  const done = new Set(store.get("done", []).filter(id => T[id])), skills = new Set(store.get("skills", []));
  let hours = store.get("hours", 10), cur = 0, libId = "python";
  const filt = { q: "", ar: false, free: false, fresh: false };

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tr = (k, v) => { let s = S[lang][k]; for (const x in v || {}) s = s.replace(`{${x}}`, v[x]); return s; };
  const ar = () => lang === "ar", L = () => ar() ? 1 : 0;
  const nm = o => ar() ? o.ar : o.en, desc = o => ar() ? o.dar : o.den;
  const track = id => D.tracks.find(t => t.id === (id || trackId));
  const has = (r, f) => (r[3] || "").split(" ").includes(f);
  const months = t => Math.round(t.route.reduce((s, id) => s + T[id].weeks, 0) / 4.33);
  const firstOpen = () => { const i = track().route.findIndex(id => !done.has(id)); return i < 0 ? track().route.length - 1 : i; };
  const OUT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  const TICK = '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 6L20 6"/></svg></i>';
  // change the page with a smooth cross-fade where the browser can
  const swap = f => { if (document.startViewTransition && !calm.matches) document.startViewTransition(f); else f(); };

  const kindOf = r => esc(KIND[r[0]][L()]);
  const list = rs => `<ul class="res">${rs.map(r => `<li><a href="${esc(r[2])}" target="_blank" rel="noopener"><b dir="auto">${esc(r[1])}</b><span>${[kindOf(r), has(r, "ar") && esc(tr("ar")), has(r, "p") && `<i class="pd">${esc(tr("paid"))}</i>`, has(r, "n") && `<i>${esc(tr("fresh"))}</i>`].filter(Boolean).join(ar() ? "، " : ", ")}</span></a></li>`).join("")}</ul>`;
  // one clear starting point: free, and in the reader's language when there is one
  const starter = t => { const one = f => t.res.find(r => f(r) && has(r, "s")) || t.res.find(r => f(r) && !has(r, "p")); return (ar() && one(r => has(r, "ar"))) || one(r => !has(r, "ar")) || t.res[0]; };

  /* ---------- text ---------- */
  function text() {
    const root = document.documentElement;
    root.lang = lang; root.dir = ar() ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = tr(e.dataset.i18n); });
    $("#lang").textContent = tr("lang"); $("#lang").setAttribute("aria-label", tr("langAria"));
    $("#q").placeholder = tr("ph_q");
    $("#libL").textContent = tr("libL", { r: [...D.topics, ...D.kit].reduce((s, t) => s + t.res.length, 0), t: D.topics.length });
    $("#hours").querySelectorAll("label").forEach(l => l.remove());
    $("#hours").insertAdjacentHTML("beforeend", [5, 10, 15, 20].map(h => `<label><input type="radio" name="hours" id="h${h}" value="${h}"${h === hours ? " checked" : ""}><span>${h}</span></label>`).join(""));
  }

  /* ---------- routes and steps ---------- */
  function tracks() {
    $("#tracks").innerHTML = D.tracks.map(t => `<button type="button" class="tr" data-t="${t.id}" aria-pressed="${t.id === trackId}"><b>${esc(nm(t))}</b><em>${esc(tr("mo")(months(t)))}</em><span>${esc(t.d[L()])}</span><small dir="auto">${esc(t.tools)}</small></button>`).join("");
  }
  function step(t, i, n) {
    const f = starter(t), rest = t.res.filter(x => x !== f), ok = done.has(t.id);
    return `<li class="step" id="s-${t.id}" data-i="${i}"><div class="bd">
      <p class="sm"><span>${esc(tr("step", { i: i + 1, n }))}</span><span>${esc(tr("wk")(t.weeks))}</span>${track().opt.includes(t.id) ? `<i>${esc(tr("opt"))}</i>` : ""}</p>
      <h4>${esc(nm(t))}</h4><p>${esc(desc(t))}</p>
      <h5>${esc(tr("skills"))}</h5><ul class="sk">${t.sk.map((s, k) => `<li><label><input type="checkbox" data-s="${t.id}.${k}"${ok || skills.has(t.id + "." + k) ? " checked" : ""}>${TICK}<span>${esc(s[L()])}</span></label></li>`).join("")}</ul>
      <a class="first" href="${esc(f[2])}" target="_blank" rel="noopener"><small>${esc(tr("first"))} (${kindOf(f)})</small><b dir="auto">${esc(f[1])}</b>${OUT}</a>
      <h5>${esc(tr("build"))}</h5><p>${esc(ar() ? t.bar : t.ben)}</p>
      <details><summary>${esc(tr("more", { n: rest.length }))}</summary>${list(rest)}</details>
      <div class="act" data-a="${t.id}"></div></div></li>`;
  }
  function steps() {
    const t = track(), n = t.route.length; let i = 0;
    $("#rT").textContent = nm(t); $("#rD").textContent = t.d[L()];
    $("#steps").innerHTML = t.stages.map((s, k) => `<li class="stage"><h3>${esc(tr("stage", { i: k + 1, t: nm(s) }))}</h3></li>${s.ids.map(id => step(T[id], i++, n)).join("")}<li class="ok-w"><p class="ok-t"><b>${esc(tr("check"))}</b>${esc(s.ok[L()])}</p></li>`).join("");
    els = [...document.querySelectorAll(".step")];
    $("#segs").innerHTML = t.route.map((id, j) => `<button type="button" tabindex="-1" data-j="${j}" style="flex-grow:${T[id].weeks + 1}" title="${esc(nm(T[id]))}" aria-label="${esc(nm(T[id]))}"><i></i></button>`).join("");
    progress();
  }
  function progress() {
    const t = track(), r = t.route, d = r.filter(id => done.has(id)).length, left = r.reduce((s, id) => s + (done.has(id) ? 0 : T[id].weeks), 0) * 10 / hours;
    const when = new Date(); when.setDate(when.getDate() + Math.round(left * 7));
    $("#rMeta").innerHTML = left ? tr("meta", { d, n: r.length, h: hours, m: new Intl.DateTimeFormat(ar() ? "ar-EG-u-nu-latn" : "en", { month: "long", year: "numeric" }).format(when) }) : tr("metaDone");
    r.forEach((id, j) => {
      const ok = done.has(id), a = $(`[data-a="${id}"]`), nx = r[j + 1];
      $("#segs").children[j].classList.toggle("ok", ok);
      a.innerHTML = `<button type="button" class="btn ${ok ? "on" : "main"}" data-d="${id}">${esc(tr(ok ? "marked" : "mark"))}</button>${nx ? `<button type="button" class="btn" data-j="${j + 1}">${esc(tr("nextS", { t: nm(T[nx]) }))}</button>` : ""}`;
      T[id].sk.forEach((_, k) => { $(`[data-s="${id}.${k}"]`).checked = ok || skills.has(id + "." + k); });
    });
    let j = 0;
    $("#allIn").innerHTML = t.stages.map((s, k) => `<h3>${esc(tr("stage", { i: k + 1, t: nm(s) }))}</h3>${s.ids.map(id => `<button type="button" data-j="${j++}" class="${done.has(id) ? "ok" : ""}"><span class="n">${done.has(id) ? "✓" : j}</span><span>${esc(nm(T[id]))}</span><small>${esc(tr("wk")(T[id].weeks))}</small></button>`).join("")}`).join("");
    $("#rEnd").innerHTML = `<div><h3>${esc(tr(left ? "endT" : "endD"))}</h3><p>${esc(tr("endP"))}</p><div class="ctas"><a class="btn main" href="#pick">${esc(tr("other"))}</a></div><button class="link" id="reset" type="button">${esc(tr("reset"))}</button></div>`;
    const st = $("#start"), go = d && left; st.textContent = go ? tr("cont", { t: nm(T[r[firstOpen()]]) }) : tr("start"); st.dataset.go = go ? 1 : "";
    bar();
  }
  function bar() {
    const r = track().route;
    $("#barN").textContent = nm(T[r[cur]]); $("#barP").textContent = `${cur + 1} / ${r.length}`;
    [...$("#segs").children].forEach((b, j) => { if (j === cur) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
  }
  const goStep = j => { const e = els[j]; if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - (small() ? $("#top").offsetHeight : $("#bar").getBoundingClientRect().height + $("#top").offsetHeight - 1), behavior: calm.matches || Math.abs(j - cur) > 3 ? "instant" : "smooth" }); };
  function setTrack(id) {
    swap(() => { trackId = id; store.set("track", id); cur = firstOpen(); tracks(); steps(); });
    F.warm(track(id).route); setTimeout(() => $("#route").scrollIntoView(), 30);
  }
  function setDone(id, v) {
    if (v) done.add(id); else { done.delete(id); T[id].sk.forEach((_, k) => skills.delete(id + "." + k)); }
    store.set("done", [...done]); store.set("skills", [...skills]);
    progress(); library();
  }
  function finish(id) {
    setDone(id, true); F.boom();
    toast(track().route.every(x => done.has(x)) ? tr("endD") : tr("toast", { t: nm(T[id]) }), () => setDone(id, false));
  }
  function toast(msg, undo) {
    const t = $("#toast"); t.textContent = msg;
    const b = document.createElement("button"); b.type = "button"; b.textContent = tr("undo"); b.onclick = () => { t.classList.remove("show"); undo(); }; t.append(b);
    t.classList.add("show"); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove("show"), 6000);
  }

  /* ---------- library ---------- */
  function library() {
    const sets = [...D.phases.map(p => [tr("ph")[p.id], D.topics.filter(t => t.phase === p.id)]), [tr("kit"), D.kit]];
    $("#index").innerHTML = sets.map(([h, ts]) => `<h3>${esc(h)}</h3>${ts.map(t => `<button type="button" data-l="${t.id}" class="${done.has(t.id) ? "ok" : ""}"${t.id === libId ? ' aria-current="true"' : ""}>${esc(nm(t))}</button>`).join("")}`).join("");
    $("#topicSel").innerHTML = sets.map(([h, ts]) => `<optgroup label="${esc(h)}">${ts.map(t => `<option value="${t.id}"${t.id === libId ? " selected" : ""}>${esc(nm(t))}</option>`).join("")}</optgroup>`).join("");
    shelf();
  }
  function shelf() {
    const words = filt.q.toLowerCase().split(/\s+/).filter(Boolean), active = words.length || filt.ar || filt.free || filt.fresh, wide = words.length > 0;
    const ok = t => r => !(filt.ar && !has(r, "ar")) && !(filt.free && has(r, "p")) && !(filt.fresh && !has(r, "n")) && words.every(w => `${r[1]} ${t.en} ${t.ar} ${KIND[r[0]].join(" ")}`.toLowerCase().includes(w));
    const all = [...D.topics, ...D.kit], one = all.find(t => t.id === libId), src = active && (wide || !one.res.some(ok(one))) ? all : [one];
    const hits = src.map(t => [t, t.res.filter(ok(t))]).filter(x => x[1].length);
    $("#library").classList.toggle("many", hits.length > 1);
    $("#shelf").innerHTML = hits.map(([t, rs]) => `<section class="shelf"><header><h3>${esc(nm(t))}</h3>${T[t.id] ? `<button type="button" class="btn${done.has(t.id) ? " on" : ""}" data-d="${t.id}">${esc(tr(done.has(t.id) ? "marked" : "mark"))}</button>` : ""}</header>${hits.length > 1 ? "" : `<p>${esc(desc(t))}</p>`}${list(rs)}</section>`).join("") || `<p class="none">${esc(tr("none"))}</p>`;
  }

  /* ---------- quiz ---------- */
  let ans = [];
  function quiz() {
    const q = S[lang].quiz, box = $("#qz"), i = ans.length;
    const head = `<button type="button" class="x" data-x aria-label="${esc(tr("close"))}">×</button><div class="pb"><i style="width:${i / q.length * 100}%"></i></div>`;
    if (i < q.length) box.innerHTML = `${head}<h2 id="qzT">${esc(q[i][0])}</h2>${q[i][1].map((o, k) => `<button type="button" class="opt" data-o="${k}">${esc(o)}</button>`).join("")}`;
    else {
      const sc = {}; ans.forEach((a, k) => { for (const t in PTS[k][a]) sc[t] = (sc[t] || 0) + PTS[k][a][t]; });
      const [a, b] = Object.keys(sc).sort((x, y) => sc[y] - sc[x]).map(track);
      box.innerHTML = `${head}<h2 id="qzT">${esc(tr("fit", { t: nm(a) }))}</h2><p>${esc(a.d[L()])}</p><p>${esc(a.stages.map(nm).join(ar() ? "، " : ", "))}. ${esc(tr("mo")(months(a)))}.</p><p>${esc(tr("second", { t: nm(b) }))}</p><div class="ctas"><button type="button" class="btn main" data-take="${a.id}">${esc(tr("take"))}</button><button type="button" class="btn" data-again>${esc(tr("again"))}</button></div>`;
    }
    const f = box.querySelector(".opt,.btn"); if (f) f.focus();
  }

  /* ---------- the points follow the page ---------- */
  let els = [], peek = null, tour = 0, busy = false;
  const TOUR = ["dl", "sql", "stats", "llm", "pipelines", "bi", "python", "ml"], small = () => innerWidth <= 900;
  const hero = $("#hero"), pick = $("#pick"), route = $("#route"), lib = $("#library"), about = $("#about"), rEnd = $("#rEnd");
  function place(mode, win) {
    const w = innerWidth, h = innerHeight, side = ar() ? -1 : 1, fit = (pw, ph) => Math.min(pw / (2.15 * h / 2), ph / (1.75 * h / 2));
    if (!small()) return F.view({ x: side * (mode === "pick" ? .54 : .52), y: mode === "hero" ? .02 : -.05, s: Math.min(.82, fit(w * (mode === "pick" || mode === "about" ? .38 : .43), h * .8)), dim: 1 });
    if (mode === "pick") return F.view({ x: 0, y: .1, s: fit(w * .95, h * .5), dim: .1 });
    // phones: the picture sits in the window above the step text and travels with it until it reaches the top
    const bar = mode === "step" ? $("#bar").offsetHeight : 0, slot = $("#top").offsetHeight + bar, room = h * (mode === "hero" ? .38 : .39) - (bar ? 48 : 0);
    const top = win === about ? win.getBoundingClientRect().top + slot : win ? Math.max(slot, win.getBoundingClientRect().top + (win === rEnd ? 0 : bar)) : slot;
    F.view({ x: 0, y: 1 - 2 * (top + room / 2) / h, s: fit(w * .9, room), dim: 1 });
  }
  function scene() {
    busy = false;
    const h = innerHeight, y = e => e.getBoundingClientRect(), p = y(pick), r = y(route), l = y(lib), a = y(about);
    $("#top").classList.toggle("solid", p.top < 60);
    let win = null, mode = "hero", shape = TOUR[tour % TOUR.length];
    if (a.top < h * .6) { mode = "about"; shape = "star"; win = about; }
    else if (r.top < h * .3) {
      mode = "step"; let k = -1; const at = h * (small() ? .75 : .55);
      els.forEach((e, i) => { if (y(e).top < at) k = i; });
      const last = y(rEnd).top < h * (small() ? .75 : .5); win = last ? rEnd : els[Math.max(0, k)];
      if (k >= 0 && k !== cur) { cur = k; bar(); }
      shape = last ? (track().route.every(id => done.has(id)) ? "party" : track().look) : track().route[Math.max(0, k)];
    } else if (p.top < h * .5) { mode = "pick"; shape = track(peek).look; }
    const covered = l.top <= 0 && l.bottom >= h;
    F.view({ on: !covered }); if (!covered) { place(mode, win); F.to(shape); }
    cap(mode === "hero" ? shape : null);
    const now = l.top < h / 2 && l.bottom > h / 2 ? "#library" : r.top < h / 2 && l.top >= h / 2 ? "#route" : p.top < h / 2 && r.top >= h / 2 ? "#pick" : "";
    document.querySelectorAll(".top nav a").forEach(x => x.classList.toggle("at", x.getAttribute("href") === now));
    inHero = mode === "hero";
  }
  let inHero = true, capNow;
  function cap(id) { const k = id + lang; if (!id || k === capNow) return; capNow = k; const s = document.createElement("span"); s.textContent = nm(T[id]); $("#cap").replaceChildren(s); }
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(scene); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
  new ResizeObserver(ask).observe(document.body); // also covers a stylesheet or font that arrives late
  setInterval(() => { if (inHero && !document.hidden && !calm.matches) { tour++; ask(); } }, 4200);

  /* ---------- events ---------- */
  $("#lang").onclick = () => swap(() => { lang = ar() ? "en" : "ar"; store.set("lang", lang); render(); });
  $("#start").onclick = e => { if (e.currentTarget.dataset.go) { e.preventDefault(); goStep(firstOpen()); } };
  const tk = $("#tracks");
  tk.onclick = e => { const b = e.target.closest("[data-t]"); if (b) { peek = null; setTrack(b.dataset.t); } };
  for (const ev of ["pointerover", "focusin"]) tk.addEventListener(ev, e => { const b = e.target.closest("[data-t]"); if (b && peek !== b.dataset.t) { peek = b.dataset.t; ask(); } });
  tk.addEventListener("pointerleave", () => { peek = null; ask(); });
  document.addEventListener("click", e => {
    const d = e.target.closest("[data-d]"), j = e.target.closest("[data-j]");
    if (d) { const id = d.dataset.d, box = d.closest("#shelf") ? "#shelf" : "#steps"; if (done.has(id)) setDone(id, false); else finish(id); const f = $(`${box} [data-d="${id}"]`); if (f) f.focus({ preventScroll: true }); }
    else if (j) { const p = $("#all"); if (p.matches(":popover-open")) p.hidePopover(); goStep(+j.dataset.j); }
    else if (e.target.id === "reset") reset(e.target);
    else if (!e.target.closest("a,button,input,label,summary,select,dialog,.bar,.band,.bd,.r-head,p,h1,h2,h3,img")) F.ripple(e.clientX, e.clientY);
  });
  let armed = 0;
  function reset(b) {
    if (!armed) { b.textContent = tr("sure"); armed = setTimeout(() => { armed = 0; b.textContent = tr("reset"); }, 3500); return; }
    clearTimeout(armed); armed = 0; done.clear(); skills.clear(); store.set("done", []); store.set("skills", []); progress(); library(); route.scrollIntoView();
  }
  $("#steps").addEventListener("change", e => {
    const k = e.target.dataset.s; if (!k) return;
    const id = k.split(".")[0], n = T[id].sk.length;
    if (done.has(id)) { T[id].sk.forEach((_, i) => skills.add(id + "." + i)); skills.delete(k); done.delete(id); store.set("done", [...done]); progress(); library(); }
    else if (e.target.checked) { skills.add(k); if (T[id].sk.every((_, i) => skills.has(id + "." + i))) finish(id); } else skills.delete(k);
    store.set("skills", [...skills]);
  });
  $("#hours").onchange = e => { hours = +e.target.value; store.set("hours", hours); progress(); };
  $("#index").onclick = e => { const b = e.target.closest("[data-l]"); if (b) { libId = b.dataset.l; filt.q = $("#q").value = ""; library(); $("#index [aria-current]").focus({ preventScroll: true }); if ($("#shelf").getBoundingClientRect().top < 0) $("#library .split").scrollIntoView(); } };
  $("#topicSel").onchange = e => { libId = e.target.value; filt.q = $("#q").value = ""; library(); };
  let qk = 0;
  $("#q").oninput = e => { clearTimeout(qk); qk = setTimeout(() => { filt.q = e.target.value.trim(); shelf(); }, 120); };
  [["ar", "ar"], ["free", "free"], ["new", "fresh"]].forEach(([id, k]) => { $("#f-" + id).onchange = e => { filt[k] = e.target.checked; shelf(); }; });
  addEventListener("keydown", e => { if (e.key === "/" && !e.target.closest("input,select,dialog")) { e.preventDefault(); lib.scrollIntoView(); $("#q").focus({ preventScroll: true }); } });
  for (const ev of ["pointerenter", "focus"]) $("#star").addEventListener(ev, () => F.boom());
  const dlg = $("#quiz");
  $("#quizOpen").onclick = () => { ans = []; dlg.showModal(); quiz(); };
  dlg.onclick = e => {
    const o = e.target.closest("[data-o]"), t = e.target.closest("[data-take]");
    if (e.target === dlg || e.target.closest("[data-x]")) dlg.close();
    else if (o) { ans.push(+o.dataset.o); quiz(); }
    else if (e.target.closest("[data-again]")) { ans = []; quiz(); }
    else if (t) { dlg.close(); setTrack(t.dataset.take); }
  };

  function render() { text(); tracks(); steps(); library(); ask(); }
  cur = firstOpen();
  render();
  // shapes with letters need the web font; the rest are prepared while the page is idle
  if (F.warm) (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => F.warm([...TOUR, ...D.tracks.map(t => t.look), ...track().route]));
}

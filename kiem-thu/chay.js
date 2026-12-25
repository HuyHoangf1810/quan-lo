/* Bộ kiểm thử của Quan Lộ. Chạy: node kiem-thu/chay.js [số seed mỗi nhóm, mặc định 40] [đường dẫn index.html]
   Mọi ngẫu nhiên đi qua một bộ sinh có seed, nên cùng seed thì ra đúng cùng một đời. Kết quả ghi vào BAO-CAO.md và ket-qua.json.
   Xem lại một đời: node kiem-thu/chay.js --seed <số> <lối chơi> <độ khó> */
const fs = require("fs"), ghiChac = (f, t) => { for (let i = 0; ; i++) try { return fs.writeFileSync(f, t); } catch (e) { if (i > 8) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250); } }, path = require("path"), { Worker, isMainThread, parentPort, workerData } = require("worker_threads");
const LOI = ["ngau", "kytri", "thanhliem", "quyenmuu", "cohoi"], KHO = ["thuan", "thuong", "siet", "loan"];
const MEO = ["toithieu", "chinha", "tham", "luonolai", "luonnhan", "luontuchoi"];   // tham: luôn chọn phương án nhiều điểm nhất; chinha: như tham, và dành mọi buổi tối cho nhà   // những cách chơi cố ý lặp để tìm chỗ khai thác

function mo(file) {
  const src = fs.readFileSync(file, "utf8").match(/<script>([\s\S]*)<\/script>/)[1];
  let S0 = 1; const goc = Math.random;
  Math.random = () => { S0 = S0 + 0x6D2B79F5 | 0; let t = Math.imul(S0 ^ S0 >>> 15, 1 | S0); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const G = new Function(src + ";return {" + "EVENTS byId newGame choose visibleChoices holdVote options decide ballotNeeded openBallot ballotCount ballotClose hearAnswers answer crisisActs fight hire setFocus advance TERM_FOCUS_OPTIONS titleOf mood FAC_OF fits seat BENCH evening mvOf canhVao gioiVao bcVao EVENINGS FACTIONS spoken deepen memoir ketOf ketText keNhiem canDo danhGia appoint CAREER_LADDER gates startWorld endQuarter TG BC GIOI HD openEvent equip songChu gioiGhi canhGhi hdGhi thucText ageOf doSide canStand RANKS PRIVATE scale seats BRANCHES lifelong NGUON TIN tinNay tinXm tinHoi tinLam diNghe gioiBao nguonGhi baMuoi viThe move blocked NATIONS luatMoi keoNguoi doNguoi dinhHuong duWhy DU_LUAN giaDoi giaTrang canPhieu VT_NGUON mocTen CARDS noChon tiengChu CAU GL_KY locGhi locTurn locSua locXem noiThang dangKhang ngoiLai nguoiXua held playCard lobby holdVote openVote stance pressTurn vtBao mocDat nhanThay VAN vanCua coChuyen guiThu coThu thuWhy moDat MO_DAT thucQuyen xuaNay ngheTre keDat giaoViec keChon ghe GHE QH tinNhiem qhVan qhSua csDung datTam chatVan THUE VUNG LAI thueDat vungDi vungRot vungSong laiGiup CS csTrinh csDon csXem csBo csToc csVi boThay boMoi boCua lobby CAUSES canCause openCause pushCause causeWhy".split(" ").map(n => `${n}: typeof ${n} === "undefined" ? undefined : ${n}`).join(",") + "}")();
  return { G, gieo: n => { S0 = Math.imul(n, 7919) + 13 | 0; }, dau: () => S0, dat: v => { S0 = v; }, goc };
}
const pick = a => a[Math.floor(Math.random() * a.length)];
const banChu = t => typeof t !== "string" || /\{[a-zA-Z0-9]+\}|undefined|NaN|\bnull\b|\[object/.test(t);

function chon(G, s, loi) {
  const V = G.visibleChoices(s); if (!V.length) throw Error("không có lựa chọn ở " + s.event);
  if (loi === "luonnhan") return V[0]; if (loi === "luontuchoi") return V[V.length - 1];
  if (loi === "ngau") return pick(V);
  const diem = c => { let v = 0; for (const p of [c, ...(c.roll ? [c.roll.win, c.roll.lose] : [])]) for (const x in p.fx || {}) v += p.fx[x] * (s.stats[x] < 45 ? 2 : 1); return v; };
  const W = V.filter(c => c.style === loi), X = W.length && Math.random() < 0.85 ? W : V;
  return X.slice().sort((a, b) => diem(b) - diem(a))[0];
}
/* Một bước của một đời; loi là lối chơi */
function buoc(G, s, loi) {
  if (s.phase === "event") {
    if (loi !== "luonolai" && s.time > 0) { const E = Object.keys(G.EVENINGS).filter(x => G.EVENINGS[x].ok(s)); if (E.length && (loi === "chinha" || s.nha.am < 55 && Math.random() < 0.5)) G.evening(s, pick(E)); while (loi !== "toithieu" && s.time > 0 && s.side[0]) G.doSide(s, s.side[0].id); }
    if (loi !== "luonolai" && loi !== "toithieu") { if (!s.cause && G.canCause(s) && Math.random() < 0.3) G.openCause(s, pick(Object.keys(G.CAUSES))); if (s.cause && !G.causeWhy(s) && Math.random() < 0.8) G.pushCause(s); if (s.vote) for (let i = 0; i < s.vote.members.length; i++) if (Math.random() < 0.5) G.lobby(s, i, pick(["probe", "talk", "deal", "no", "trang"])); if (s.press > 45 && Math.random() < 0.7) { const l = Object.keys(G.DU_LUAN).filter(x => !G.duWhy(s, x)); if (l.length) G.dinhHuong(s, pick(l)); } if (s.post.level && Math.random() < 0.12) G.doNguoi(s, G.seat(s, Math.floor(Math.random() * 8), s.rank).name); if (G.dangKhang(s) && Math.random() < 0.4) G.ngoiLai(s); if (Math.random() < 0.5) G.locSua(s); if (Math.random() < 0.15) G.locXem(s); }
    if (loi !== "luonolai" && loi !== "toithieu" && G.tinNay && s.tin) for (const x of [...G.tinNay(s)]) { const r = Math.random(); if (r < 0.3) G.tinXm(s, x.id); else if (r < 0.5) G.tinHoi(s, x.id); if (x.xm || r > 0.8) G.tinLam(s, x.id); }
    if (loi !== "toithieu" && G.diNghe && s.time > 0 && s.den.bao && Math.random() < 0.2) G.diNghe(s, pick(["nong", "tho", "buon", "chu"]));
    if (s.world && G.CS && !["luonolai", "toithieu"].includes(loi)) quocGiaDi(G, s);
    if (G.byId[s.event].vote) return G.holdVote(s, true); return G.choose(s, chon(G, s, loi));
  }
  if (s.phase === "review") { if (G.guiThu && !["luonolai", "toithieu", "ngau"].includes(loi)) G.guiThu(s); const o = G.options(s).filter(o => !o.why), u = o.filter(x => ["up", "leap"].includes(x.act)), n = o.filter(x => ["side", "coso"].includes(x.act)), c = loi === "luonolai" ? { act: "stay" } : u.length ? pick(u) : n.length && Math.random() < 0.15 ? pick(n) : { act: "stay" }; return c.act !== "stay" && G.ballotNeeded(s, c) ? G.openBallot(s, c) : G.decide(s, c); }
  if (s.phase === "ballot") { G.ballotCount(s); s.ballot.open = 9; return G.ballotClose(s); }
  if (s.phase === "hearing") { while (s.hear.done == null) G.answer(s, pick(G.hearAnswers(s))); return G.advance(s); }
  if (s.phase === "crisis") { while (!s.crisis.done) G.fight(s, pick(G.crisisActs(s))); return G.advance(s); }
  if (s.phase === "focus") { G.setFocus(s, pick(Object.keys(G.TERM_FOCUS_OPTIONS))); return G.advance(s); }
  if (s.phase === "keo") { G.keoNguoi(s, Math.floor(Math.random() * s.keoDs.length)); return G.advance(s); }
  if (s.phase === "recruit") { G.hire(s, pick(s.picks)); return G.advance(s); }
  G.advance(s);
}
/* Nước đi ở cấp quốc gia: chính sách, đôn đốc, đi xem, thay người */
function quocGiaDi(G, s) {
  const w = s.world, L = w.cs.filter(c => c.b === "lam"); if (G.keDat && w.ke) { if (!w.ke.chon && Math.random() < 0.3) G.keDat(s, pick(w.ke.ds).ten); if (Math.random() < 0.15) G.giaoViec(s); if (Math.random() < 0.12) G.ngheTre(s); } if (G.ghe) { if (G.ghe(s) === "tbt" && !w.tam) G.datTam(s, pick(["kt", "xh", "gd", "yt", "hc", "mt"])); for (const c of w.cs.filter(c => c.b === "trinh")) { if (Math.random() < 0.4) G.qhSua(s, c); if (Math.random() < 0.6) G.qhVan(s, c, pick(Object.keys(G.QH))); } for (const c of w.cs) if (c.cua === "cp" && Math.random() < 0.05) G.csDung(s, c); if (L.length && Math.random() < 0.3) G.chatVan(s, pick(L)); }
  for (let i = 0; i < 2 && w.moves; i++) { const r = Math.random();
    if (r > 0.94) G.thueDat(s, pick(Object.keys(G.THUE)), pick([0, 1, 2])); else if (r > 0.88) G.vungDi(s, pick(Object.keys(G.VUNG))); else if (r > 0.84) G.vungRot(s, pick(Object.keys(G.VUNG))); else if (r > 0.8) { const x = w.lai.filter(x => !x.giup)[0]; if (x) G.laiGiup(s, x.id); } else if (r < 0.4) { const k = pick(Object.keys(G.CS)); G.csTrinh(s, k); } else if (r < 0.6 && L.length) G.csDon(s, pick(L)); else if (r < 0.75 && L.length) G.csXem(s, pick(L)); else if (r < 0.8) { const n = G.boMoi(s); if (n.length) G.boThay(s, pick(Object.keys(w.bo)), pick(n)); } }
}
const moi = (G, kho) => G.newGame("Nguyễn An", pick(["thi", "coso", "ngoai"]), [], { goc: pick(["ruong", "giao", "cho", "gac"]), nguyen: pick(["chu", "nha", "ghe", "sach", "dau"]), me: pick(["bố", "mẹ"]), kho });

/* Đi hết một đời, vừa đi vừa soi */
function motDoi(T, seed, loi, kho) {
  const { G } = T, loiRa = new Set(), bao = (k, x) => loiRa.add(k + " | " + x); T.gieo(seed);
  const kl = {}; let luiTron = false, baoLuc = -9; const s = moi(G, kho), treo = {}, day = {}, kh = [], gap = new Set(), tq = {}; let k = 0, bcTreo = 0, cao = 0, dai = 0, luotCu = -1; const mat = new Set(), coVi = new Set(), lechB = [];
  while (s.phase !== "over" && k++ < 3000) {
    if (s.phase === "event") gap.add(s.event); if (s.phase === "crisis" && !s.crisis.done) kh.push(s.turn);
    const truoc = s.phase === "event" ? G.spoken(s, G.byId[s.event].text) : ""; if (truoc && banChu(truoc)) bao("chữ hỏng", s.event);
    const pTr = s.phase, bao2 = (s.lung && Object.values(s.lung).some(x => x >= 2)) || !!s.disc; if (bao2) baoLuc = s.turn; try { buoc(G, s, loi); if (s.phase === "notice" && pTr !== "notice" && s.notice) { kl[s.notice.kind] = 1; if (s.notice.kind === "lui" && s.turn - baoLuc > 2) luiTron = true; if (banChu(s.notice.vi || "")) bao("chữ hỏng", "thông báo"); } } catch (e) { bao("lỗi chạy", (s.event || s.phase) + ": " + e.message); break; }
    if (s.last && s.last.result && banChu(G.spoken(s, s.last.result))) bao("chữ hỏng", s.event + " kết quả");
    for (const x in s.stats) if (!(s.stats[x] >= 0 && s.stats[x] <= 100)) bao("chỉ số ngoài khoảng", x + "=" + s.stats[x]);
    for (const x in s.den.tang) if (!(s.den.tang[x] >= 0 && s.den.tang[x] <= 100)) bao("lòng tin ngoài khoảng", x);
    if (s.turn === luotCu) continue; luotCu = s.turn; dai++;
    for (const x of s.tin || []) if (banChu(x.t)) bao("chữ hỏng trong tin", x.t); for (const q in s.den.bao || {}) lechB.push(Math.abs(s.den.bao[q].v - s.den.tang[q]));
    for (const n of s.notes) if (banChu(n.t)) bao("tin hỏng", n.t.slice(0, 80)); if (s.notes.length > 10) bao("quá nhiều tin một lượt", String(s.notes.length));
    if (Object.values(s.stats).every(v => v >= 88)) cao++;
    if (s.post.level >= 2) {
      const ban = G.BENCH[s.rank].map((_, i) => G.seat(s, i, s.rank).name);
      for (const n in s.hd.ng) { const x = s.hd.ng[n], key = n + x.st; if (["tu", "doi", "giup"].includes(x.st) && ban.includes(n)) { treo[key] = (treo[key] || 0) + 1; if (treo[key] === 22) bao("nhân vật bị treo", `${n} (${x.st})`); } else for (const q of ["tu", "doi", "giup"]) delete treo[n + q]; }
      for (const q in s.phe.qh) { day[q] = s.phe.qh[q] <= -3 ? (day[q] || 0) + 1 : 0; if (day[q] === 15) bao("cặp cánh kẹt ở đáy", q); }
      for (const f in G.FACTIONS) if (s.canh && s.canh[f].dau && ban.length && !ban.includes(s.canh[f].dau) && s.canh.nghi < 0) bao("người đứng đầu không có ở bàn", s.canh[f].dau);
    }
    if (s.so) { if (s.so.length > 150) bao("sổ nhân quả quá dài", String(s.so.length)); const co = new Set(s.so.map(r => r.id)); for (const r of s.so) { if (r.vi.some(v => v >= r.id)) bao("nguyên nhân đến sau kết quả", r.ai); if (banChu(r.ai) || banChu(r.x) && r.x) bao("chữ hỏng trong sổ", r.ai + ": " + r.x); if (r.vi.some(v => !co.has(v))) mat.add(r.id); if (r.vi.length) coVi.add(r.id); } }
    if (s.bc) { bcTreo = s.bc.dang ? bcTreo + 1 : 0; if (bcTreo === 8) bao("biến cố không kết thúc", s.bc.dang.k); }
    if (kh.length >= 4 && kh[kh.length - 1] - kh[kh.length - 4] <= 16) bao("khủng hoảng dồn dập", "lượt " + s.turn);
    for (const c of s.cua || []) if (["ghe", "tuoi"].includes(c.k) && !c.lai && c.t === "ghế " + G.titleOf(s.post)) bao("cửa đã khép mà vẫn ngồi vào", c.t);
  }
  if (s.phase !== "over") bao("ván không kết thúc", s.phase + " " + s.event);
  else for (const t of [...G.memoir(s).paras, ...G.ketText(s), G.canDo(s), ...(G.keNhiem ? [G.keNhiem(s).ai, ...G.keNhiem(s).out.map(x => x.t)] : []), ...(G.baMuoi ? G.baMuoi(s).out : []), ...G.danhGia(s).map(x => x.t), ...(s.tg ? [G.songChu(s), ...Object.keys(G.GIOI).map(k => G.gioiGhi(s, k)), ...Object.keys(G.FACTIONS).map(f => G.canhGhi(s, f)), ...Object.keys(s.hd.ng).map(n => G.hdGhi(s, n))] : [])]) if (banChu(t) && t !== "") bao("chữ hỏng ở tổng kết", String(t).slice(0, 90));
  const nac = Math.max(...s.career.map(c => c.level)), K = s.phase === "over" && s.tg ? G.keNhiem(s) : null;
  return { seed, loi, kho, nac, ket: s.ending, luot: s.turn, loiRa: [...loiRa], gap: [...gap], cao: cao / Math.max(1, dai), kh: kh.length ? new Set(kh).size : 0, tg: s.tg && s.tg.k, bc: s.bc ? s.bc.xong.map(x => x.k) : [], st: s.stats, tang: s.den.tang, song: s.gioi && Object.fromEntries(Object.keys(s.gioi).map(k => [k, Math.round(s.gioi[k].song)])), ke: K && K.ai, di: K ? K.out.map(x => x.k) : [], dau: s.canh ? Object.keys(G.FACTIONS).map(f => s.canh[f].dau).join("/") : "", sua: s.canh ? s.phe.su.length : 0, doiDau: s.phe.su.filter(x => /lên đứng đầu/.test(x.t)).length, xet: s.places.filter(p => p.xet).length, vi: coVi.size, mat: mat.size, ng: s.nguon ? Object.fromEntries(Object.entries(s.nguon).map(([k, n]) => [k, [n.dung, n.sai]])) : {}, van: s.van ? s.van.k : [], kl, luiTron, kb: Math.round(JSON.stringify(s).length / 1024), lech: lechB.length ? lechB.reduce((a, b) => a + b, 0) / lechB.length : 0, xua: G.xuaNay ? Math.round(G.xuaNay(s)) : 0, lau: s.world ? s.turnInRank : 0, sn: s.world && s.world.ke && s.world.ke.chon ? s.world.ke.sn : 0, bm: s.world && G.baMuoi ? G.baMuoi(s).out.length : 0, ghe: s.world && G.ghe ? G.ghe(s) : "", ky: s.world && s.world.ky || 0, qh: s.world && s.world.cs ? s.world.cs.filter(c => c.phieu).map(c => c.phieu.t >= 50) : [], cp: s.world && s.world.cs ? s.world.cs.filter(c => c.cua === "cp").length : 0, lai: s.world && s.world.lai ? s.world.lai.map(x => x.st) : [], vlech: s.world && s.world.vung ? Object.values(s.world.vung).map(v => v.lech) : [], cs: s.world && s.world.cs ? s.world.cs.map(c => c.lo ? "lo" : c.b) : [] };
}

/* Lưu rồi mở lại ở giữa chừng: cùng seed thì phải ra đúng cùng một kết cục */
function luuMo(T, seed) {
  const { G } = T, di = cat => { T.gieo(seed); let s = moi(G, "thuan"), k = 0; while (s.phase !== "over" && k++ < 3000) { if (cat && k % 7 === 0) { const v = T.dau(); s = JSON.parse(JSON.stringify(s)); G.deepen(s); T.dat(v); } buoc(G, s, "ngau"); } return JSON.stringify([s.stats, s.ending, s.turn, s.den, s.fac, s.career.length, s.canh, s.gioi, s.bc]); };
  return di(false) === di(true) ? "" : `seed ${seed}: lưu và mở lại làm đổi kết cục`;
}
/* Ván lưu từ các bản cũ */
function vanCu(T, x, i) {
  const { G } = T; T.gieo(9000 + i); let s = JSON.parse(x.van), k = 0; const truoc = JSON.parse(x.van);
  try {
    G.deepen(s); for (const q of ["stats", "career", "log", "people", "places", "nha", "flags"]) if (JSON.stringify(s[q]) !== JSON.stringify(truoc[q]) && truoc[q] !== undefined) return `${x.ban}: nạp xong thì ${q} bị đổi`;
    while (s.phase !== "over" && k++ < 3000) { buoc(G, s, "ngau"); if (k % 5 === 0) s = JSON.parse(JSON.stringify(s)); }
    if (truoc.world && !truoc.world.moi && s.world && !s.flags.CA_DOI && s.turnInRank > 13) return `${x.ban}: nhiệm kỳ cũ kéo quá mười hai quý (${s.turnInRank})`;
    const chu = [...G.memoir(s).paras, ...G.ketText(s), G.canDo(s), ...G.keNhiem(s).out.map(q => q.t), ...(G.baMuoi ? G.baMuoi(s).out : [])].find(banChu); return s.phase !== "over" ? `${x.ban}: kẹt ở ${s.phase}` : chu ? `${x.ban}: chữ hỏng: ${String(chu).slice(0, 80)}` : "";
  } catch (e) { return `${x.ban} lượt ${truoc.turn}: ${e.message}`; }
}
/* Con đường sự nghiệp: người đủ mọi điều kiện, đúng tuổi, thì ở nấc nào cũng phải có ít nhất một lối lên */
function duongDi(T) {
  const { G } = T, out = []; let n = 0;
  for (const l of Object.keys(G.CAREER_LADDER).map(Number).filter(l => l >= 1 && l < 17)) for (const b of Object.keys(G.BRANCHES)) for (let w = 0; w < 3; w++) {
    if (!G.seats(l, b).length) continue; T.gieo(l * 100 + w); const s = moi(G, "thuong"); s.half += Math.max(0, Math.round((G.CAREER_LADDER[l].idealAgeRange[0] - 22) * 2)); G.appoint(s, { level: l, branch: b }); G.equip(s);
    Object.assign(s, { plan: 9, credit: 20, rating: 3, best: 3, grass: true, civil: 99, congress: true, disc: null, contest: null, entered: 22 }); s.term = 9; for (const k in s.stats) s.stats[k] = 96; s.patron = { id: "khai", bond: 90, level: 16 }; s.career.forEach(c => c.when = "2025"); n++;
    if (!G.options(s).some(o => ["up", "leap"].includes(o.act) && !o.why)) out.push(`nấc ${l}, nhánh ${b}: không có lối lên (${G.gates(s, l + 1 > 17 ? 17 : l + 1).filter(g => !g.ok).map(g => g.t).join("; ")})`);
  }
  return { n, out: [...new Set(out)] };
}
/* Lựa chọn nói gì thì làm đúng thế: dấu của từng chỉ số sau khi chọn phải khớp với dữ liệu, và khớp với phần "Vì sao" */
function dungLoi(T) {
  const { G } = T, out = [], boQua = []; let n = 0;
  for (const e of G.EVENTS) { if (e.vote) continue; e.choices.flatMap((c, i) => c.roll ? [[c, i, 1], [c, i, 0]] : [[c, i, -1]]).forEach(([c, i, may]) => {   // lựa chọn may rủi: ép cho thắng, rồi ép cho thua, và kiểm cả hai phía
    const phia = may < 0 ? null : may ? c.roll.win : c.roll.lose, ghi = { ...(c.fx || {}) }, ten = `${e.id} lựa chọn ${i + 1}${may < 0 ? "" : may ? " (được)" : " (hỏng)"}`; for (const k in (phia || {}).fx || {}) ghi[k] = (ghi[k] || 0) + phia.fx[k];
    T.gieo(i + 5); const s = moi(G, "thuong"); const lv = Math.max(1, (e.lv || [[0, 1, 5, 11, 17][e.ranks[0]]])[0]); s.half += 60; s.turn = 40; G.appoint(s, { level: lv, branch: ["gov", ...Object.keys(G.BRANCHES)].find(b => G.seats(lv, b).length) || "gov" }); G.equip(s); for (const k in s.stats) s.stats[k] = 50; s.den.chai = 0;
    s.nha.vc = "doan"; s.nha.cuoi = 2030; s.event = e.id; s.report = null; s.queue = []; s.phase = "event"; s.seen[e.id] = s.turn; if (e.phe) s.vu = { a: "dp", b: "nc", c: "kt", dau: "Vi Văn Tành", dau2: "Phạm Thị Nhàn", nguoi: "Nông Thị Thắm" };
    const cc = Object.assign({}, c, phia ? { roll: { ...c.roll, p: may } } : {}); if (phia) { if (banChu(G.spoken(s, phia.result)) && phia.result !== "") out.push(ten + ": chữ hỏng"); if (typeof c.roll.p === "number" && !(c.roll.p > 0 && c.roll.p < 1)) out.push(ten + ": xác suất vô lý"); }
    if (e.canh || e.gioi || (e.if || "").startsWith("bc")) {   // cảnh cần bối cảnh riêng: dựng đúng bối cảnh ấy
      s.post.kind = null; G.canhVao(s); G.gioiVao(s); G.bcVao(s); for (const k in s.stats) s.stats[k] = 50; for (const f in G.FACTIONS) s.canh[f].doan = e.canh ? 20 : 60; for (const k in G.GIOI) s.gioi[k].dot = e.gioi ? 6 : 0;
      if ((e.if || "").startsWith("bc")) s.bc.dang = { k: e.id.slice(3), nac: 1, at: s.turn, ct: null }; s.mv = G.mvOf(s, e) || null; if ((e.canh || e.gioi) && !s.mv) return out.push(e.id + ": không dựng được bối cảnh");
      if (banChu(G.spoken(s, e.text)) || banChu(G.spoken(s, c.text)) || banChu(G.spoken(s, c.result))) out.push(e.id + ": chữ hỏng");
    }
    try { G.choose(s, cc); } catch (x) { if (e.cs || e.xu || e.hk || e.vg || e.tin || e.hd || e.gd || e.mat || e.co || e.roi || e.nc || e.eg) return boQua.push(e.id); out.push(`${e.id} lựa chọn ${i + 1}: ${x.message}`); return; }
    n++; if (c.bc && s.bc.dang.ct !== c.bc) out.push(e.id + ": cách đỡ biến cố không được ghi nhận");
    for (const k in ghi) { const d = s.last.diff[k] || 0; if (Math.abs(ghi[k]) >= 3 && Math.sign(d) !== Math.sign(ghi[k])) out.push(`${ten}: ${k} ghi ${ghi[k]}, thực tế ${d}`); }
    if (c.suc && Math.sign(c.suc) < 0 && s.health > 100) out.push(e.id + " sức khỏe"); });
  }
  return { n, out, boQua };
}
/* Bước vào giai đoạn quốc gia */
function quocGia(T, seed) {
  const { G } = T, gap = new Set(), loi = LOI[seed % 5]; T.gieo(seed); const xong = e => ({ e, gap: [...gap] }), s = moi(G, "thuong"); s.half += 76; s.turn = 60; try { G.appoint(s, { level: 16, branch: pick(Object.keys(G.BRANCHES).filter(b => G.seats(16, b).length)) }); G.equip(s); for (const k in s.stats) s.stats[k] = 60; s.nha.meSinh = 1975;
    G.decide(s, { act: "up", to: 17, branch: pick(Object.keys(G.BRANCHES).filter(b => G.seats(17, b).length)), v: 0 }); let k = 0; if (!s.world) return xong(`seed ${seed}: không mở bàn cờ`); while (s.phase !== "over" && k++ < 1500) { if (s.phase === "event") { gap.add(s.event); if (banChu(G.spoken(s, G.byId[s.event].text))) return xong(`seed ${seed}: chữ hỏng ở ${s.event}`); } buoc(G, s, loi); } return xong(s.phase === "over" ? "" : `seed ${seed}: kẹt ${s.phase}`); } catch (e) { return xong(`seed ${seed}: ${e.message}`); }
}

/* Bốn lối ngân sách ở cấp quốc gia, cùng seed: không lối nào được áp đảo, và nợ phải có trần */
const NS = { nguyen: b => { for (const k in b) b[k] = 100; }, dohet: b => { for (const k in b) b[k] = 150; }, cathet: b => { for (const k in b) b[k] = 50; }, dan: b => Object.assign(b, { kt: 150, as: 150, tt: 100, qp: 50, ng: 50 }), thuecao: b => { for (const k in b) b[k] = 150; } };
function nganSach(T, seed, lo) {
  const { G } = T; T.gieo(seed); const s = moi(G, "thuong"); s.half += 76; s.turn = 60; let no = 0, k = 0;
  G.appoint(s, { level: 16, branch: "gov" }); G.equip(s); for (const x in s.stats) s.stats[x] = 60; G.decide(s, { act: "up", to: 17, branch: "gov", v: 0 });
  while (s.phase !== "over" && k++ < 1500) { NS[lo](s.world.budget); if (lo === "thuecao" && s.world.thue) for (const x in s.world.thue) s.world.thue[x] = 2; if (s.world.siet) for (const x in s.world.budget) s.world.budget[x] = Math.min(75, s.world.budget[x]); buoc(G, s, LOI[seed % 5]); no = Math.max(no, s.world.no ?? -s.world.fund); }
  return { lo, no, doi: !!s.flags.CA_DOI, ket: s.ending, st: s.stats };
}
/* Liên kết giữa các lớp: đổi đúng một thứ, cùng seed, rồi xem hệ quả có đi đúng đường không */
function lienKet(T) {
  const { G } = T, out = [], ok = (t, d, x) => out.push([t, !!d, x || ""]), tb = l => l.reduce((a, b) => a + b, 0) / l.length;
  const vao = (seed, b = "gov", v = 0) => { T.gieo(seed); const s = moi(G, "thuong"); s.half += 76; s.turn = 60; G.appoint(s, { level: 16, branch: "gov" }); G.equip(s); for (const k in s.stats) s.stats[k] = 65; G.decide(s, { act: "up", to: 17, branch: b, v }); s.post.v = v; while (s.phase !== "event" && s.phase !== "over") buoc(G, s, "thanhliem"); return s; };
  const luot = (s, n) => { for (let i = 0; i < n && s.phase !== "over"; i++) { const t = s.turn; let q = 0; while (s.phase !== "over" && s.turn === t && q++ < 30) { if (s.phase === "event" && !G.byId[s.event].vote) { const l = G.visibleChoices(s); G.choose(s, l[0]); } else buoc(G, s, "toithieu"); } } };
  const cap = (n, f, g) => { const a = [], b = []; for (let i = 1; i <= n; i++) { a.push(f(95000 + i)); b.push(g(95000 + i)); } return [tb(a), tb(b)]; };
  { const f = m => sd => { const s = vao(sd); s.world.thue.td = m; luot(s, 5); return (s.den.tang.nong + s.den.tang.tho) / 2; }, [a, b] = cap(40, f(1), f(2)); ok("tăng thuế tiêu dùng thì nông dân, người làm thuê bớt tin", b < a - 1, `${a.toFixed(1)} → ${b.toFixed(1)}`); }
  { const f = ten => sd => { const s = vao(sd); s.world.bo.as = { ten, moi: 0 }; s.world.moves = 2; s.world.pc = 60; G.csTrinh(s, "truong"); luot(s, 4); const c = s.world.cs.find(c => c.k === "truong"); return c ? c.that : 0; }, [a, b] = cap(40, f("Vi Quốc Bảo"), f("Cao Bá Thuận")); ok("người đứng đầu bộ giỏi thì việc chạy nhanh hơn", b > a * 1.2, `sau hai năm ${a.toFixed(0)}% → ${b.toFixed(0)}%`); }
  { const s = vao(95101); s.world.moves = 2; s.world.pc = 60; G.csTrinh(s, "bacsi"); const c = s.world.cs[0], a = G.csToc(s, c).tong; for (const k of ["nui", "bien"]) s.world.vung[k].nho.push({ t: "Trạm xá bỏ dở", nam: "2050", d: -4 }, { t: "Con đường bỏ dở", nam: "2052", d: -3 }); const b = G.csToc(s, c).tong; ok("vùng từng bị bỏ dở việc thì đón chính sách mới chậm hơn", b < a && /chưa tin/.test(G.csVi(s, c)), `${a.toFixed(1)} → ${b.toFixed(1)} mỗi nhịp; lời giải thích: ${G.csVi(s, c)}`); }
  { const s = vao(95102), a = G.thucQuyen(s).tong; s.world.xua = 85; const b = G.thucQuyen(s).tong; luot(s, 1); ok("lệch thời thì mất thực quyền dù vẫn còn ghế", b < a && s.world.moves <= 1, `thực quyền ${a} → ${b}, nước đi mỗi kỳ còn 1`); }
  { let p = [0, 0]; ["tiep", "dao"].forEach((ct, i) => { for (let n = 1; n <= 30; n++) { const s = vao(95200 + n); for (const t of ["Cầu Vó", "Trường Bãi", "Đập Phú Sa", "Chợ Mới"]) s.places.push({ name: t, state: "tot", when: "2050", at: 1, post: "x" }); s.world.ke.chon = s.world.ke.ds[0].ten; s.world.ke.ds[0].ct = ct; s.world.ke.sn = 80; s.ending = "tron"; p[i] += G.keNhiem(s).out.filter(x => x.k === "pha").length; } }); ok("chọn người kế nhiệm nào thì di sản giữ hay mất theo người ấy", p[1] > p[0] * 1.5, `việc bị phá trong 30 đời: ${p[0]} với người làm tiếp, ${p[1]} với người đảo ngược`); }
  { const s = vao(95301, "gov", 1); s.world.budget.kt = 150; luot(s, 1); const a = s.world.budget.kt; s.world.moves = 2; s.world.pc = 60; const b = s.world.bo.kt.ten; G.boThay(s, "kt", G.boMoi(s)[0]); ok("Chủ tịch nước không giữ ngân sách, không thay được người ở các bộ", G.ghe(s) === "ctn" && a === 100 && s.world.bo.kt.ten === b); }
  { const s = vao(95302, "staff"); s.world.moves = 2; s.world.pc = 60; G.csTrinh(s, "dien"); const ta = () => s.world.cs.filter(c => c.cua !== "cp"), a = ta().length; s.world.cs = []; G.csTrinh(s, "the"); ok("Chủ tịch Quốc hội chỉ trình được việc cần luật, và phải chờ bỏ phiếu", G.ghe(s) === "ctqh" && a === 0 && ta()[0].b === "trinh"); }
  { const di = (s, chu) => { for (let i = 0; i < 9 && s.phase !== "over"; i++) { if (chu) for (let n = 0; n < 4 && s.world.moves; n++) { const w = s.world, ids = Object.keys(w.nat), lam = (k, l) => { const id = l.find(x => !G.blocked(s, x, k)); if (id) G.move(s, id, k); return !!id; }, dong = ids.filter(x => w.nat[x].plot && w.nat[x].plot.step >= 3), gan = ids.slice().sort((a, b) => w.nat[b].rel - w.nat[a].rel);
      if (!(lam("chung", gan) || lam("press", dong) || lam("scout", dong) || lam("trade", gan) || lam("visit", gan.filter(x => w.nat[x].rel < 30)) || lam("pact", gan))) break; } luot(s, 1); } return s.world.stand; };
    const [a, b] = cap(160, sd => di(vao(sd), false), sd => di(vao(sd), true)); ok("làm theo bốn chân thì vị thế lên, bỏ mặc thì xuống", b >= a + 15 && b >= 48, `sau chín lượt: bỏ mặc còn ${a.toFixed(0)}, chủ động ngoại giao được ${b.toFixed(0)}`); }
  { const s = vao(95304), V = G.viThe(s); ok("mục Vị thế nói đúng con số đang kéo", V.dich === V.l.reduce((t, x) => t + x.v, 0) && V.l.every(x => x.cach && x.v >= 0 && x.v <= 25)); }
  // ---- PHẦN 3AA đến 3AF
  { let sai = 0, n = 0, dat = 0, hut = 0; for (let i = 1; i <= 30; i++) { const s = vao(95600 + i); let q = 0; while (s.phase !== "over" && q++ < 260 && s.turnInRank < 11) { const a = s.world.stand, t = s.turn; buoc(G, s, "kytri"); if (s.turn !== t && s.world && s.world.bao) { n++; const b = s.world.bao; if (b.c !== "k" && !/trước hết vì .+\.$/.test(b.t)) sai++; if (banChu(b.t)) sai++; } } if (s.world && s.world.moc) for (const m of s.world.moc.l) m.kq === "dat" ? dat++ : m.kq && hut++; } ok("báo chí quốc tế nêu đúng một nguyên nhân mỗi kỳ, mốc nhiệm kỳ có đạt có hụt", n > 100 && !sai && dat > 3 && hut > 3, `${n} dòng báo, ${dat} mốc đạt, ${hut} mốc hụt`); }
  const tinh = (seed, l = 11) => { T.gieo(seed); const s = moi(G, "thuong"); s.half += 60; s.turn = 60; G.appoint(s, { level: l, branch: "gov" }); G.equip(s); for (const k in s.stats) s.stats[k] = 65; s.queue = []; return s; };
  { const f = lam => sd => { const s = tinh(sd); s.press = 90; s.pressAt = s.turn; for (let i = 0; i < 2; i++) { s.turn++; G.pressTurn(s); s.pressAt = s.turn; if (lam) { s.time = 3; G.dinhHuong(s, "hop"); } } return s.queue.some(q => q.id === "dl_vo") ? 1 : 0; }, [a, b] = cap(30, f(false), f(true)); ok("dư luận từ 70 hai lượt liền không xử lý thì vỡ, họp báo thì không", a === 1 && b === 0, `vỡ ${a * 100}% và ${b * 100}%`); }
  { let no = 0, trang = 0, loi = ""; for (let i = 1; i <= 60; i++) { const s = tinh(95700 + i), e = G.EVENTS.find(e => e.vote && e.ranks.includes(s.rank)); s.event = e.id; s.phase = "event"; s.vote = G.openVote(s); const c = s.vote.members.map((m, j) => j).filter(j => G.seat(s, j).deal && G.stance(s, j) === -1); if (!c.length) continue; const j = c[0], q = { ...s.stats };
      if (i % 2) { G.lobby(s, j, "no"); no++; if (Object.keys(q).some(x => s.stats[x] < q[x])) loi = "ghi nợ mà mất ngay"; const d = s.debts[0]; if (!d || !s.queue.some(x => x.id === "no_den_han" && x.origin.no === d.id)) loi = "không có ngày đòi"; else { s.origin = s.queue.find(x => x.id === "no_den_han").origin; const t = G.noChon(s, G.byId.no_den_han.choices[0]).fx || {}; for (const x in d.fx) if (d.fx[x] < 0 && t[x] >= d.fx[x]) loi = "trả muộn mà không đắt hơn"; } }
      else { const a = G.canPhieu(s.vote); G.lobby(s, j, "trang"); trang++; if (!s.vote.members[j].trang || G.canPhieu(s.vote) >= a) loi = "bỏ trắng mà không đổi gì"; G.holdVote(s, true); if (s.last.votes.some(x => x.name === G.seat(s, j).name && x.k !== "blank")) loi = "đã xin bỏ trắng mà vẫn bỏ phiếu"; } }
    ok("ghi nợ thì có phiếu ngay và trả sau đắt hơn, phiếu trắng thì bớt số phiếu cần có", no > 5 && trang > 5 && !loi, loi || `${no} lần ghi nợ, ${trang} lần bỏ trắng`); }
  { let bai = 0, lo = 0, khong = 0, loi = ""; for (let i = 1; i <= 200; i++) { const s = tinh(95800 + i), t = G.seat(s, i % 8, s.rank).name, h = G.held(s).length; G.doNguoi(s, t); if (G.held(s).length > h) { bai++; if (!G.held(s).some(f => G.CARDS[f].on === t)) loi = "con bài không đúng người"; } else if (s.de[t]) lo++; else khong++; s.doTurn = -1; const h2 = G.held(s).length; G.doNguoi(s, t); if (G.held(s).length !== h2) loi = "dò một người hai lần ở cùng cấp"; } ok("cho người dò xét: có khi được bài, có khi lộ, có khi không có gì", bai > 20 && lo > 20 && khong > 20 && !loi, loi || `được ${bai}, lộ ${lo}, không có gì ${khong}`); }
  { const s = tinh(95901); s.crew = [["A", 80, "trung"], ["B", 30, "gioi"], ["C", 60, "nha"]].map(([name, loyal, kind]) => ({ name, loyal, kind, face: "nam", since: "2040", tu: 1 })); s.keoDs = s.crew.map(c => ({ ...c })); const e = G.EVENTS.find(e => e.tags[0] === "inspect" && e.ranks.includes(2) && !e.vote), co = !!G.nhanThay(s, e); G.keoNguoi(s, 0); const mot = s.crew.length === 1 && s.crew[0].keo; s.crew[0].loyal = 50; ok("kéo một người thì chỉ một người đi, và chỉ người một lòng mới nhận thay", mot && co && !G.nhanThay(s, e)); }
  // ---- PHẦN 3AG
  { let sai = "", n = 0, ke = 0; for (let i = 1; i <= 60; i++) { const s = tinh(96000 + i), e = G.EVENTS.find(e => e.vote && e.ranks.includes(s.rank)); s.skills = {}; s.hieu = []; G.openEvent(s, e.id); if (s.hl) { ke++; if (/\{|undefined/.test(s.hl.t)) sai = "lời kể hỏng"; } const j = s.vote.members.findIndex(m => !m.seen), m = s.vote.members[j]; G.lobby(s, j, "probe"); if (m.seen || m.cau == null || G.CAU[m.cau].v !== Math.sign(m.real)) sai = "câu nói sai ý, hoặc hiểu quá sớm"; const c = m.cau; G.holdVote(s, true); if (!s.hieu.includes(c) || !s.last.nghiem) sai = "họp xong mà không nghiệm ra"; n++;
      s.skills = { tamNhin: 3 }; s.hieu = []; G.openEvent(s, e.id); const t = s.vote.members.findIndex(m => !m.seen); G.lobby(s, t, "probe"); if (!s.vote.members[t].seen) sai = "tầm nhìn bậc 3 mà không đọc được"; } ok("hỏi dò chỉ được một câu, họp xong hoặc đủ tầm nhìn mới hiểu", !sai && ke > 30, sai || `${n} lần hỏi, ${ke} lần có người kể chuyện hành lang`); }
  { const e = G.EVENTS.find(e => e.ranks.includes(2) && !e.vote && !["family", "casual"].includes(e.tags[0]) && e.choices.some(c => !c.roll && (c.fx || {}).dan >= 8)), c = e.choices.find(c => !c.roll && (c.fx || {}).dan >= 8), f = kh => sd => { const s = tinh(sd); s.stats.dan = 40; s.event = e.id; s.phase = "event"; if (kh) s.khang = s.turn + 2; G.choose(s, c); return s.stats.dan - 40; }, [a, b] = cap(30, f(false), f(true)); ok("cấp dưới chờ hướng dẫn thì Dân tâm chỉ tăng một nửa", a > 0 && b > 0 && b < a * 0.7, `${a.toFixed(1)} → ${b.toFixed(1)}`); }
  // ---- PHẦN 3AH
  { let sai = ""; const e = G.EVENTS.find(e => e.ranks.includes(4) && !e.vote && !["family", "casual"].includes(e.tags[0])), lam = (sd, crew) => { const s = tinh(sd, 14); s.event = e.id; s.crew = crew ? [{ name: "Thử", kind: "gioi", loyal: 80, since: "2030", tu: s.turn }] : []; s.stats.dan = 60; s.stats.toan = 60; s.loc = []; let g = 0; while (!s.loc.length && g++ < 300) G.locGhi(s, { dan: 8 }); return s; };
    let thay = 0, im = 0; for (let i = 1; i <= 40; i++) { const a = lam(97000 + i, true), b = lam(97000 + i, false); if (!a.loc.length) { sai = "không có tin nào bị lọc"; break; } for (const s of [a, b]) { s.turn++; G.locTurn(s); } thay += a.loc[0].biet; im += b.loc[0].biet; const d = b.stats.dan; b.time = 3; G.locXem(b); if (!b.loc[0].biet) sai = "đi xem mà không thấy"; G.locSua(b); if (b.loc.length || b.stats.dan >= d || b.stats.dan < d - 8) sai = "báo cáo lại mà không đúng giá"; const v = a.stats.dan; a.turn = a.loc[0].due; G.locTurn(a); if (a.loc.length || a.stats.dan > v - 6) sai = "đến hạn mà không vỡ"; }
    ok("tin xấu bị lọc: có người nói thẳng thì biết trước, tự đi xem cũng biết", !sai && thay > 20 && im === 0, sai || `có người nói thẳng: biết ${thay}/40; không có ai: ${im}/40`); }
  { const s = vao(97101); s.crew = [{ name: "Thử", kind: "gioi", loyal: 70, since: "2030", tu: -99 }]; s.rank = 2; s.luat = 2; const e = G.byId.pt_doi_ghe; G.openEvent(s, e.id); const co = s.who === "Thử"; G.choose(s, e.choices[1]); const c = s.crew[0]; ok("hứa suông với phó tướng thì mất lòng, và có sổ riêng", co && c.loyal < 50 && s.phoGiu === "Thử" && s.queue.some(q => q.id === "pt_so_rieng"), `trung thành còn ${c.loyal}`); }
  { const s = tinh(97102), e = G.EVENTS.find(e => e.ranks.includes(2) && !e.vote && e.tags[0] === "inspect" && e.choices.length === 3 && !e.if); s.crew = []; s.event = e.id; s.phase = "event"; s.origin = null; s.stats.toan = 60; s.den.chai = 0; const c = G.visibleChoices(s).find(c => c.huu); if (c) G.choose(s, c); ok("người sắp hưu nhận thay: An toàn giảm nhẹ, tay chai thêm, có ngày gặp lại", !!c && s.stats.toan < 60 && s.stats.toan >= 53 && s.den.chai > 0 && s.queue.some(q => q.id === "hu_chia_tay"), c ? `An toàn 60 → ${s.stats.toan}, vết chai ${s.den.chai}` : "không có lựa chọn"); }
  { const s = tinh(97103); G.openEvent(s, "tm_dam_tang"); const w = s.who, v0 = (s.people[w] || { v: 0 }).v; G.choose(s, G.byId.tm_dam_tang.choices[0]); ok("ngồi lại ở đám tang thì đúng người ấy nhớ", !!w && s.people[w].v > v0, `${w}: ${v0} → ${(s.people[w] || {}).v}`); }
  { const f = (tieng, kho) => { const s = tinh(97104); s.kho = kho; s.tieng = tieng; return s; }, m = (tieng, kho) => /nói đỡ/.test(G.tiengChu(f(tieng, kho))); ok("ở mức thuận, người có tiếng là kín không được nhẹ tay, các lối khác và mức khác không đổi", m("quyenmuu", "thuan") && !m("thanhliem", "thuan") && !m("quyenmuu", "thuong") && G.scale(f("quyenmuu", "thuan"), "kte", -20) < G.scale(f("thanhliem", "thuan"), "kte", -20), ""); }
  { const l = G.EVENTS.filter(e => /^gl_/.test(e.id)); ok("gặp lại người năm xưa: không lựa chọn nào lợi hơn lựa chọn nào", l.length === 5 && l.every(e => G.GL_KY[e.id] && e.choices.every(c => !c.fx && !c.roll && !c.later)), `${l.length} cảnh`); }
  { const s = vao(95303, "party"); G.datTam(s, "yt"); G.datTam(s, "kt"); ok("Tổng Bí thư chỉ chọn được một trọng tâm mỗi nhiệm kỳ", s.world.tam === "yt"); }
  { let lo = 0, vi = 0; for (let n = 1; n <= 60; n++) { const s = vao(95400 + n); s.tre.push({ t: "Hồ sơ mẫu", nam: "2060", due: s.turn + 1, so: s.so.length ? s.so[s.so.length - 1].id : null, fx: { toan: -5 } }); luot(s, 2); if (s.treLo && s.treLo.t === "Hồ sơ mẫu") { lo++; const r = s.so.find(r => r.id === s.treLo.so); if (r && r.k === "giau") vi++; } } ok("số liệu sai đã ký thì về sau lộ ra, và ghi vào sổ nhân quả", lo > 50 && vi === lo, `${lo}/60 lần lộ, ${vi} lần có ghi`); }
  { let k = 0, dem = 0; for (const [b, v] of [["gov", 0], ["gov", 1], ["party", 0], ["staff", 0]]) for (let n = 1; n <= 20; n++) { const s = vao(95500 + n, b, v), w = s.world; dem++; if (!(w.moi === 1 && w.bo && w.vung && w.thue && w.ke && w.ke.ds.length === 3 && w.xua >= 0 && w.no === 0 && s.turnInRank === 1 && s.nguon && s.so)) k++; } ok("từ nấc 16 lên 17, cả bốn ghế vào việc với đủ dữ liệu", !k, `${dem} lần chuyển`); }
  return out;
}
/* Đi tìm sự kiện hiếm: bắt đầu sẵn ở nấc 13, 14 hoặc 17, chơi theo lối hay mở ra chuỗi dài */
function timHiem(T, seed) {
  const { G } = T, gap = new Set(), loi = ["cohoi", "quyenmuu", "cohoi", "ngau"][seed % 4], l = [13, 16, 14, 16, 16][seed % 5]; T.gieo(seed);
  const loiRa = [], s = moi(G, "thuan"); s.half += l === 16 ? 76 : 60; s.turn = 60; const nhanh = n => pick(Object.keys(G.BRANCHES).filter(b => G.seats(n, b).length));
  try { G.appoint(s, { level: l, branch: nhanh(l) }); G.equip(s); for (const k in s.stats) s.stats[k] = 72; if (seed % 3 === 0 && !s.nha.con) { s.nha.vc = "doan"; s.nha.cuoi = Math.floor(s.birth + 26); s.nha.con = { ten: "An", sinh: Math.floor(s.birth + 29) }; } if (l === 16) { G.decide(s, { act: "up", to: 17, branch: nhanh(17), v: 0 }); if (seed % 5 === 1) { s.flags.CA_DOI = true; s.health = 100; } } let k = 0; while (s.phase !== "over" && k++ < 1500) { if (s.phase === "event") gap.add(s.event); buoc(G, s, loi); } } catch (e) { loiRa.push(`lỗi chạy | ${s.event}: ${e.message}`); }
  return { seed, loi, kho: "bắt đầu muộn", gap: [...gap], loiRa, xuaL: s.flags.CA_DOI && s.world && G.xuaNay ? [G.xuaNay(s), G.thucQuyen(s).tong, s.turnInRank] : null };
}

if (!isMainThread) { const T = mo(workerData.file); parentPort.on("message", v => { let kq; if (v.k === "hiem" && v.n % 2) kq = timHiem(T, v.seed); else if (v.k === "doi" || v.k === "hiem") kq = motDoi(T, v.seed, v.loi, v.kho); else if (v.k === "lk") kq = lienKet(T); else if (v.k === "ns") kq = nganSach(T, v.seed, v.lo); else if (v.k === "luu") kq = luuMo(T, v.seed); else if (v.k === "cu") kq = vanCu(T, v.x, v.i); else if (v.k === "duong") kq = duongDi(T); else if (v.k === "dung") kq = dungLoi(T); else kq = quocGia(T, v.seed); parentPort.postMessage({ v, kq }); }); }
else (async () => {
  const a = process.argv.slice(2), goc = path.join(__dirname, "..", "index.html");
  if (a[0] === "--seed") { const T = mo(a[4] || goc); return console.log(JSON.stringify(motDoi(T, +a[1], a[2] || "ngau", a[3] || "thuong"), null, 1)); }
  const N = +a[0] || 40, file = a[1] ? path.resolve(a[1]) : goc, viec = [];
  LOI.forEach((l, i) => KHO.forEach((k, j) => { for (let n = 1; n <= N; n++) viec.push({ k: "doi", loi: l, kho: k, seed: i * 10000 + j * 1000 + n }); }));
  MEO.forEach((l, i) => { for (let n = 1; n <= N; n++) viec.push({ k: "doi", loi: l, kho: "thuong", seed: 60000 + i * 1000 + n }); });
  for (let n = 1; n <= 30; n++) viec.push({ k: "luu", seed: 70000 + n }); for (let n = 1; n <= 600; n++) viec.push({ k: "qg", seed: 80000 + n });
  viec.unshift({ k: "lk" }); for (const lo in NS) for (let n = 1; n <= 200; n++) viec.push({ k: "ns", lo, seed: 90000 + n });
  const cu = path.join(__dirname, "van-cu.json"); if (fs.existsSync(cu)) JSON.parse(fs.readFileSync(cu, "utf8")).forEach((x, i) => viec.push({ k: "cu", x, i })); viec.unshift({ k: "duong" }, { k: "dung" });
  const ids = [...fs.readFileSync(file, "utf8").matchAll(/^\{ id: "([a-z0-9_]+)"/gm)].map(m => m[1]), gapHet = new Set(); let them = 0;
  const lay = () => i < viec.length ? viec[i++] : them < 12000 && ids.some(x => !gapHet.has(x)) ? { k: "hiem", seed: 100001 + them, loi: LOI[them % 5], kho: "thuan", n: them++ } : null;   // hết phần chính mà còn sự kiện hiếm chưa gặp thì đi tìm tiếp
  const t0 = Date.now(), R = { doi: [], ns: [], hiem: [], luu: [], cu: [], qg: [] }, so = Math.min(8, Math.max(2, require("os").cpus().length - 4)); let i = 0;
  await Promise.all(Array.from({ length: so }, () => new Promise((xong, hong) => { const w = new Worker(__filename, { workerData: { file } }), dua = () => { const v = lay(); v ? w.postMessage(v) : (w.terminate(), xong()); }; w.on("error", hong); w.on("message", ({ v, kq }) => { if (kq && kq.gap) kq.gap.forEach(x => { if (v.k === "hiem" && !gapHet.has(x)) (R.lau = R.lau || []).push(`${x} (đời thứ ${v.n + 1})`); gapHet.add(x); }); Array.isArray(R[v.k]) ? R[v.k].push(kq) : R[v.k] = kq; dua(); }); dua(); })));
  baoCao(R, N, file, Date.now() - t0);
})();

function baoCao(R, N, file, ms) {
  const D = R.doi.sort((a, b) => a.seed - b.seed), dem = (l, f) => l.reduce((o, x) => { const k = f(x); o[k] = (o[k] || 0) + 1; return o; }, {}), pt = (l, f) => l.length ? Math.round(l.filter(f).length / l.length * 100) : 0, tb = (l, f) => (l.reduce((t, x) => t + f(x), 0) / Math.max(1, l.length)).toFixed(1);
  const loi = {}; for (const d of [...D, ...R.hiem]) for (const x of d.loiRa) { const [k, v] = x.split(" | "); (loi[k] = loi[k] || []).push(`seed ${d.seed} ${d.loi} ${d.kho}: ${v}`); }
  const src = fs.readFileSync(file, "utf8"), ids = [...src.matchAll(/^\{ id: "([a-z0-9_]+)"/gm)].map(m => m[1]), gap = new Set([...D, ...R.hiem, ...R.qg].flatMap(d => d.gap)), chua = ids.filter(x => !gap.has(x));
  const nhom = D.filter(d => LOI.includes(d.loi)), meo = D.filter(d => MEO.includes(d.loi)), P = [];
  const muc = (t, ok, x) => P.push({ t, ok, x });
  muc("Không có nhân vật bị treo", !loi["nhân vật bị treo"], (loi["nhân vật bị treo"] || []).slice(0, 3).join("; "));
  muc("Không có sự kiện không thể kích hoạt", chua.length === 0, chua.length ? `Chưa gặp ${chua.length}/${ids.length}: ${chua.slice(0, 40).join(", ")}` : `Cả ${ids.length} sự kiện đều đã tự xuất hiện (tính cả các đời bắt đầu sẵn ở nấc 13, 14, 17, hoặc đã được ở lại đến cuối đời)${R.hiem.length ? `; vài sự kiện hiếm cần thêm ${R.hiem.length} đời (seed 100001–${100000 + R.hiem.length}); đến sau cùng: ${(R.lau || []).slice(-4).join(", ")}` : ""}`);
  muc("Không có con đường sự nghiệp bị khóa vô lý", !R.duong.out.length, R.duong.out.slice(0, 6).join("; ") || `${R.duong.n} tổ hợp nấc và nhánh đều có lối lên`);
  const hon = m => { const p = l => pt(D.filter(d => d.loi === l && d.kho === m), d => d.nac === 17); return p("kytri") - p("quyenmuu"); };
  const kt = [...new Set(D.map(d => d.loi))].map(l => { const x = D.filter(d => d.loi === l && d.kho === "thuong"); return { l, p: pt(x, d => d.nac === 17), c: Math.max(...x.map(d => d.cao)) }; });
  muc("Không có chiến thuật khai thác chỉ số", kt.every(x => x.p <= 62) && kt.find(x => x.l === "kytri").p - kt.find(x => x.l === "quyenmuu").p <= 15 && KHO.every(m => hon(m) <= 20) && !D.some(d => d.cao > 0.3 && d.luot > 25), kt.map(x => `${x.l} ${x.p}%`).join(", ") + ` lên nấc 17 ở mức thường (tham là luôn chọn phương án nhiều điểm nhất, chinha là như thế và dành mọi buổi tối cho nhà); kỹ trị hơn quyền mưu ${KHO.map(m => hon(m)).join("/")} điểm ở bốn mức thuận/thường/siết/loạn; nhiều nhất ${Math.round(Math.max(...D.map(d => d.cao)) * 100)}% số lượt cả bốn chỉ số từ 88 trở lên`);
  const ns = Object.keys(NS).map(l => { const x = R.ns.filter(y => y.lo === l); return { l, p: pt(x, y => y.doi), no: Math.max(...x.map(y => y.no)), dan: tb(x, y => y.st.dan) }; }), nsMax = ns.slice().sort((a, b) => b.p - a.p);
  muc("Không lối ngân sách nào áp đảo, nợ có trần", nsMax[0].p - nsMax[1].p <= 10 && ns.every(x => x.no <= 260), ns.map(x => `${x.l}: ở lại cuối đời ${x.p}%, nợ cao nhất ${x.no}, Dân tâm ${x.dan}`).join("; "));
  muc("Không có khủng hoảng lặp vô hạn", !loi["khủng hoảng dồn dập"] && !loi["biến cố không kết thúc"], `Khủng hoảng ${tb(nhom, d => d.kh)} vụ mỗi đời, nhiều nhất ${Math.max(...D.map(d => d.kh))}; biến cố ${tb(nhom, d => d.bc.length)} mỗi đời, nhiều nhất ${Math.max(...D.map(d => d.bc.length))}. ${(loi["khủng hoảng dồn dập"] || []).slice(0, 3).join("; ")}`);
  const hc = R.cu.filter(Boolean); muc("Không mất dữ liệu lưu cũ", !hc.length && R.cu.length > 0, hc.slice(0, 4).join("; ") || `${R.cu.length} ván từ các bản cũ nạp được, giữ nguyên dữ liệu và chơi được đến hết`);
  const hl = R.luu.filter(Boolean); muc("Lưu giữa chừng rồi mở lại không đổi kết cục", !hl.length, hl.slice(0, 3).join("; ") || `${R.luu.length} seed`);
  const hq = R.qg.map(x => x.e).filter(Boolean); muc("Không có lỗi khi sang giai đoạn quốc gia", !hq.length, hq.slice(0, 3).join("; ") || `${R.qg.length} seed`);
  muc("Lựa chọn có tác động đúng như mô tả", !R.dung.out.length, R.dung.out.slice(0, 8).join("; ") || `${R.dung.n} lượt thử, lựa chọn có may rủi thì thử cả lúc được lẫn lúc hỏng${R.dung.boQua.length ? `; chưa thử được: ${R.dung.boQua.length}` : ", không bỏ sót lựa chọn nào"}`);
  const gapN = {}; for (const d of nhom) for (const x of d.gap) gapN[x] = (gapN[x] || 0) + 1; const hay = Object.entries(gapN).filter(x => !/^p_/.test(x[0])).sort((a, b) => b[1] - a[1]).map(x => [x[0], Math.round(x[1] / nhom.length * 100)]);
  const nhomVan = {}; for (const d of nhom.filter(d => d.kho === "thuong")) for (const x of d.van || []) (nhomVan[x] = nhomVan[x] || []).push(d.nac);
  const vanTb = Object.entries(nhomVan).map(([x, l]) => [x, l.reduce((a, b) => a + b, 0) / l.length]);
  muc("Mỗi đời một khác", hay[0][1] <= 65 && vanTb.length === 7 && Math.min(...vanTb.map(x => x[1])) >= 6, `sự kiện hay gặp nhất: ${hay.slice(0, 5).map(x => x.join(" ") + "%").join(", ")}; ${hay.filter(x => x[1] > 50).length} sự kiện có mặt ở hơn nửa số đời. Nấc cao nhất trung bình theo vận, mức thường: ${vanTb.map(x => `${x[0]} ${x[1].toFixed(1)}`).join(", ")}`);
  muc("Mức khó hơn thì khó hơn thật", (m => m.every((x, i) => !i || x < m[i - 1]))(KHO.map(m => +tb(nhom.filter(d => d.kho === m), d => d.nac))), KHO.map(m => `${m}: nấc trung bình ${tb(nhom.filter(d => d.kho === m), d => d.nac)}, lên 17 ${pt(nhom.filter(d => d.kho === m), d => d.nac === 17)}%`).join("; "));
  const lk = R.lk || [["không chạy được", false, ""]]; muc("Các lớp nối với nhau đúng nhân quả", lk.every(x => x[1]), lk.filter(x => !x[1]).map(x => `HỎNG: ${x[0]} (${x[2]})`).join("; ") || `${lk.length} phép thử, mỗi phép đổi đúng một thứ: ` + lk.map(x => x[0] + (x[2] ? ` (${x[2]})` : "")).join("; "));
  muc("Ván lưu không phình ra", Math.max(...D.map(d => d.kb)) <= 80, `trung bình ${tb(D, d => d.kb)} KB, lớn nhất ${Math.max(...D.map(d => d.kb))} KB, trần 80 KB (trình duyệt cho khoảng 5.000 KB)`);
  const viT = D.reduce((t, d) => t + d.vi, 0), matT = D.reduce((t, d) => t + d.mat, 0);
  muc("Hậu quả truy được về nguyên nhân", viT > 0 && matT / Math.max(1, viT) < 0.1, `${tb(D, d => d.vi)} hậu quả có nguyên nhân mỗi đời; ${(matT / Math.max(1, viT) * 100).toFixed(1)}% mất dấu gốc vì sổ đầy`);
  const ngT = {}; for (const d of D) for (const q in d.ng) { ngT[q] = ngT[q] || [0, 0]; ngT[q][0] += d.ng[q][0]; ngT[q][1] += d.ng[q][1]; }
  const ngP = Object.entries(ngT).map(([q, [a, b]]) => [q, Math.round(a / Math.max(1, a + b) * 100), a + b]);
  muc("Nguồn tin đáng tin khác nhau, không nguồn nào chắc chắn", ngP.length === 6 && ngP.every(x => x[2] > 50 && x[1] > 20 && x[1] < 98) && Math.max(...ngP.map(x => x[1])) - Math.min(...ngP.map(x => x[1])) >= 15, ngP.map(x => `${x[0]} đúng ${x[1]}%`).join(", ") + `; báo cáo về bốn giới lệch sự thật trung bình ${tb(D, d => d.lech)} điểm`);
  const cs = dem(D.flatMap(d => d.cs), x => x), csN = Object.values(cs).reduce((a, b) => a + b, 0);
  muc("Duyệt không đồng nghĩa với làm xong", csN > 0 && cs.xong / csN < 0.75 && cs.xong > 0 && cs.lo > 0 && cs.bo > 0, `${csN} chính sách được duyệt: ${pt(D.flatMap(d => d.cs), x => x === "xong")}% xong, ${pt(D.flatMap(d => d.cs), x => x === "lo")}% báo xong rồi lộ ra là chưa, ${pt(D.flatMap(d => d.cs), x => x === "bo")}% chết giữa chừng, còn lại dở dang khi hết ván`);
  const G4 = ["tt", "ctn", "tbt", "ctqh"].map(g => { const x = D.filter(d => d.ghe === g); return { g, n: x.length, ky2: pt(x, d => d.ky === 2), cs: tb(x, d => d.cs.length), xong: tb(x, d => d.cs.filter(c => c === "xong").length), doi: pt(x, d => ["bangiao", "quadoi"].includes(d.ket)) }; }), qh = D.flatMap(d => d.qh);
  muc("Bốn ghế đều chơi được và khác nhau; Quốc hội có thể bác", G4.every(x => x.n > 0) && qh.length > 0 && qh.some(x => x) && qh.some(x => !x), G4.map(x => `${x.g}: ${x.n} đời, ${x.ky2}% có nhiệm kỳ hai, ${x.xong}/${x.cs} chính sách xong, ${x.doi}% ở lại cuối đời, kết: ${Object.entries(dem(D.filter(d => d.ghe === x.g), d => d.ket)).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([q, n]) => q + " " + n).join(", ")}`).join("; ") + `; Quốc hội thông qua ${pt(qh, x => x)}% trong ${qh.length} lần bỏ phiếu`);
  const xL = R.hiem.filter(d => d.xuaL).map(d => d.xuaL), xK = D.filter(d => d.ghe);
  muc("Quyền lực cũ đi, không giữ được mãi", xK.length > 0 && Math.max(...xK.map(d => d.xua)) >= 55, `Lúc rời ghế quốc gia, độ lệch thời trung bình ${tb(xK, d => d.xua)}/100, cao nhất ${Math.max(...xK.map(d => d.xua))}; ở lại đến cuối đời (${xL.length} đời riêng): trung bình ${tb(xL, x => x[0])}, Quyền lực thực còn ${tb(xL, x => x[1])}/100, sống thêm ${tb(xL, x => x[2])} năm; người kế nhiệm kịp sẵn sàng ở ${pt(xK, d => d.sn >= 40)}% đời; ba mươi năm sau có ${tb(xK, d => d.bm)} dòng`);
  const khoN = nhom.filter(d => d.kho !== "thuan"); muc("Sai thì ngã thật, và có báo trước", khoN.some(d => d.kl.lui) && khoN.some(d => d.kl.canhcao) && khoN.some(d => d.kl.cachchuc) && !khoN.some(d => d.luiTron), KHO.map(m => { const l = nhom.filter(d => d.kho === m); return `${m}: ${pt(l, d => d.kl.khientrach)}% đời bị khiển trách, ${pt(l, d => d.kl.canhcao)}% cảnh cáo, ${pt(l, d => d.kl.lui)}% giáng chức, ${pt(l, d => d.kl.cachchuc)}% cách chức`; }).join("; "));
  const la = D.flatMap(d => d.lai), laD = dem(la, x => x), vl = D.filter(d => d.vlech.length);
  muc("Người bị bỏ lại có số phận riêng, không tự thành phe chống", la.length > 0 && ["dung", "di", "im"].every(k => laD[k] > 0) && vl.every(d => d.vlech.every(x => Math.abs(x) <= 16)), `${la.length} nhóm: ${Object.entries(laD).map(([k, n]) => `${{ cho: "đang chờ", nghe: "học nghề", dung: "đứng lại được", di: "bỏ đi", im: "im lặng" }[k]} ${Math.round(n / la.length * 100)}%`).join(", ")}`);
  const khac = Object.keys(loi).filter(k => !["nhân vật bị treo", "khủng hoảng dồn dập", "biến cố không kết thúc"].includes(k)); muc("Không có lỗi khác trong lúc chạy", !khac.length, khac.map(k => `${k} (${loi[k].length}): ${loi[k].slice(0, 2).join("; ")}`).join(" · "));
  const chu = nhom.map(d => [d.tg, d.dau, d.bc.join(","), d.di.join(","), d.ke].join("|"));
  const bang = LOI.map(l => `| ${l} | ${KHO.map(k => pt(nhom.filter(d => d.loi === l && d.kho === k), d => d.nac === 17) + "%").join(" | ")} | ${tb(nhom.filter(d => d.loi === l), d => d.nac)} |`).join("\n");
  const tgs = Object.keys(dem(nhom, d => d.tg)).map(k => { const x = nhom.filter(d => d.tg === k), L = x.filter(d => d.luot > 20); return `| ${k} | ${x.length} | ${pt(x, d => d.nac === 17)}% | ${tb(L, d => d.st.kte)} | ${["nong", "tho", "buon", "chu"].map(g => L.length && L[0].song ? tb(L, d => d.song[g]) : "-").join(" | ")} | ${Object.entries(dem(x.flatMap(d => d.bc), y => y)).sort((a, b) => b[1] - a[1]).slice(0, 3).map(y => y.join(" ")).join(", ")} |`; }).join("\n");
  const md = `# Báo cáo kiểm thử Quan Lộ\n\n${D.length} đời chơi trọn vẹn, ${N} seed mỗi nhóm, chạy trong ${Math.round(ms / 1000)} giây. Chạy lại: \`node kiem-thu/chay.js ${N}\`. Xem một đời: \`node kiem-thu/chay.js --seed <số> <lối> <độ khó>\`.\n\n| Kiểm tra | Kết quả | Ghi chú |\n|---|---|---|\n${P.map(p => `| ${p.t} | ${p.ok ? "ĐẠT" : "CHƯA ĐẠT"} | ${p.x || ""} |`).join("\n")}\n\n## Tỉ lệ lên nấc 17\n\n| Lối chơi | Thuận | Thường | Siết | Loạn | Nấc trung bình |\n|---|---|---|---|---|---|\n${bang}\n\n## Mỗi thế giới một khác\n\nSố kết cục khác nhau: ${new Set(chu).size}/${chu.length}. Đổi người đứng đầu cánh: ${tb(nhom, d => d.doiDau)} lần mỗi đời. Việc cũ được người đến sau xét lại: ${tb(nhom, d => d.xet)} mỗi đời.\n\n| Thế giới | Số đời | Lên 17 | Kinh tế | Nông dân | Làm thuê | Làm ăn | Có chữ | Biến cố hay gặp |\n|---|---|---|---|---|---|---|---|---|\n${tgs}\n\nDi sản sau khi rời ghế: ${JSON.stringify(dem(nhom.flatMap(d => d.di), x => x))}\n\nCách kết thúc: ${JSON.stringify(dem(nhom, d => d.ket))}\n\n## Seed đã dùng\n\n${LOI.map((l, i) => `- ${l}: ${KHO.map((k, j) => `${k} ${i * 10000 + j * 1000 + 1}–${i * 10000 + j * 1000 + N}`).join(", ")}`).join("\n")}\n${MEO.map((l, i) => `- ${l} (thường): ${60000 + i * 1000 + 1}–${60000 + i * 1000 + N}`).join("\n")}\n- lưu và mở lại: 70001–70030; giai đoạn quốc gia: 80001–80600; ngân sách: 90001–90200 cho cả năm lối\n`;
  if (path.resolve(file) === path.join(__dirname, "..", "index.html")) { ghiChac(path.join(__dirname, "BAO-CAO.md"), md); ghiChac(path.join(__dirname, "ket-qua.json"), JSON.stringify(D.map(({ gap, st, tang, song, ...x }) => x)).replace(/\},\{/g, "},\n{")); }
  console.log(md); process.exitCode = P.every(p => p.ok) ? 0 : 1;
}

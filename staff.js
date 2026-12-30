/* Akun staf & hak akses. Dimuat SEBELUM admin.js. Hak admin dibaca dari admins/{uid} */
const STAFF_DOMAIN = "@staf.bohulocamp.app";
const ROLE_PAGES = { kasir: ["orders", "payments", "tables", "chat"], waitress: ["antar", "orders", "tables", "chat"], dapur: ["station"], bar: ["station"] };
const ROLES = { kasir: "Kasir", waitress: "Waitress", dapur: "Dapur", bar: "Bar" };
let ME = { role: "", name: "" }, wantRole = "", meUnsub = null;
const can = (p) => ME.role === "admin" || (ROLE_PAGES[ME.role] || []).includes(p);
const homePage = () => (ME.role === "admin" ? "dashboard" : (ROLE_PAGES[ME.role] || ["orders"])[0]);
const isKitchen = () => ME.role === "dapur" || ME.role === "bar";
const portal = () => document.body.dataset.portal || "admin";

async function loginEmail(v) {
  if (portal() !== "admin") wantRole = $("#lRole").value;
  if (v.includes("@")) return v;
  const d = (await db.collection("logins").doc(v.toLowerCase()).get()).data();
  return d ? d.email : "tidak-ada" + STAFF_DOMAIN;
}

function cobaLagi(kode) {
  const d = document.createElement("div");
  d.style.cssText = "position:fixed;inset:0;z-index:999;display:grid;place-content:center;gap:12px;padding:24px;text-align:center;background:#fff;color:#222";
  d.innerHTML = `<b>Gagal memuat data akun</b><span>${kode === "resource-exhausted" ? "Kuota harian Firebase habis." : "Periksa koneksi internet."} Anda belum keluar.</span><button class="btn primary">Coba lagi</button>`;
  d.querySelector("button").onclick = () => location.reload();
  document.body.appendChild(d);
}

async function loadRole(user) {
  ME = { role: "", name: "" };
  if (meUnsub) { meUnsub(); meUnsub = null; }
  // baca hak akses; gagal baca (internet / kuota) BUKAN alasan mengeluarkan akun
  const baca = async (col) => {
    for (let i = 1; ; i++) {
      try { return (await db.collection(col).doc(user.uid).get({ source: "server" })).data(); }
      catch (e) {
        if (e.code === "permission-denied") return undefined;
        if (i >= 3) throw e;
        await new Promise((r) => setTimeout(r, i * 1500));
      }
    }
  };
  try {
    const adm = await baca("admins");
    if (adm && adm.active) ME = { role: "admin", name: "Admin", label: adm.username };
    else {
      const d = await baca("staff");
      if (d && d.active && ROLE_PAGES[d.role]) ME = { role: d.role, name: d.name, label: d.username + STAFF_DOMAIN };
    }
  } catch (e) {
    console.error(e);
    cobaLagi(e.code);
    return false;
  }
  let why = !ME.role ? "Akun tidak aktif atau belum diberi akses." : "";
  if (ME.role && wantRole && ME.role !== wantRole && ME.role !== "admin") why = "Akses yang dipilih tidak sesuai dengan akun ini.";
  wantRole = "";
  if (why) { await auth.signOut(); $("#loginErr").textContent = why; return false; }
  if ((ME.role === "admin") !== (portal() === "admin")) { location.replace(ME.role === "admin" ? "admin.html" : "staf.html"); return false; }
  // akun dinonaktifkan atau kata sandinya diganti admin: perangkat langsung dikeluarkan
  meUnsub = db.collection(ME.role === "admin" ? "admins" : "staff").doc(user.uid).onSnapshot((s) => { if (!s.metadata.fromCache && !(s.data() || {}).active) { meUnsub(); meUnsub = null; auth.signOut(); } }, () => {});
  document.body.dataset.role = ME.role;
  $$(".nav-item[data-page]").forEach((b) => { b.hidden = !can(b.dataset.page); });
  return true;
}

/* ---------- Dapur / Bar / Antar ---------- */
const stationOf = (item) => {
  const m = S.menu.find((x) => String(x.id) === String(item.id));
  const c = m && S.cats.find((x) => x.name === m.cat);
  return c && c.station === "bar" ? "bar" : "dapur";
};
const stationsOf = (o) => [...new Set((o.items || []).map(stationOf))];
const stationItems = (o, k) => (o.items || []).filter((i) => stationOf(i) === k);
const LABEL = { dapur: "Makanan", bar: "Minuman" };
const oldest = () => [...S.orders].reverse();
const stBtn = (o, k, to, label) => `<button class="btn primary sm" data-st="${to}" data-k="${k}" data-id="${o.id}">${label}</button>`;
const grid = (h, empty) => (h ? `<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">${h}</div>` : `<p class="muted">${empty}</p>`);

/* ---------- Kemajuan per menu ----------
   started = porsi yang sudah mulai dibuat, made = sudah siap, served = sudah diantar (per id menu).
   was     = jumlah sebelum diubah (hanya untuk label "Diubah"). */
const num = (m, id) => Number(m[id]) || 0;
const qtyOf = (o, id) => (o.items || []).reduce((a, i) => a + (String(i.id) === String(id) ? i.qty : 0), 0);

// Salinan kemajuan; yang belum tercatat (pesanan lama / status diubah admin) disimpulkan dari status
function progress(o) {
  const p = { started: { ...(o.started || {}) }, made: { ...(o.made || {}) }, served: { ...(o.served || {}) } };
  (o.items || []).forEach((i) => {
    const st = (o.st || {})[stationOf(i)];
    const served = st === "diantar" || o.status === "selesai";
    const made = served || st === "siap" || o.status === "siap";
    [["served", served], ["made", made], ["started", made || st === "masak"]].forEach(([key, on]) => {
      if (on && !(i.id in p[key])) p[key][i.id] = i.qty;
    });
  });
  return p;
}

// Baris pekerjaan yang masih harus dibuat di stasiun k
function todoLines(o, k) {
  const p = progress(o), cooking = (o.st || {})[k] === "masak";
  return stationItems(o, k).map((i) => {
    const made = num(p.made, i.id), rest = i.qty - made;
    if (rest <= 0) return null;
    const extra = i.qty - num(p.started, i.id), was = Number((o.was || {})[i.id]) || 0;
    let name = i.name, info = "", tag = "";
    if (made > 0) { tag = "TAMBAHAN "; info = `total ${i.qty}`; }
    else if (cooking && extra > 0) info = `tambahan +${extra}`;
    else if (!cooking && was && was !== i.qty) info = `diubah: ${was} → ${i.qty}`;
    return { id: i.id, qty: rest, name, info, tag };
  }).filter(Boolean);
}

// Porsi sudah siap tetapi belum diantar
function readyLines(o, k) {
  const p = progress(o);
  return stationItems(o, k).map((i) => ({ id: i.id, name: i.name, qty: Math.min(i.qty, num(p.made, i.id)) - num(p.served, i.id), info: "", tag: "" })).filter((l) => l.qty > 0);
}

// Porsi yang sudah mulai/selesai dibuat tetapi kemudian dikurangi: harus diketahui dapur/bar
function cancelLines(o, k) {
  if (o.status === "dibatalkan") return [];
  return Object.keys(o.started || {}).map((id) => {
    const n = num(o.started, id) - Math.max(qtyOf(o, id), num(o.served || {}, id)); // yang sudah diantar tidak perlu dibatalkan
    if (n <= 0 || stationOf({ id }) !== k) return null;
    const src = [...(o.items || []), ...(o.voids || [])].find((i) => String(i.id) === id);
    return { id, qty: n, name: src ? src.name : "Menu", left: qtyOf(o, id) };
  }).filter(Boolean);
}

const ticket = (o, k, lines, btn) => `<article class="card order"><div class="order-head"><div><b>${esc(o.mejaName)}</b><div class="muted sm">${esc(o.code)} · ${Math.max(0, Math.round((Date.now() - (toDate(o.createdAt) || new Date())) / 60000))} menit</div></div><span class="st">${LABEL[k]}</span></div>
  <ul class="order-items">${lines.map((l) => `<li><span>${l.tag ? `<b>${l.tag}</b>` : ""}${l.qty}x ${esc(l.name)}${l.info ? ` <b>(${l.info})</b>` : ""}</span></li>`).join("")}</ul>
  ${o.note ? `<div class="order-note">Catatan: ${esc(o.note)}</div>` : ""}<div class="order-foot"><span></span><div class="actions">${btn}</div></div></article>`;
const cancelCard = (o, k, lines) => `<article class="card order" style="border:2px solid #c0392b"><div class="order-head"><div><b>${esc(o.mejaName)}</b><div class="muted sm">${esc(o.code)}</div></div><span class="st" style="background:#c0392b;color:#fff">BATAL</span></div>
  <ul class="order-items">${lines.map((l) => `<li><span><b>BATAL ${l.qty}x</b> ${esc(l.name)} (sisa ${l.left})</span></li>`).join("")}</ul>
  <div class="order-foot"><span></span><div class="actions">${stBtn(o, k, "mengerti", "Mengerti")}</div></div></article>`;

function pgStation() {
  const k = ME.role;
  const cancels = oldest().map((o) => [o, cancelLines(o, k)]).filter(([, l]) => l.length);
  const list = oldest().filter((o) => ["baru", "diproses"].includes(o.status) && !["siap", "diantar"].includes((o.st || {})[k]) && todoLines(o, k).length);
  const sold = S.soldout || [];
  return `<p><button class="btn ghost sm" data-auto="1">Cetak otomatis: ${autoOn() ? "Aktif" : "Mati"}</button></p>`
    + grid(cancels.map(([o, l]) => cancelCard(o, k, l)).join("") + list.map((o) => ticket(o, k, todoLines(o, k), (o.st || {})[k] === "masak" ? stBtn(o, k, "siap", "Siap") : (stBtn(o, k, "masak", k === "bar" ? "Mulai buat" : "Mulai masak")) + `<button class="btn ghost sm" data-print="${o.id}">Cetak ulang</button>`)).join(""), "Tidak ada antrean.")
    + `<div class="card" style="padding:16px;margin-top:16px"><b>Stok menu</b>${S.menu.filter((m) => m.active !== false && stationOf(m) === k).map((m) => `<p style="display:flex;justify-content:space-between;margin:8px 0"><span>${esc(m.name)}</span><button class="btn ghost sm" data-sold="${esc(m.id)}">${sold.includes(m.id) ? "Habis (ketuk: tersedia)" : "Tandai habis"}</button></p>`).join("")}</div>`;
}

function pgAntar() {
  return grid(oldest().filter((o) => ["diproses", "siap"].includes(o.status)).flatMap((o) => stationsOf(o)
    .filter((k) => (o.st || {})[k] !== "diantar" && readyLines(o, k).length)
    .map((k) => ticket(o, k, readyLines(o, k), stBtn(o, k, "diantar", "Sudah diantar")))).join(""), "Belum ada yang siap diantar.");
}

// semua nama petugas yang ikut mengerjakan disimpan, dipisah koma ("Audan, Budi")
const addName = (list, name) => [...new Set([...String(list || "").split(", ").filter(Boolean), name])].join(", ");

async function setStation(id, k, to) {
  const ref = db.collection("orders").doc(id);
  await db.runTransaction(async (tx) => {
    const o = (await tx.get(ref)).data();
    if (!o || !(["baru", "diproses", "siap"].includes(o.status) || (to === "mengerti" && o.status === "selesai"))) throw new Error("Pesanan sudah berubah.");
    const p = progress(o), was = { ...(o.was || {}) };
    const data = { updatedAt: TS() };
    if (to === "mengerti") {
      cancelLines(o, k).forEach((l) => ["started", "made", "served"].forEach((key) => {
        if (!(l.id in p[key])) return;
        p[key][l.id] = Math.min(p[key][l.id], l.left);
        if (!p[key][l.id]) delete p[key][l.id];
      }));
      tx.update(ref, { ...data, ...p });
      return;
    }
    // diantar saat stasiun masih membuat tambahan: hanya catat porsi siap yang sudah diantar
    const partial = to === "diantar" && o.status !== "siap" && (o.st || {})[k] !== "siap";
    stationItems(o, k).forEach((i) => {
      if (partial) { p.served[i.id] = num(p.made, i.id); return; }
      p.started[i.id] = i.qty;
      if (to !== "masak") p.made[i.id] = i.qty;
      if (to === "diantar") p.served[i.id] = i.qty;
      delete was[i.id];
    });
    Object.assign(data, p, { was, crew: { ...(o.crew || {}), [ME.role]: addName((o.crew || {})[ME.role], ME.name) } });
    if (!partial) {
      const st = { ...(o.st || {}), [k]: to }, all = stationsOf(o);
      data.st = st;
      data.status = all.every((x) => st[x] === "diantar") ? "selesai" : all.every((x) => ["siap", "diantar"].includes(st[x])) ? "siap" : o.status === "siap" ? "siap" : "diproses";
    }
    tx.update(ref, data);
  });
  const o = S.orders.find((x) => x.id === id);
  if (o && to === "masak") extendSessionFor(o);
}

// bandingkan ISI item (id + jumlah), bukan urutan data dari server
const itemSig = (o, k) => stationItems(o, k).map((i) => `${i.id}:${i.qty}`).sort().join("|");

function announceRole(type, o, prev) {
  const meja = mejaOf(o);
  if (ME.role === "waitress") {
    if (!prev) return;
    const ready = stationsOf(o).filter((k) => (o.st || {})[k] === "siap" && (prev.st || {})[k] !== "siap");
    ready.forEach((k) => announce(`${LABEL[k]} ${meja} siap diantar`));
    // ditandai siap langsung dari halaman Pesanan
    if (!ready.length && o.status === "siap" && prev.status !== "siap") announce(`Pesanan ${meja} siap diantar`);
    return;
  }
  if (!stationItems(o, ME.role).length && !(prev && stationItems(prev, ME.role).length)) return;
  const live = (x) => ["baru", "diproses"].includes(x.status);
  if (live(o) && (prev ? ["menunggu_bayar", "verifikasi"].includes(prev.status) : type === "added")) announce(`Pesanan baru ${meja}`);
  else if (prev && o.status === "dibatalkan" && prev.status !== "dibatalkan") announce(`Pesanan ${meja} dibatalkan`);
  else if (prev && msOf(o.editedAt) && msOf(o.editedAt) !== msOf(prev.editedAt) && itemSig(o, ME.role) !== itemSig(prev, ME.role)) announce(`${meja} mengubah pesanan`);
}

setInterval(() => { if (typeof S !== "undefined" && (S.page === "station" || S.page === "antar")) renderPage(); }, 30000);

/* ---------- Akun staf (admin) ---------- */
const roleSelect = (v) => `<select name="role">${Object.entries(ROLES).map(([k, n]) => `<option value="${k}"${k === v ? " selected" : ""}>${n}</option>`).join("")}</select>`;
const inputs = (x) => field("Nama staf", `<input name="name" required maxlength="30" placeholder="Contoh: Budi" value="${esc(x.name || "")}">`)
  + field("Nama pengguna", `<input name="username" required pattern="[a-z0-9]{3,20}" placeholder="Contoh: kasir1" value="${esc(x.username || "")}">`)
  + field(x.username ? "Kata sandi baru" : "Kata sandi", `<input name="password" type="password" ${x.username ? "" : "required"} minlength="6" autocomplete="new-password" placeholder="${x.username ? "Kosongkan bila tetap" : "Minimal 6 karakter"}">`)
  + field("Akses", roleSelect(x.role));
let staffRows = {};

// Simpan akun baru atau perubahan. Ganti kata sandi = akun login baru, akun lama kehilangan akses.
async function saveStaff(f, uid) {
  const old = uid ? staffRows[uid] : null, name = f.name.trim(), username = f.username;
  const logins = db.collection("logins"), staff = db.collection("staff");
  const renamed = !old || old.username !== username;
  if (renamed && (await logins.doc(username).get()).exists) throw new Error("Nama pengguna sudah dipakai.");
  let id = uid, email = old && ((await logins.doc(old.username).get()).data() || {}).email;
  if (f.password) {
    const app2 = firebase.apps.find((a) => a.name === "staf") || firebase.initializeApp(firebaseConfig, "staf");
    await app2.auth().setPersistence(firebase.auth.Auth.Persistence.NONE);
    email = "u" + Date.now() + STAFF_DOMAIN;
    id = (await app2.auth().createUserWithEmailAndPassword(email, f.password)).user.uid;
    await app2.auth().signOut();
  }
  const b = db.batch();
  b.set(staff.doc(id), { name, username, role: f.role, active: old ? old.active : true, createdAt: TS() });
  b.set(logins.doc(username), { email, uid: id });
  if (old && id !== uid) b.delete(staff.doc(uid));
  if (old && renamed) b.delete(logins.doc(old.username));
  await b.commit();
}

function pgStaff() {
  (async () => {
    const s = await db.collection("staff").get();
    staffRows = {};
    for (const d of s.docs) {
      const x = (staffRows[d.id] = d.data());
      const l = db.collection("logins").doc(x.username); // akun dari Tahap 1
      if (!(await l.get()).exists) await l.set({ email: x.username + STAFF_DOMAIN, uid: d.id });
    }
    const el = $("#staffList");
    if (el) el.innerHTML = Object.entries(staffRows).map(([id, x]) => `<p style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin:8px 0"><span><b>${esc(x.username)}</b> · ${esc(x.name)} · ${esc(ROLES[x.role])}${x.active ? "" : " (nonaktif)"}</span><span><button class="btn ghost sm" data-edit="${id}">Edit</button> <button class="btn ghost sm" data-staff="${id}" data-on="${x.active ? 1 : 0}">${x.active ? "Nonaktifkan" : "Aktifkan"}</button></span></p>`).join("") || "Belum ada akun staf.";
  })().catch((e) => toast(errMsg(e)));
  return `<form class="card" id="staffForm" style="padding:16px;display:grid;gap:10px;max-width:480px">${inputs({})}<button class="btn primary" type="submit">Buat akun</button></form>
    <div class="card" id="staffList" style="padding:16px;margin-top:12px">Memuat...</div>
    <div class="card" style="padding:16px;margin-top:12px"><b>Kategori dikerjakan oleh</b>${S.cats.map((c) => `<p style="display:flex;justify-content:space-between;margin:8px 0"><span>${esc(c.name)}</span><select data-cat="${c.id}"><option value="dapur">Dapur</option><option value="bar"${c.station === "bar" ? " selected" : ""}>Bar</option></select></p>`).join("")}</div>`;
}

document.addEventListener("submit", async (e) => {
  if (e.target.id !== "staffForm" && e.target.id !== "staffEdit") return;
  e.preventDefault();
  const btn = $("button[type=submit]", e.target); btn.disabled = true;
  try {
    await saveStaff(Object.fromEntries(new FormData(e.target)), e.target.dataset.uid);
    closeModal(); toast("Akun disimpan."); renderPage();
  } catch (ex) { toast(errMsg(ex)); }
  btn.disabled = false;
});

document.addEventListener("change", (e) => {
  const c = e.target.dataset.cat;
  if (c) db.collection("categories").doc(c).update({ station: e.target.value }).catch((ex) => toast(errMsg(ex)));
});

document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-staff],[data-edit],[data-st],[data-sold]");
  if (!b) return;
  const d = b.dataset;
  try {
    if (d.edit) openModal({ title: "Edit akun staf", small: true, body: `<form id="staffEdit" data-uid="${d.edit}" style="display:grid;gap:10px">${inputs(staffRows[d.edit])}<button class="btn primary" type="submit">Simpan</button></form>` });
    else if (d.staff) { await db.collection("staff").doc(d.staff).update({ active: d.on !== "1" }); renderPage(); }
    else if (d.st) { b.disabled = true; await setStation(d.id, d.k, d.st); }
    else {
      const has = (S.soldout || []).includes(d.sold), F = firebase.firestore.FieldValue;
      await db.doc("settings/soldout").set({ ids: has ? F.arrayRemove(d.sold) : F.arrayUnion(d.sold) }, { merge: true });
    }
  } catch (ex) { b.disabled = false; toast(errMsg(ex)); }
});

/* ---------- Cetak otomatis Dapur / Bar ---------- */
const PAPER = { 58: "58 mm", 80: "80 mm", 105: "A6 (105 mm)" };
const paperSelect = (name, v) => `<select name="${name}">${Object.entries(PAPER).map(([k, n]) => `<option value="${k}"${Number(k) === (v || 58) ? " selected" : ""}>${n}</option>`).join("")}</select>`;
const autoOn = () => { try { return localStorage.getItem("sk_autoprint") !== "off"; } catch (e) { return true; } };

function printTicket(o, items, title) {
  const w = Number((S.settings || {})[ME.role + "Width"]) || 58;
  const fs = w === 105 ? 24 : w === 80 ? 17 : 13;
  printHtml(`<!doctype html><html lang="id"><head><meta charset="utf-8"><style>@page{size:${w}mm auto;margin:0}*{margin:0;padding:0;box-sizing:border-box}body{width:${w}mm;padding:${w === 105 ? 6 : 3}mm;font:${fs}px/1.4 Arial,sans-serif}h1{font-size:1.3em;line-height:1.25}p{border-top:1px dashed #000;margin-top:2mm;padding-top:2mm}</style></head><body>
    <h1>${ME.role.toUpperCase()} - ${title}</h1><h1>${esc(o.mejaName)}</h1><div>${esc(o.code)} · ${new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</div>
    <p>${items.map((i) => `<b>${i.qty}x ${esc(i.name)}</b>`).join("<br>")}</p>${o.note ? `<p>Catatan: ${esc(o.note)}</p>` : ""}<p>Petugas: ${esc(ME.name)}</p></body></html>`);
}

// catatan cetak disimpan di perangkat, supaya muat ulang halaman tidak mencetak ulang
function autoPrint() {
  if (typeof S === "undefined" || !isKitchen() || !S.ordersReady || !S.menu.length || !S.cats.length) return;
  const key = "sk_print_" + ME.role;
  let old = {}, seen = false; // seen: perangkat ini sudah pernah mencatat cetakan
  try { const raw = localStorage.getItem(key); seen = raw !== null; old = JSON.parse(raw) || {}; } catch (e) { /* diabaikan */ }
  const next = {}, jobs = [];
  S.orders.forEach((o) => {
    let r = old[o.id];
    const items = stationItems(o, ME.role), sig = itemSig(o, ME.role), live = ["baru", "diproses", "siap"].includes(o.status);
    if (o.status === "dibatalkan") {
      if (r && !r.batal) { jobs.push([o, r.items, "BATAL"]); r = { ...r, batal: true }; }
    } else if (live && (r ? r.sig !== sig : items.length)) {
      const age = Date.now() - (toDate(o.updatedAt || o.createdAt) || new Date());
      if (r) { // sudah pernah dicetak: cetak selisihnya saja
        const plus = items.map((i) => ({ name: `${i.name} (total ${i.qty})`, qty: i.qty - qtyOf(r, i.id) })).filter((i) => i.qty > 0);
        const minus = r.items.map((i) => ({ name: `${i.name} (sisa ${qtyOf(o, i.id)})`, qty: i.qty - qtyOf(o, i.id) })).filter((i) => i.qty > 0);
        jobs.push([o, plus, "TAMBAHAN"], [o, minus, "BATAL"]);
      } else if (o.status !== "siap" && !["siap", "diantar"].includes((o.st || {})[ME.role])) {
        if (age < 15 * 60000) jobs.push([o, todoLines(o, ME.role), "PESANAN"]);
        // perangkat sempat mati / offline: cetak yang belum disentuh (maks. 3 jam), selebihnya cukup diingatkan
        else if (seen && age < 3 * 3600000 && !(o.st || {})[ME.role]) jobs.push([o, todoLines(o, ME.role), "PESANAN TERTUNDA"]);
        else if (seen) toast(`Pesanan ${o.code} (${o.mejaName}) belum dicetak. Cek daftar pesanan.`);
      }
      r = { sig, items };
    }
    if (r) next[o.id] = r;
  });
  try { localStorage.setItem(key, JSON.stringify(next)); } catch (e) { return; }
  if (autoOn()) jobs.forEach((j) => { if (j[1].length) printTicket(...j); });
}
setInterval(autoPrint, 1500);

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-print],[data-auto]");
  if (!b) return;
  if (b.dataset.auto) { try { localStorage.setItem("sk_autoprint", autoOn() ? "off" : "on"); } catch (x) { /* diabaikan */ } renderPage(); return; }
  const o = S.orders.find((x) => x.id === b.dataset.print);
  if (o) printTicket(o, todoLines(o, ME.role), "CETAK ULANG");
});

/* ---------- Waitress: struk pelanggan + tiket Dapur / Bar dalam satu kali cetak ---------- */
function waitressSlips(o) {
  const html = receiptHtml(o);
  if (!["baru", "diproses", "siap", "selesai"].includes(o.status)) return html; // belum boleh ke dapur / sudah batal
  const jam = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  const tickets = ["dapur", "bar"].map((k) => {
    const items = stationItems(o, k);
    if (!items.length) return "";
    return `<section class="tk"><h1>${k.toUpperCase()} - PESANAN</h1><h1>${esc(o.mejaName)}</h1><div>${esc(o.code)} · ${jam}</div>
    <p>${items.map((i) => `<b>${i.qty}x ${esc(i.name)}</b>`).join("<br>")}</p>${o.note ? `<p>Catatan: ${esc(o.note)}</p>` : ""}<p>Petugas: ${esc(ME.name)}</p></section>`;
  }).join("");
  const css = ".tk{break-before:page;page-break-before:always;padding-top:3mm}.tk h1{font-size:1.3em;line-height:1.25}.tk p{border-top:1px dashed #000;margin-top:2mm;padding-top:2mm}";
  return html.replace("</style>", css + "</style>").replace("</body>", tickets + "</body>");
}

/* ---------- Setujui / Terima tunai lalu cetak struk lunas ---------- */
const printWait = new Map(); // id -> { bill, until }
const PAY_ACTS = ["pay-approve", "cash-accept", "bill-approve", "bill-cash"];
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (b && ME.role !== "waitress" && PAY_ACTS.includes(b.dataset.act)) printWait.set(b.dataset.id, { bill: b.dataset.act.startsWith("bill"), until: Date.now() + 120000 });
}, true);
// cetak hanya setelah status benar-benar lunas (dialog uang tunai yang dibatalkan tidak mencetak apa pun)
setInterval(() => {
  printWait.forEach((w, id) => {
    const x = (w.bill ? S.payments : S.orders).find((d) => d.id === id);
    if (x && x.payStatus === "lunas") { printWait.delete(id); printHtml(receiptHtml(w.bill ? billAsOrder(x) : x)); }
    else if (Date.now() > w.until) printWait.delete(id);
  });
}, 700);

/* ---------- Bayar langsung di kasir (Bayar Nanti yang belum diajukan pelanggan) ---------- */
const unpicked = new Set();
function unpaidGroups() {
  const g = {};
  oldest().forEach((o) => {
    if (["dibatalkan", "gagal", "kedaluwarsa", "menunggu_bayar", "verifikasi"].includes(o.status) || o.payStatus === "lunas" || o.payMethod || pendingBill(o.id)) return;
    (g[o.mejaId + "|" + (o.sessionId || "")] = g[o.mejaId + "|" + (o.sessionId || "")] || []).push(o);
  });
  return g;
}
const picked = (list) => list.filter((o) => !unpicked.has(o.id));
const sumOf = (list) => list.reduce((a, o) => a + (o.total || 0), 0);

function unpaidSection() {
  const cards = Object.entries(unpaidGroups()).map(([key, list]) => `<article class="card order"><div class="order-head"><div><b>${esc(list[0].mejaName || "-")}</b><div class="muted sm">${esc(list.map((o) => o.custName).filter(Boolean)[0] || "")}</div></div><span class="st">Belum dibayar</span></div>
    ${list.map((o) => `<label style="display:flex;gap:8px;margin:8px 0"><input type="checkbox" data-pick="${o.id}"${unpicked.has(o.id) ? "" : " checked"}><span style="flex:1"><b>${esc(o.code)}</b> · ${rupiah(o.total)}<br><small class="muted">${(o.items || []).map((i) => `${i.qty}x ${esc(i.name)}`).join(", ")}</small></span></label>`).join("")}
    <div class="order-foot" style="flex-wrap:wrap"><b>${rupiah(sumOf(picked(list)))}</b><div class="actions"><button class="btn primary sm" data-counter="cash" data-key="${esc(key)}">Terima tunai &amp; cetak</button><button class="btn ghost sm" data-counter="transfer" data-key="${esc(key)}">QRIS/Transfer diterima &amp; cetak</button></div></div></article>`).join("");
  return cards ? `<h3 style="margin:0 0 10px">Belum dibayar</h3><div class="orders" style="margin-bottom:18px">${cards}</div>` : "";
}

async function payAtCounter(list, method, total, given) {
  const ref = db.collection("payments").doc(), o0 = list[0];
  const data = {
    code: "BYR-" + String(Date.now()).slice(-6), mejaId: o0.mejaId, mejaName: o0.mejaName || "", sessionId: o0.sessionId || "",
    custName: o0.custName || "", orderIds: list.map((o) => o.id), lines: list.map((o) => ({ code: o.code, total: o.total })), total,
    payMethod: method, status: "lunas", payStatus: "lunas", paidBy: ME.name, ...(given ? { cashGiven: given, change: given - total } : {})
  };
  await db.runTransaction(async (tx) => {
    const refs = list.map((o) => db.collection("orders").doc(o.id));
    let fresh = 0;
    for (const r of refs) {
      const x = (await tx.get(r)).data();
      if (!x || x.payStatus === "lunas" || ["dibatalkan", "gagal", "kedaluwarsa"].includes(x.status) || pendingBill(r.id)) throw new Error("Tagihan sudah berubah. Periksa lagi.");
      fresh += x.total || 0;
    }
    if (fresh !== total) throw new Error("Total sudah berubah. Periksa lagi.");
    tx.set(ref, { ...data, createdAt: TS(), paidAt: TS() });
    refs.forEach((r) => tx.update(r, { payStatus: "lunas", paidAt: TS(), paidBy: ME.name, updatedAt: TS() }));
  });
  await extendSessionFor(o0);
  printHtml(receiptHtml(billAsOrder({ ...data, id: ref.id, createdAt: firebase.firestore.Timestamp.now() })));
  toast(given ? `Lunas. Kembalian ${rupiah(given - total)}.` : "Pembayaran lunas.");
}

document.addEventListener("change", (e) => {
  const id = e.target.dataset.pick;
  if (!id) return;
  if (e.target.checked) unpicked.delete(id); else unpicked.add(id);
  renderPage();
});

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-counter]");
  if (!b) return;
  const list = picked(unpaidGroups()[b.dataset.key] || []), total = sumOf(list), cash = b.dataset.counter === "cash";
  if (!list.length) { toast("Pilih minimal satu pesanan."); return; }
  openModal({
    title: cash ? "Terima tunai" : "QRIS/Transfer", small: true,
    body: `<form id="counterForm" style="display:grid;gap:10px"><p>${esc(list[0].mejaName || "-")} · <b>${rupiah(total)}</b></p>
      ${cash ? field("Uang diterima", `<input name="given" type="number" min="${total}" placeholder="Kosongkan bila uang pas">`) : "<p>Pastikan uang sudah masuk ke rekening/QRIS kedai.</p>"}
      <button class="btn primary" type="submit">Terima &amp; cetak</button></form>`,
    mount(root) {
      $("#counterForm", root).addEventListener("submit", async (ev) => {
        ev.preventDefault();
        const btn = $("button[type=submit]", ev.target);
        btn.disabled = true;
        const given = Number(new FormData(ev.target).get("given")) || 0;
        try { await payAtCounter(list, b.dataset.counter, total, given); closeModal(); }
        catch (ex) { toast(ex.code ? errMsg(ex) : ex.message); btn.disabled = false; }
      });
    }
  });
});

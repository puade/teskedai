/* ==========================
   Outletmu - app.js
   ========================== */

/* ---------- Ikon (SVG inline, tanpa emoji) ---------- */
const ICONS = {
  logo: '<svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" fill="#127a50"/><path d="M10 26c6-12 22-14 28-6-8-2-16 0-20 8-3 5-6 4-8-2z" fill="#fff"/><path d="M14 33c8 5 19 3 24-7" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  utensils: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v7a2 2 0 0 0 2 2v9"/><path d="M10 3v7a2 2 0 0 1-2 2"/><path d="M8 3v5"/><path d="M17 21V3c-2.5 1.5-3.5 4.5-3.5 8 0 1.5 1 2 2 2h1.5"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="16.5" cy="19.5" r="1.4"/></svg>',
  "arrow-right": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  star: '<svg viewBox="0 0 24 24" stroke-width="1.5" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  coffee: '<svg class="ph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/></svg>',
  empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8.5 11h5"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  feedback: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v4M12 14h.01"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3v3M12 3v3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m21 16-5-5-8 8"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
};
const icon = (n) => ICONS[n] || "";
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    if (!el.dataset.done) { el.innerHTML = icon(el.dataset.icon); el.dataset.done = "1"; }
  });
}

/* ---------- Util ---------- */
const $ = (s) => document.querySelector(s);
const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const findItem = (id) => MENU.find((x) => String(x.id) === String(id));
const SOLD = new Set(); // id menu yang stoknya habis (settings/soldout)
const isSold = (id) => SOLD.has(String(id));
function setSold(ids) { SOLD.clear(); (ids || []).forEach((id) => SOLD.add(String(id))); }
// buang menu yang sudah tidak ada / habis dari keranjang; mengembalikan nama menu yang habis
function cleanCart() {
  const habis = [];
  Object.keys(state.cart).forEach((id) => {
    const m = findItem(id);
    if (m && isSold(id)) habis.push(m.name);
    if (!m || isSold(id)) delete state.cart[id];
  });
  saveCart();
  return habis;
}

/* ---------- State ---------- */
let dataReady = typeof db === "undefined"; // true setelah menu asli dari server diterima
const state = {
  cat: "Semua",
  q: "",
  showAll: false,
  payMethod: "transfer",
  choosing: false, // true setelah "Pesan Sekarang" pada mode pelanggan memilih (Bayar Sekarang / Bayar Nanti)
  note: "",        // catatan disimpan agar tidak hilang saat panel keranjang digambar ulang
  name: loadName(),
  cart: loadCart()
};
function loadName() {
  try { return cleanName(localStorage.getItem("outletmu_name") || ""); } catch (e) { return ""; }
}
function cleanName(v) { return String(v || "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 30); }
// nama tamu yang bergabung: terkunci sesuai nama saat minta gabung (lihat join.js)
function lockedName() { return typeof Gabung !== "undefined" ? Gabung.lockedName() : ""; }
function saveName() { try { localStorage.setItem("outletmu_name", state.name); } catch (e) { /* diabaikan */ } }
function loadCart() {
  try { return JSON.parse(localStorage.getItem("outletmu_cart")) || {}; } catch (e) { return {}; }
}
function saveCart() {
  try { localStorage.setItem("outletmu_cart", JSON.stringify(state.cart)); } catch (e) {}
}

/* ---------- Render: outlet info ---------- */
function renderOutlet() {
  // Brand di header: logo (opsional) + nama brand (opsional)
  const bn = $("#brandName"), lg = $("#brandLogo");
  bn.textContent = OUTLET.brandName || "";
  bn.hidden = !OUTLET.brandName;
  lg.onerror = () => { lg.hidden = true; };
  if (OUTLET.logo) { lg.src = OUTLET.logo; lg.hidden = false; } else { lg.hidden = true; }
  document.title = OUTLET.brandName || OUTLET.name;

  $("#outletName").textContent = OUTLET.name;
  $("#outletTagline").textContent = OUTLET.tagline;
  $(".badge").textContent = OUTLET.badge;
  $("#infoMeja").textContent = OUTLET.meja;
  $("#infoJam").textContent = Session.hoursText() || OUTLET.jamBuka;
  $("#infoArea").textContent = OUTLET.area;
  const sm = Number(REMOTE.cfg.sessionMinutes);
  $("#sessionText").textContent = sm ? (sm % 60 === 0 ? sm / 60 + " jam" : sm + " menit") : OUTLET.sesi;
  $("#heroImg").style.backgroundImage = `url('${OUTLET.heroImg}')`;
}

/* ---------- Render: chips ---------- */
function renderChips() {
  if (!dataReady) return;
  $("#chips").innerHTML = CATEGORIES.map(
    (c) => `<button class="chip ${c === state.cat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
  ).join("");
}

/* ---------- Render: menu ---------- */
function visibleItems() {
  const q = state.q.trim().toLowerCase();
  if (q) return MENU.filter((m) => (m.name + " " + m.desc + " " + m.cat).toLowerCase().includes(q));
  if (state.cat !== "Semua") return MENU.filter((m) => m.cat === state.cat);
  return state.showAll ? MENU : MENU.filter((m) => m.fav);
}

function actionHTML(m) {
  const qty = state.cart[m.id] || 0;
  if (isSold(m.id)) return `<button class="add-btn" disabled aria-disabled="true" aria-label="${esc(m.name)}: stok habis">${icon("plus")}</button>`;
  if (!Session.canOrder()) {
    // mode lihat-saja: kedai tutup / sesi meja berakhir / bukan dari QR meja
    return qty > 0
      ? `<div class="qty-mini is-disabled"><span>${qty}</span></div>`
      : `<button class="add-btn" disabled aria-disabled="true" aria-label="Pemesanan tidak tersedia">${icon("plus")}</button>`;
  }
  if (qty > 0) {
    return `<div class="qty-mini">
      <button data-act="dec" data-id="${m.id}" aria-label="Kurangi">${icon("minus")}</button>
      <span>${qty}</span>
      <button data-act="inc" data-id="${m.id}" aria-label="Tambah">${icon("plus")}</button>
    </div>`;
  }
  return `<button class="add-btn" data-act="inc" data-id="${m.id}" aria-label="Tambah ${esc(m.name)}">${icon("plus")}</button>`;
}

function imgHTML(m, cls) {
  return `<div class="${cls}" style="background-image:url('${m.img}')" data-bg="${m.img}">${m.best ? `<span class="tag">${icon("star")}Best Seller</span>` : ""}${isSold(m.id) ? `<span class="sold-badge">Stok Habis</span>` : ""}</div>`;
}

function cardHTML(m) {
  if (m.layout === "row") {
    return `<article class="card row">
      ${imgHTML(m, "card-img")}
      <div class="card-body">
        <div>
          <div class="card-name">${esc(m.name)}</div>
          <div class="card-desc">${esc(m.desc)}</div>
        </div>
        <div class="row-foot">
          <div class="card-price">${rupiah(m.price)}</div>
          ${actionHTML(m)}
        </div>
      </div>
    </article>`;
  }
  return `<article class="card">
    ${imgHTML(m, "card-img")}
    <div class="card-body">
      <div>
        <div class="card-name">${esc(m.name)}</div>
        <div class="card-price">${rupiah(m.price)}</div>
      </div>
      ${actionHTML(m)}
    </div>
  </article>`;
}

function renderMenu() {
  if (!dataReady) return; // menu dari server belum ada: jangan tampilkan menu contoh
  const items = visibleItems();
  const q = state.q.trim();
  let title = "Menu favorit";
  if (q) title = "Hasil pencarian";
  else if (state.cat !== "Semua") title = state.cat;
  else if (state.showAll) title = "Semua menu";
  $("#menuTitle").textContent = title;

  const btnAll = $("#btnAll");
  btnAll.classList.toggle("hidden", !!q || state.cat !== "Semua");
  btnAll.innerHTML = (state.showAll ? "Lihat favorit " : "Lihat semua ") + icon("arrow-right");

  const grid = $("#menuGrid");
  if (!items.length) {
    grid.innerHTML = `<div class="empty">${icon("empty")}Menu tidak ditemukan.</div>`;
    return;
  }
  grid.innerHTML = items.map(cardHTML).join("");
  attachImageFallback(grid);
}

/* Fallback jika gambar gagal dimuat */
function attachImageFallback(root) {
  root.querySelectorAll("[data-bg]").forEach((el) => {
    const probe = new Image();
    probe.onerror = () => {
      el.style.backgroundImage = "";
      el.insertAdjacentHTML("beforeend", icon("coffee"));
    };
    probe.src = el.dataset.bg;
  });
}

/* ---------- Cart ---------- */
function cartTotals() {
  let count = 0, total = 0;
  Object.entries(state.cart).forEach(([id, qty]) => {
    const m = findItem(id);
    if (m) { count += qty; total += qty * m.price; }
  });
  return { count, total };
}

function renderCartBar(bump) {
  const { count, total } = cartTotals();
  const bar = $("#cartBar");
  bar.classList.toggle("hidden", count === 0);
  $("#cartCount").textContent = count;
  $("#cartItemsText").textContent = `${count} item di keranjang`;
  $("#cartTotalText").textContent = `Total ${rupiah(total)}`;
  document.body.classList.toggle("has-cart", count > 0); // menggeser tombol chat agar tidak menimpa bar keranjang
  if (bump) { bar.classList.remove("bump"); void bar.offsetWidth; bar.classList.add("bump"); }
}

const MAX_LINES = 15, MAX_QTY = 99; // jenis menu per keranjang
const PER_ORDER = 8; // batas yang lolos di server per pesanan; lebih dari ini dipecah otomatis
function changeQty(id, delta) {
  if (sending) { toast(SENDING_TEXT, "info", "info"); return; }
  if (delta > 0 && isSold(id)) { toast("Stok menu ini habis.", "warn", "info"); return; }
  if (delta > 0 && !Session.canOrder()) { toast(Session.blockText(), "warn", "info"); return; }
  if (delta > 0 && !state.cart[id] && Object.keys(state.cart).length >= MAX_LINES) { toast(`Maksimal ${MAX_LINES} jenis menu per pesanan.`, "warn", "info"); return; }
  if (delta > 0 && (state.cart[id] || 0) >= MAX_QTY) { toast(`Maksimal ${MAX_QTY} porsi per menu.`, "warn", "info"); return; }
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) delete state.cart[id]; else state.cart[id] = next;
  saveCart();
  renderMenu();
  renderCartBar(delta > 0);
  if ($("#sheet").classList.contains("show") && !orderDone) renderSheet();
}

/* ---------- Sheet ---------- */
let orderDone = false;

function showSheetRaw() { // menampilkan panel keranjang tanpa merender ulang isinya (dipakai kartu pembayaran)
  orderDone = true;
  closeSheet();
  $("#overlay").classList.add("show");
  $("#sheet").classList.add("show");
  $("#sheet").setAttribute("aria-hidden", "false");
}

function openSheet() {
  if (typeof Pay !== "undefined") Pay.leave();
  if (typeof Bill !== "undefined") Bill.leave();
  orderDone = false;
  state.choosing = false;
  renderSheet();
  $("#overlay").classList.add("show");
  $("#sheet").classList.add("show");
  $("#sheet").setAttribute("aria-hidden", "false");
}
function closeSheet() {
  if (typeof Pay !== "undefined" && $("#sheet").classList.contains("show")) Pay.onClose();
  if (typeof Bill !== "undefined") Bill.onClose();
  if (typeof Trx !== "undefined") Trx.onClose();
  state.choosing = false;
  // menutup semua panel (keranjang, notifikasi, chat)
  $("#overlay").classList.remove("show");
  document.querySelectorAll(".sheet").forEach((s) => {
    s.classList.remove("show");
    s.setAttribute("aria-hidden", "true");
  });
}
function openPanel(id) {
  closeSheet();
  $("#overlay").classList.add("show");
  $("#" + id).classList.add("show");
  $("#" + id).setAttribute("aria-hidden", "false");
}

function renderSheet() {
  const entries = Object.entries(state.cart)
    .map(([id, qty]) => ({ m: findItem(id), qty }))
    .filter((e) => e.m);
  const { count, total } = cartTotals();
  $("#sheetTitle").textContent = "Keranjang";

  if (!entries.length) {
    $("#sheetBody").innerHTML = `<div class="empty" style="grid-column:auto">${icon("cart")}<div style="margin-top:6px">Keranjang masih kosong.</div></div>`;
    $("#sheetBody").querySelector("svg").style.cssText = "width:44px;height:44px;margin:0 auto;opacity:.5";
    $("#sheetFoot").innerHTML = "";
    return;
  }

  $("#sheetBody").innerHTML =
    entries.map(({ m, qty }) => `
      <div class="ci">
        <div class="ci-img" style="background-image:url('${m.img}')"></div>
        <div class="ci-info">
          <div class="ci-name">${esc(m.name)}</div>
          <div class="ci-price">${rupiah(m.price)}</div>
        </div>
        <div class="qty-mini">
          <button data-act="dec" data-id="${m.id}" aria-label="Kurangi">${icon("minus")}</button>
          <span>${qty}</span>
          <button data-act="inc" data-id="${m.id}" aria-label="Tambah">${icon("plus")}</button>
        </div>
        <button class="ci-del" data-act="del" data-id="${m.id}" aria-label="Hapus">${icon("trash")}</button>
      </div>`).join("") +
    `<input class="note" id="custName" type="text" maxlength="30" autocomplete="name" value="${esc(lockedName() || state.name)}" ${lockedName() ? "readonly" : ""} placeholder="${nameRequired() ? "Nama pemesan (wajib)" : "Nama pemesan (opsional)"}">
     ${lockedName() ? `<small class="name-lock">Nama sesuai saat bergabung, tidak bisa diubah.</small>` : ""}
     <textarea class="note" id="orderNote" rows="2" maxlength="200" placeholder="Catatan pesanan (opsional)">${esc(state.note)}</textarea>`;

  const f = Session.fee(total);
  const showAmt = Session.cfg().showFeeAmount === true; // checkbox di panel admin
  const feeHTML = f ? `
    <div class="fee-box">
      <div class="fee-title">Rincian sudah termasuk :</div>
      ${f.tRate ? `<div class="fee-row"><span>Pajak</span>${showAmt ? `<span>${rupiah(f.tax)}</span>` : ""}</div>` : ""}
      ${f.sRate ? `<div class="fee-row"><span>Service Charge</span>${showAmt ? `<span>${rupiah(f.service)}</span>` : ""}</div>` : ""}
    </div>` : "";
  const pc = Session.payConf();
  let payHTML = "";
  let block = Session.blockText();
  const choose = pc.mode === "pilih" && state.choosing; // langkah 2: Bayar Sekarang / Bayar Nanti
  if (pc.mode === "awal" || choose) {
    const avail = [pc.transfer && "transfer", pc.cash && "cash"].filter(Boolean);
    if (!avail.includes(state.payMethod)) state.payMethod = avail[0] || "";
    if (!avail.length) { if (!choose) block = block || "Metode pembayaran belum tersedia. Hubungi kasir."; }
    else {
      const both = avail.length === 2;
      payHTML = `<div class="pay-pick"><div class="pay-pick-label">Metode pembayaran</div>
        <div class="pay-toggle ${both ? "" : "single"} ${state.payMethod === "cash" && both ? "right" : ""}">
          <i class="pt-thumb"></i>
          ${avail.map((m) => `<button type="button" data-pay="${m}" class="${state.payMethod === m ? "on" : ""}">${m === "transfer" ? "Transfer" : "Tunai"}</button>`).join("")}
        </div>
        <div class="pay-pick-note">${state.payMethod === "transfer" ? "Bayar lewat QRIS atau rekening, lalu unggah bukti transfer." : "Bayar di kasir dengan menunjukkan kode pesanan."}</div></div>`;
    }
  }
  if (!block && typeof Pay !== "undefined" && Pay.active()) block = "Selesaikan dulu pembayaran pesanan sebelumnya.";
  $("#sheetFoot").innerHTML = `
    <div class="row-sum"><span>Jumlah item</span><span>${count}</span></div>
    <div class="row-sum total"><span>Total</span><span>${rupiah(total)}</span></div>
    ${feeHTML}
    ${payHTML}
    ${block ? `<div class="sheet-block">${icon("info")}<span>${esc(block)}</span></div>` : ""}
    ${choose
      ? `<button class="btn-primary btn-block" id="btnPayNow" ${block || !state.payMethod ? "disabled" : ""}>Bayar Sekarang ${icon("arrow-right")}</button>
         <button type="button" class="btn-later btn-block" id="btnPayLater" ${block ? "disabled" : ""}>Bayar Nanti (setelah makan)</button>
         <button type="button" class="btn-ghost btn-block" id="btnChooseBack">Kembali</button>`
      : `<button class="btn-primary btn-block" id="btnOrder" ${block ? "disabled" : ""}>Pesan Sekarang ${icon("arrow-right")}</button>`}`;
  if (sending) {
    $("#sheetFoot").querySelectorAll("#btnOrder, #btnPayNow, #btnPayLater, #btnChooseBack").forEach((b) => { b.disabled = true; });
    const main = $("#btnOrder") || $("#btnPayNow");
    if (main) main.textContent = "Mengirim...";
  }
}

/* Langkah 1 mode "pilih": periksa dulu, lalu tampilkan dua tombol bayar */
function startChoice() {
  if (!Session.canOrder()) { toast(Session.blockText(), "warn", "info"); return; }
  if (typeof Pay !== "undefined" && Pay.active()) { toast("Selesaikan dulu pembayaran pesanan sebelumnya.", "warn", "info"); return; }
  state.name = lockedName() || cleanName($("#custName") ? $("#custName").value : state.name);
  saveName();
  if (nameRequired() && !state.name) { toast("Isi nama pemesan dulu.", "warn", "info"); const ni = $("#custName"); if (ni) ni.focus(); return; }
  state.choosing = true;
  renderSheet();
  hydrateIcons();
  const body = $("#sheetBody"); body.scrollTop = body.scrollHeight;
}

const nameRequired = () => Session.cfg().requireName === true;

/* Tampilan status (kedai tutup / sesi berakhir / bukan dari QR) */
function renderStateBar() {
  const t = Session.blockText();
  const bar = $("#stateBar");
  bar.hidden = !t;
  bar.innerHTML = t ? icon("info") + `<span>${esc(t)}</span>` : "";
  syncStateBar();
}

// Bar status menempel di atas navigasi bawah: geser bar keranjang dan tambah ruang sesuai tingginya
function syncStateBar() {
  const bar = $("#stateBar");
  const on = !!bar && !bar.hidden;
  document.body.classList.toggle("has-state", on);
  document.documentElement.style.setProperty("--state-h", on ? bar.offsetHeight + 8 + "px" : "0px");
}
if (window.ResizeObserver && $("#stateBar")) new ResizeObserver(syncStateBar).observe($("#stateBar")); // teks bisa membungkus jadi 2-3 baris
window.addEventListener("resize", syncStateBar);

/* Dipanggil saat mode sesi / jam buka berubah */
function onSession() {
  if (Session.changedSince("outletmu_cart_sid")) { state.cart = {}; saveCart(); } // pelanggan baru di meja ini
  renderOutlet();
  renderStateBar();
  renderMenu();
  renderCartBar();
  if ($("#sheet").classList.contains("show") && !orderDone) renderSheet();
  hydrateIcons();
}

/* ---------- Pengiriman pesanan ---------- */
let sending = false; // true selama pesanan belum dikonfirmasi server
const SENDING_TEXT = "Pesanan sedang dikirim. Jangan tutup halaman ini.";
const PENDING_KEY = "outletmu_pending"; // pesanan yang sudah dikirim tetapi belum dikonfirmasi server
const readPending = () => { try { const v = JSON.parse(localStorage.getItem(PENDING_KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
const writePending = (list) => { try { localStorage.setItem(PENDING_KEY, JSON.stringify(list)); } catch (e) { /* diabaikan */ } };
const dropPending = (id) => writePending(readPending().filter((p) => p.id !== id));

// catat pesanan yang sudah diterima server, lalu keluarkan dari keranjang
function recordOrder(p) {
  const sameSession = p.sid === Session.sid();
  if (typeof Live !== "undefined") Live.track(p.id, { code: p.code, meja: p.meja, status: p.awal ? "menunggu_bayar" : "baru" });
  if (sameSession && typeof Trx !== "undefined") Trx.add({ id: p.id, code: p.code, total: p.total, mejaId: p.mejaId, meja: p.meja, items: p.items.map((i) => ({ name: i.name, qty: i.qty })) });
  if (sameSession && p.nanti && typeof Bill !== "undefined") Bill.add(p.id, p.code, p.total); // masuk tagihan meja
  p.items.forEach((i) => {
    const left = (state.cart[i.id] || 0) - i.qty;
    if (left > 0) state.cart[i.id] = left; else delete state.cart[i.id];
  });
  saveCart();
  dropPending(p.id);
}

// halaman tertutup / dimuat ulang saat mengirim: tanyakan ke server apakah pesanannya sudah masuk
let recovering = null;
function recoverPending() {
  if (sending || !dataReady || typeof db === "undefined" || !readPending().length) return Promise.resolve();
  if (!recovering) {
    recovering = (async () => {
      for (const p of readPending()) {
        try {
          const d = await db.collection("orders").doc(p.id).get({ source: "server" });
          if (!d.exists) { dropPending(p.id); continue; } // tidak sampai: item tetap di keranjang
          recordOrder(p);
          if (p.awal && typeof Pay !== "undefined") Pay.begin({ id: p.id, code: p.code, total: p.total, method: p.method, meja: p.meja });
          renderMenu();
          renderCartBar();
          toast(`Pesanan ${p.code} sudah terkirim.`, "ok", "check");
        } catch (e) { console.warn("Status pesanan belum bisa dicek:", e.code || e.message); }
      }
    })().finally(() => { recovering = null; });
  }
  return recovering;
}
window.addEventListener("online", recoverPending);
document.addEventListener("visibilitychange", () => { if (!document.hidden) recoverPending(); });
window.addEventListener("load", () => window.appReady.then(() => setTimeout(recoverPending, 0))); // setelah bill.js & trx.js siap
window.addEventListener("beforeunload", (e) => { if (sending) { e.preventDefault(); e.returnValue = ""; } });

// when: "now" | "later" (hanya dipakai pada mode "pilih")
async function placeOrder(when) {
  if (sending) { toast(SENDING_TEXT, "info", "info"); return; }
  if (readPending().length) {
    await recoverPending();
    if (readPending().length) { toast("Pesanan sebelumnya belum bisa dicek. Periksa koneksi, lalu coba lagi.", "warn", "info"); return; }
  }
  if (navigator.onLine === false) { toast("Tidak ada koneksi internet. Pesanan belum dikirim.", "warn", "x"); return; }
  const btn = $(when === "later" ? "#btnPayLater" : when === "now" ? "#btnPayNow" : "#btnOrder");
  const entries = Object.entries(state.cart)
    .map(([id, qty]) => ({ m: findItem(id), qty }))
    .filter((e) => e.m);
  if (!entries.length) return;
  if (!Session.canOrder()) { toast(Session.blockText(), "warn", "info"); return; }
  if (typeof Pay !== "undefined" && Pay.active()) { toast("Selesaikan dulu pembayaran pesanan sebelumnya.", "warn", "info"); return; }
  const pc = Session.payConf();
  const awal = pc.mode === "awal" || (pc.mode === "pilih" && when === "now");
  const nanti = pc.mode === "akhir" || (pc.mode === "pilih" && when === "later"); // masuk tagihan meja
  if (awal && !state.payMethod) { toast("Pilih metode pembayaran.", "warn", "info"); return; }
  if (awal && entries.length > PER_ORDER) {
    toast(pc.mode === "pilih" ? `Bayar Sekarang maksimal ${PER_ORDER} jenis menu. Pilih Bayar Nanti, atau kurangi keranjang.` : `Maksimal ${PER_ORDER} jenis menu per pesanan. Kurangi dulu, lalu pesan sisanya.`, "warn", "info");
    return;
  }
  const note = ($("#orderNote")?.value || "").trim().slice(0, 200);
  // tombol bayar lain ikut dikunci supaya pesanan tidak terkirim dua kali
  ["#btnPayNow", "#btnPayLater", "#btnChooseBack"].forEach((s) => { const b = $(s); if (b) b.disabled = true; });
  state.name = lockedName() || cleanName($("#custName") ? $("#custName").value : state.name);
  saveName();
  if (nameRequired() && !state.name) { toast("Isi nama pemesan dulu.", "warn", "info"); const ni = $("#custName"); if (ni) ni.focus(); return; }
  const meja = OUTLET.meja;
  const parts = [];
  for (let i = 0; i < entries.length; i += PER_ORDER) parts.push(entries.slice(i, i + PER_ORDER));
  const stamp = Date.now();
  const codes = [];
  let orderId = null, code = "", total = 0;

  if (sending) return;
  sending = true;
  if (btn) { btn.disabled = true; btn.textContent = "Mengirim..."; }
  const slowSend = setTimeout(() => toast("Koneksi lambat. Jangan tutup halaman, pesanan terkirim begitu tersambung.", "warn", "info"), 8000);
  const finish = () => { sending = false; clearTimeout(slowSend); };
  for (const [n, part] of parts.entries()) {
    code = "ORD-" + (stamp + n).toString().slice(-6);
    total = part.reduce((a, { m, qty }) => a + m.price * qty, 0);
    orderId = null;
    let pending = null;
    try {
      if (typeof db !== "undefined") {
        const ref = db.collection("orders").doc(); // ID dibuat di HP supaya bisa dicek ulang
        pending = { id: ref.id, code, total, mejaId: TABLE.id || "", meja, sid: Session.sid(), awal, nanti, method: state.payMethod, items: part.map(({ m, qty }) => ({ id: String(m.id), name: m.name, qty })) };
        writePending([...readPending(), pending]);
        await ref.set({
          code,
          mejaId: TABLE.id || "",
          mejaName: meja,
          area: OUTLET.area || "",
          items: part.map(({ m, qty }) => ({ id: String(m.id), name: m.name, price: m.price, qty })),
          count: part.reduce((a, e) => a + e.qty, 0),
          total,
          note,
          ...(state.name ? { custName: state.name } : {}),
          status: awal ? "menunggu_bayar" : "baru",
          ...(awal ? { payMethod: state.payMethod, proofs: [] } : {}),
          sessionId: Session.sid() || "",
          fee: Session.fee(total) || {},
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        orderId = ref.id;
      }
    } catch (e) {
      console.error(e);
      if (pending && e && e.code === "permission-denied") dropPending(pending.id); // ditolak: pasti tidak tersimpan
      let msg = "Gagal mengirim pesanan. Coba lagi.";
      if (e && e.code === "permission-denied") {
        // Server memeriksa harga: bila menu/harga baru diubah admin, daftar di HP ini sudah usang
        const why = await diagnoseReject(part); // baca settings/prices (boleh dibaca publik) sebelum menu dimuat ulang
        const changed = await menuChangedFor(part);
        msg = why
          ? why
          : changed
            ? "Menu atau harga baru saja diperbarui. Periksa keranjang, lalu pesan lagi."
            : "Maaf, pesanan belum bisa diterima. Scan ulang QR meja atau minta bantuan kasir.";
      }
      if (n > 0) msg = "Sebagian pesanan SUDAH terkirim. Sisanya masih di keranjang. " + msg;
      finish();
      renderCartBar();
      toast(msg, "warn", "x");
      if ($("#sheet").classList.contains("show") && !orderDone) renderSheet();
      else if (btn) { btn.disabled = false; btn.textContent = "Coba lagi"; }
      return;
    }
    codes.push(code);
    // yang sudah terkirim langsung keluar dari keranjang, supaya tidak terkirim dua kali
    if (pending) recordOrder(pending);
  }
  finish();
  if (typeof db === "undefined") state.cart = {};
  saveCart();
  state.note = "";
  state.choosing = false;
  orderDone = true;
  renderMenu();
  renderCartBar();
  if (awal && orderId && typeof Pay !== "undefined") {
    Pay.begin({ id: orderId, code, total, method: state.payMethod, meja });
    Pay.open(); // tampilkan kartu pembayaran (QRIS/rekening atau Bayar di Kasir)
    return;
  }
  $("#sheetTitle").textContent = "Pesanan Terkirim";
  $("#sheetBody").innerHTML = `
    <div class="done">
      <div class="done-ic">${icon("check")}</div>
      <h4>Terima kasih!</h4>
      <p>Pesanan Anda sedang disiapkan dan akan diantar ke ${esc(meja)}.</p>
      <span class="code">${codes.join(", ")}</span>
    </div>`;
  $("#sheetFoot").innerHTML = `<button class="btn-primary btn-block" id="btnDone">Kembali ke Menu</button>`;
}

/* ---------- Toast ---------- */
let toastTimer;
// type: "ok" | "warn" | "info" (opsional) ; iconName: nama ikon di ICONS (opsional)
function toast(msg, type, iconName) {
  const t = $("#toast");
  t.classList.remove("ok", "warn", "info");
  if (type) t.classList.add(type);
  t.innerHTML = (iconName ? `<span class="toast-ic">${icon(iconName)}</span>` : "") + `<span>${esc(msg)}</span>`;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), type ? 3200 : 2000);
}

/* ---------- Events ---------- */
document.addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (chip) {
    state.cat = chip.dataset.cat;
    state.q = "";
    $("#searchInput").value = "";
    renderChips();
    renderMenu();
    return;
  }
  const pm = e.target.closest("[data-pay]");
  if (pm) {
    state.payMethod = pm.dataset.pay;
    if (typeof Bill !== "undefined" && Bill.isOpen()) Bill.render(); else renderSheet();
    hydrateIcons(); return;
  }
  const act = e.target.closest("[data-act]");
  if (act) {
    const id = act.dataset.id;
    if (act.dataset.act === "inc") changeQty(id, 1);
    if (act.dataset.act === "dec") changeQty(id, -1);
    if (act.dataset.act === "del" && !sending) { delete state.cart[id]; saveCart(); renderMenu(); renderCartBar(); renderSheet(); }
    return;
  }
  const id = e.target.closest("button")?.id;
  if (id === "btnAll") { state.showAll = !state.showAll; renderMenu(); }
  if (id === "btnOpenCart" || id === "btnCartIcon") openSheet();
  if (id === "btnCloseSheet" || id === "btnDone") closeSheet();
  if (id === "btnOrder") { if (Session.payConf().mode === "pilih") startChoice(); else placeOrder(); }
  if (id === "btnPayNow") placeOrder("now");
  if (id === "btnPayLater") placeOrder("later");
  if (id === "btnChooseBack") { state.choosing = false; renderSheet(); hydrateIcons(); }
  if (e.target.closest("[data-close-sheet]")) closeSheet();
  if (e.target.id === "overlay") closeSheet();
});

document.addEventListener("input", (e) => {
  if (e.target.id === "custName" && !lockedName()) { state.name = cleanName(e.target.value); saveName(); }
  if (e.target.id === "orderNote") state.note = e.target.value;
});

$("#searchInput").addEventListener("input", (e) => {
  state.q = e.target.value;
  if (state.q) state.cat = "Semua";
  renderChips();
  renderMenu();
});

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

/* ---------- Data dari Firestore (fallback ke data dummy) ---------- */
const TABLE = { id: "", name: OUTLET.meja, area: OUTLET.area };
const REMOTE = { cfg: {}, table: null, has: false }; // pengaturan outlet + meja hasil scan QR

// Meja: cukup dokumen meja dari QR (1 baca), bukan seluruh koleksi. Tanpa parameter meja cukup
// memeriksa apakah ada meja (1 baca). Bila meja dari QR tidak ketemu (mis. beda huruf besar/kecil),
// baru membaca semua meja seperti sebelumnya.
async function findTable() {
  const raw = new URLSearchParams(location.search).get("meja") || "";
  if (raw) {
    try {
      const d = await db.collection("tables").doc(raw).get();
      if (d.exists) return { has: true, table: { id: d.id, ...d.data() } };
    } catch (e) { /* id tidak sah: lanjut ke bacaan penuh */ }
  } else {
    const one = await db.collection("tables").limit(1).get();
    if (one.empty && one.metadata.fromCache) throw new Error("offline");
    return { has: !one.empty, table: null };
  }
  const all = await db.collection("tables").get();
  if (all.empty && all.metadata.fromCache) throw new Error("offline");
  const param = raw.toLowerCase();
  const doc = all.docs.find((d) => d.id.toLowerCase() === param); // ketat: harus dari QR meja yang valid
  return { has: !all.empty, table: doc ? { id: doc.id, ...doc.data() } : null };
}

async function loadRemote() {
  if (typeof db === "undefined") return true;
  try {
    const [sSnap, cSnap, mSnap, tInfo] = await Promise.all([
      db.doc("settings/outlet").get(),
      db.collection("categories").get(),
      db.collection("menu").get(),
      findTable()
    ]);
    if (mSnap.empty && mSnap.metadata.fromCache) return false; // server belum terjangkau: coba lagi
    if (mSnap.empty) return true; // server memastikan belum ada menu: pakai data contoh

    const byOrder = (a, b) => (a.order || 0) - (b.order || 0);

    if (sSnap.exists) {
      const s = sSnap.data();
      REMOTE.cfg = s;
      ["name", "tagline", "badge", "jamBuka", "sesi", "heroImg"].forEach((k) => { if (s[k]) OUTLET[k] = s[k]; });
      // brandName & logo boleh dikosongkan dari admin (mis. logo sudah memuat nama brand)
      ["brandName", "logo"].forEach((k) => { if (typeof s[k] === "string") OUTLET[k] = s[k]; });
    }

    const sold = ((await db.doc("settings/soldout").get()).data() || {}).ids || [];
    const items = mSnap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((m) => m.active !== false).sort(byOrder);
    setSold(sold);
    let cats = cSnap.docs.map((d) => d.data()).sort(byOrder).map((c) => c.name);
    if (!cats.length) cats = [...new Set(items.map((m) => m.cat).filter(Boolean))];
    MENU.splice(0, MENU.length, ...items);
    CATEGORIES.splice(0, CATEGORIES.length, "Semua", ...cats);

    if (tInfo.has) {
      REMOTE.has = true;
      const t = tInfo.table;
      if (t) {
        REMOTE.table = t;
        TABLE.id = t.id;
        OUTLET.meja = t.name;
        OUTLET.area = t.area || OUTLET.area;
      } else {
        OUTLET.meja = "-";
      }
    }

    // Buang item keranjang yang sudah tidak ada di menu atau stoknya habis
    cleanCart();
    return true;
  } catch (e) {
    console.warn("Menu belum bisa dimuat:", e.code || e.message);
    return false;
  }
}

/* Cari tahu mengapa server menolak pesanan, memakai data yang boleh dibaca publik (harga, pengaturan, meja) */
async function diagnoseReject(entries) {
  if (typeof db === "undefined") return "";
  try {
    const [ps, os, ts] = await Promise.all([
      db.doc("settings/prices").get({ source: "server" }),
      db.doc("settings/outlet").get({ source: "server" }),
      TABLE.id ? db.doc("tables/" + TABLE.id).get({ source: "server" }) : Promise.resolve(null)
    ]);
    const cfg = os.exists ? os.data() : {};
    const t = ts && ts.exists ? ts.data() : null;
    const now = Date.now();
    const ms = (v) => (v && v.toMillis ? v.toMillis() : 0);
    console.warn("[Bohulo Camp] pesanan ditolak server. Data server:", {
      hargaAda: ps.exists, hargaItem: entries.map(({ m }) => [String(m.id), m.name, m.price, ps.exists ? (ps.data().m || {})[String(m.id)] : null]),
      acceptOrders: cfg.acceptOrders, tzOffset: cfg.tzOffset, schedule: cfg.schedule,
      meja: TABLE.id, sesiMeja: t && t.sessionId, sesiHP: Session.sid(),
      dibuka: t && ms(t.sessionOpenedAt) ? new Date(ms(t.sessionOpenedAt)).toISOString() : null,
      sampai: t && ms(t.sessionUntil) ? new Date(ms(t.sessionUntil)).toISOString() : null,
      jamHP: new Date(now).toISOString()
    });
    if (!ps.exists) return "Daftar harga sedang belum siap. Mohon beri tahu kasir, lalu coba lagi.";
    const pm = ps.data().m || {};
    const bad = entries.find(({ m: it }) => { const r = pm[String(it.id)]; return !r || r.p !== it.price || r.n !== it.name; });
    if (bad) return `Data menu "${bad.m.name}" baru berubah. Muat ulang halaman, atau beri tahu kasir.`;
    const sh = Session.shopOpenWith(cfg, now);
    if (!sh.open) return sh.why === "manual" ? "Kedai sedang tidak menerima pesanan." : "Maaf, kedai sedang di luar jam buka.";
    if (!t || !t.sessionId) return "Sesi meja sudah berakhir. Scan ulang QR meja.";
    if (t.sessionId !== Session.sid()) return "Sesi meja sudah berganti. Scan ulang QR meja.";
    const op = ms(t.sessionOpenedAt), un = ms(t.sessionUntil);
    if (!((op && now < op + 15 * 60000) || (un && now < un))) return "Sesi meja sudah habis (15 menit setelah scan, atau setelah pesanan diproses). Scan ulang QR meja.";
    // ---- pemeriksaan tambahan: hal yang dicek server tetapi belum dicek di atas ----
    const uid = await Gabung.uid();
    const js = await db.doc("joins/" + Session.sid() + "_" + uid).get({ source: "server" });
    if (!js.exists || js.data().status !== "ok") { console.warn("[Bohulo Camp] status gabung:", js.exists ? js.data().status : "tidak ada"); return "HP ini belum terdaftar di meja. Scan ulang QR, atau minta bantuan kasir."; }
    const so = await db.doc("settings/soldout").get({ source: "server" });
    const habis = entries.find(({ m }) => (((so.data() || {}).ids) || []).includes(String(m.id)));
    if (habis) return `"${habis.m.name}" sedang habis. Hapus dari keranjang.`;
    if (entries.length > PER_ORDER) return `Maksimal ${PER_ORDER} jenis menu per pesanan. Kurangi, lalu pesan sisanya.`;
    if (cfg.requireName && !state.name) return "Isi nama pemesan dulu.";
    // jam HP dibandingkan dengan jam server web (server pesanan memakai jamnya sendiri)
    let selisih = "?";
    try {
      const d = (await fetch(location.pathname, { method: "HEAD", cache: "no-store" })).headers.get("date");
      if (d) selisih = Math.round((Date.now() - Date.parse(d)) / 1000);
    } catch (e2) { /* diabaikan */ }
    if (Math.abs(selisih) > 120) return `Jam HP ini meleset ${Math.round(selisih / 60)} menit. Setel tanggal & waktu ke Otomatis, lalu scan ulang QR.`;
    console.warn("[Bohulo Camp] ditolak tanpa sebab jelas:", { mode: cfg.payMode, transfer: cfg.payTransfer, tunai: cfg.payCash, jenis: entries.length, selisihJamDetik: selisih });
  } catch (e) { console.warn("[Bohulo Camp] diagnosis gagal:", e && (e.code || e.message)); }
  return "";
}

/* Ambil ulang menu dari server (setelah pesanan ditolak). true bila ada perbedaan dengan yang tampil. */
function menuSnapshot(entries) {
  return JSON.stringify(entries.map(({ m, qty }) => [String(m.id), m.name, m.price, qty]));
}
async function menuChangedFor(entries) {
  if (typeof db === "undefined") return false;
  try {
    const before = menuSnapshot(entries);
    const mSnap = await db.collection("menu").get({ source: "server" });
    if (mSnap.empty) return false;
    const sold = ((await db.doc("settings/soldout").get({ source: "server" })).data() || {}).ids || [];
    const items = mSnap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((m) => m.active !== false).sort((a, b) => (a.order || 0) - (b.order || 0));
    setSold(sold);
    MENU.splice(0, MENU.length, ...items);
    cleanCart();
    renderMenu();
    renderCartBar();
    const now = entries.map(({ m, qty }) => ({ m: findItem(m.id), qty }));
    if (now.some((e) => !e.m || isSold(e.m.id))) return true; // ada menu yang dihapus / dinonaktifkan / habis
    return menuSnapshot(now) !== before;
  } catch (err) { return false; }
}

/* ---------- Stok habis: langsung berubah tanpa muat ulang ---------- */
function watchSoldOut() {
  if (typeof db === "undefined") return;
  db.doc("settings/soldout").onSnapshot((s) => {
    setSold((s.data() || {}).ids);
    const habis = cleanCart();
    if (habis.length) toast(`Stok habis, dikeluarkan dari keranjang: ${habis.join(", ")}`, "warn", "info");
    renderMenu();
    renderCartBar();
    if ($("#sheet").classList.contains("show") && !orderDone && !(typeof Bill !== "undefined" && Bill.isOpen())) renderSheet();
    hydrateIcons();
  }, (e) => console.warn("Stok habis tidak terpantau:", e.code || e.message));
}

/* ---------- Init ---------- */
// menunggu jeda, atau lebih cepat bila jaringan kembali / layar dibuka lagi
function waitRetry(ms) {
  return new Promise((ok) => {
    const done = () => {
      clearTimeout(t);
      window.removeEventListener("online", done);
      document.removeEventListener("visibilitychange", done);
      ok();
    };
    const t = setTimeout(done, ms);
    window.addEventListener("online", done);
    document.addEventListener("visibilitychange", done);
  });
}

async function init() {
  hydrateIcons();
  const note = (text) => { $("#menuGrid").innerHTML = `<div class="empty">${text}</div>`; };
  note("Memuat menu...");
  const slow = setTimeout(() => { if (!dataReady) note("Koneksi lambat. Mohon tunggu, menu akan tampil otomatis."); }, 6000);
  while (!(await loadRemote())) {
    note("Belum tersambung ke internet. Kami coba lagi otomatis.");
    await waitRetry(4000);
  }
  clearTimeout(slow);
  dataReady = true;
  renderChips();
  Session.onChange(onSession);
  onSession(); // menu tampil dulu; tombol pesan aktif setelah sesi meja siap
  await Session.start(REMOTE.cfg, REMOTE.table, REMOTE.has); // buka / ikut sesi meja
  onSession();
  watchSoldOut();
}
window.appReady = init(); // live.js menunggu ini sebelum memulai notifikasi & chat

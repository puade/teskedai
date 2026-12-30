/* Persetujuan gabung meja (HP pelanggan). Dimuat setelah session.js, sebelum app.js */
const Gabung = (() => {
  // app terpisah "tamu" supaya login anonim tidak menimpa login admin/kasir di browser yang sama
  const app = firebase.initializeApp(firebaseConfig, "tamu");
  db = app.firestore();
  const auth = app.auth();
  // gagal masuk karena jaringan: coba terus, jangan menyerah
  const signIn = () => auth.signInAnonymously().catch((e) => { console.warn("Masuk tamu gagal:", e.code || e.message); setTimeout(signIn, 4000); });
  const ready = new Promise((ok) => {
    const off = auth.onAuthStateChanged((u) => {
      if (u) { off(); ok(u.uid); } else signIn();
    });
  });
  let uid = "", sid = "", status = "", off = [], known = new Set(), box;
  const el = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
  const btn = (text, fn, cls) => { const b = el("button", text); b.type = "button"; b.className = cls || "gm-btn"; b.onclick = () => { b.disabled = true; fn().catch(() => { b.disabled = false; }); }; return b; };
  // modal di tengah layar dengan latar digelapkan; show() tanpa isi = tutup
  function show(...nodes) {
    if (!box) {
      box = el("div"); box.className = "gm-overlay";
      const card = el("div"); card.className = "gm-card";
      card.setAttribute("role", "dialog"); card.setAttribute("aria-modal", "true");
      box.appendChild(card); document.body.appendChild(box);
    }
    box.hidden = !nodes.length;
    box.firstChild.replaceChildren(...nodes);
  }
  const close = (text) => btn(text, async () => show(), "gm-btn gm-btn-soft");
  // nama pembuka meja (pelanggan A) disimpan di tableHosts/{sid} supaya bisa dibaca tamu baru
  let opener = false, hostName = "";
  function publishName() {
    let n = "";
    try { n = (localStorage.getItem("outletmu_name") || "").trim().slice(0, 30); } catch (e) { /* diabaikan */ }
    if (!opener || status !== "ok" || !n || n === hostName) return;
    hostName = n;
    db.collection("tableHosts").doc(sid).set({ name: n }).catch(() => {});
  }
  // tamu yang diizinkan gabung: Nama Pemesan = nama saat minta gabung, dan terkunci
  let locked = "";
  function lockOrderName(joinName) {
    locked = cleanName(joinName); // state, cleanName, saveName ada di app.js
    if (!locked) return;
    state.name = locked;
    saveName();
  }
  function beep() {
    try {
      const c = new AudioContext(), o = c.createOscillator();
      o.connect(c.destination); o.start(); o.stop(c.currentTime + 0.25);
      if (navigator.vibrate) navigator.vibrate(200);
    } catch (e) { /* suara diblokir browser */ }
  }
  function ask(ref) {
    const judul = el("h3", "Meja ini sedang dipakai pelanggan lain"), nama = el("input"), info = el("div");
    judul.className = "gm-title"; info.className = "gm-error";
    nama.className = "gm-input"; nama.placeholder = "Nama Anda"; nama.maxLength = 30; nama.autocomplete = "name";
    const kirim = btn("Minta gabung", async () => {
      info.textContent = "";
      if (!nama.value.trim()) { info.textContent = "Isi nama Anda dulu."; nama.focus(); throw new Error("nama"); }
      const t = Session.table();
      try {
        await ref.set({ sid, mejaId: t.id, mejaName: t.name || "", uid, name: nama.value.trim(), status: "menunggu", at: firebase.firestore.FieldValue.serverTimestamp() });
      } catch (e) { info.textContent = "Permintaan gagal dikirim. Coba lagi."; throw e; }
    });
    nama.onkeydown = (e) => { if (e.key === "Enter") kirim.click(); };
    show(judul, el("p", "Masukkan nama Anda untuk minta bergabung."), nama, info, kirim);
    off.push(db.collection("tableHosts").doc(sid).onSnapshot((s) => {
      if (s.exists) judul.textContent = "Meja ini sedang dipakai " + s.data().name;
    }, () => {}));
  }
  function watchRequests() {
    off.push(db.collection("joins").where("sid", "==", sid).where("status", "==", "menunggu").onSnapshot((s) => {
      s.docs.forEach((d) => { if (!known.has(d.id)) { known.add(d.id); beep(); } });
      show(...s.docs.map((d) => {
        const p = el("div"), judul = el("h3", d.data().name + " ingin bergabung di meja Anda"), aksi = el("div");
        p.className = "gm-request"; judul.className = "gm-title"; aksi.className = "gm-actions";
        aksi.append(btn("Tolak", () => d.ref.update({ status: "tolak" }), "gm-btn gm-btn-soft"), btn("Izinkan", () => d.ref.update({ status: "ok" })));
        p.append(judul, aksi);
        return p;
      }));
    }, () => {}));
  }
  async function follow() {
    if (box) box.classList.toggle("gm-away", Session.mode() !== "ok"); // sesi habis / kedai tutup: jangan kunci layar
    publishName();
    const now = Session.sid();
    if (!now || now === sid || Session.mode() !== "ok") return;
    sid = now; status = ""; opener = false; hostName = ""; locked = "";
    show();
    off.forEach((f) => f()); off = [];
    uid = await ready;
    const ref = db.collection("joins").doc(sid + "_" + uid);
    off.push(ref.onSnapshot((s) => {
      const next = s.exists ? s.data().status : "baru";
      if (next === status) return;
      status = next;
      opener = s.exists && s.data().name === "Pembuka meja";
      if (next === "baru") ask(ref);
      else if (next === "menunggu") show(el("h3", "Menunggu persetujuan"), el("p", "Minta teman semeja membuka halaman menu, atau panggil kasir/waitress."), close("Lihat menu dulu"));
      else if (next === "tolak") show(el("h3", "Permintaan gabung ditolak"), el("p", "Anda tetap bisa melihat menu. Hubungi kasir bila keliru."), close("Tutup"));
      else { show(); watchRequests(); }
      lockOrderName(next === "ok" && !opener ? s.data().name : "");
      Session.refresh();
    }, () => { setTimeout(() => { if (sid === now) sid = ""; }, 5000); })); // pantauan putus: pasang ulang
  }
  setInterval(follow, 1000);
  return { uid: () => ready, ok: () => status === "ok", status: () => status, lockedName: () => locked };
})();

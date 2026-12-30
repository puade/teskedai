/* Permintaan gabung meja di layar admin, kasir, waitress */
(() => {
  let off = null, known = new Set();
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;right:12px;bottom:12px;z-index:998;display:grid;gap:8px;max-width:320px";
  document.body.appendChild(box);
  const beep = () => { try { const c = new AudioContext(), o = c.createOscillator(); o.connect(c.destination); o.start(); o.stop(c.currentTime + 0.3); } catch (e) { /* diblokir */ } };
  setInterval(() => {
    const boleh = auth.currentUser && ["admin", "kasir", "waitress"].includes(ME.role);
    if (!boleh) { if (off) { off(); off = null; box.replaceChildren(); } return; }
    if (off) return;
    off = db.collection("joins").where("status", "==", "menunggu").onSnapshot((s) => {
      const baru = s.docs.filter((d) => Date.now() - (d.data({ serverTimestamps: "estimate" }).at.toMillis()) < 30 * 60000);
      baru.forEach((d) => { if (!known.has(d.id)) { known.add(d.id); beep(); } });
      box.replaceChildren(...baru.map((d) => {
        const x = d.data(), card = document.createElement("div"), t = document.createElement("b");
        card.className = "card"; card.style.padding = "12px";
        t.textContent = x.mejaName + ": " + x.name + " ingin bergabung";
        card.append(t, document.createElement("br"));
        [["Izinkan", "ok"], ["Tolak", "tolak"]].forEach(([label, status]) => {
          const b = document.createElement("button");
          b.className = "btn sm " + (status === "ok" ? "primary" : "ghost"); b.textContent = label;
          b.onclick = () => d.ref.update({ status }).catch((e) => toast(errMsg(e)));
          card.appendChild(b);
        });
        return card;
      }));
    }, () => { off = null; });
  }, 2000);
})();

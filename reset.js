/* Bantuan lupa akun: muncul setelah 3x gagal masuk */
(() => {
  const WA = "6289601875023";
  let gagal = 0;
  const err = $("#loginErr"), box = document.createElement("div");
  box.hidden = true;
  box.style.cssText = "display:grid;gap:8px;margin-top:12px";
  box.innerHTML = `<b>Lupa akun?</b>
    <input id="rNama" maxlength="60" placeholder="Nama Anda">
    <input id="rWa" maxlength="20" inputmode="tel" placeholder="Nomor WhatsApp">
    <input id="rUser" maxlength="60" placeholder="Nama pengguna (boleh kosong)">
    <button type="button" class="btn block" id="rKirim">Minta reset</button>
    <a class="btn block" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent("Halo, saya lupa akun admin kedai. Mohon direset.")}">Hubungi developer via WhatsApp</a>
    <small id="rInfo"></small>`;
  $("#loginForm").appendChild(box);
  new MutationObserver(() => {
    if (err.textContent && ++gagal >= 3) box.hidden = false;
  }).observe(err, { childList: true });
  $("#rKirim").onclick = async (e) => {
    const nama = $("#rNama").value.trim(), wa = $("#rWa").value.trim(),
      username = $("#rUser").value.trim(), info = $("#rInfo");
    if (!nama || wa.length < 8) return (info.textContent = "Isi nama dan nomor WhatsApp.");
    e.target.disabled = true;
    try {
      await db.collection("resets").add({ nama, wa, username, at: firebase.firestore.FieldValue.serverTimestamp() });
      info.textContent = "Permintaan terkirim. Developer akan menghubungi Anda.";
    } catch (x) { e.target.disabled = false; info.textContent = "Gagal mengirim. Hubungi lewat WhatsApp."; }
  };
})();

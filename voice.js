/* ==========================
   Bohulo Camp Admin - voice.js
   Pengumuman suara (bahasa Indonesia) memakai Web Speech API bawaan browser, tanpa layanan luar.
   Dimuat SEBELUM admin.js (memakai $ dan toast dari admin.js hanya saat dipanggil).
   Browser hanya mengizinkan suara setelah halaman disentuh/diklik minimal sekali.
   ========================== */

const Voice = (() => {
  const KEY = "sudutkopi_voice";
  const supported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let on = true, touched = false;
  try { on = localStorage.getItem(KEY) !== "off"; } catch (e) { /* diabaikan */ }

  const idVoice = () => (supported ? speechSynthesis.getVoices().find((v) => /^id([-_]|$)/i.test(v.lang)) : null);

  // "Meja 03" dibaca "Meja 3"
  const spoken = (s) => String(s || "").replace(/\b0+(\d)/g, "$1");

  function say(text) {
    if (!on || !supported) return;
    try {
      const u = new SpeechSynthesisUtterance(spoken(text));
      u.lang = "id-ID";
      const v = idVoice();
      if (v) u.voice = v;
      u.rate = 0.95;
      speechSynthesis.resume(); // sebagian browser menahan antrean bila tab lama tidak aktif
      speechSynthesis.speak(u); // otomatis mengantre bila beberapa kejadian datang bersamaan
    } catch (e) { console.warn("Suara gagal:", e); }
  }

  function render() {
    const b = document.getElementById("voiceBtn");
    if (!b) return;
    b.hidden = !supported;
    b.textContent = !on ? "Suara: Mati" : touched ? "Suara: Aktif (v4)" : "Aktifkan suara (v4)";
    b.classList.toggle("off", !on || !touched);
  }

  function init() {
    render();
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("#voiceBtn");
      const first = !touched;
      touched = true;
      if (btn) {
        if (!(first && on)) on = !on; // klik pertama hanya mengaktifkan, bukan mematikan
        try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (x) { /* diabaikan */ }
        if (on) say("Suara notifikasi aktif");
        else if (supported) speechSynthesis.cancel();
      }
      render();
    }, true);
  }

  return { init, say, supported };
})();

/* Outletmu - zoom.js
   Ketuk gambar apa pun untuk memperbesar sepenuh layar di halaman yang sama (latar gelap).
   Ketuk di luar gambar (atau tombol Esc) untuk menutup. Dipakai index.html, admin.html, staf.html. */
(() => {
  const BG = ".card-img, .ci-img, .thumb, #upPrev, #heroPrev, #logoPrev, #qrisPrev"; // gambar berupa background
  const css = document.createElement("style");
  css.textContent = `
    img, ${BG}, .hero { cursor: zoom-in; }
    .proof-btn { padding: 0; border: 0; background: none; border-radius: 10px; }
    .zoom-view { position: fixed; inset: 0; z-index: 3000; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,.88); cursor: zoom-out; }
    .zoom-view[hidden] { display: none; }
    .zoom-view img { display: block; border-radius: 10px; background: #fff; cursor: default; }`;
  document.head.appendChild(css);

  const box = document.createElement("div"), big = document.createElement("img");
  box.className = "zoom-view"; box.hidden = true; box.appendChild(big);
  document.body.appendChild(box);

  // ukuran dihitung agar pas satu layar, sehingga area di luar gambar tetap bisa diketuk untuk menutup
  function fit() {
    if (!big.naturalWidth) return;
    const s = Math.min((window.innerWidth - 24) / big.naturalWidth, (window.innerHeight - 24) / big.naturalHeight);
    big.style.width = big.naturalWidth * s + "px";
    big.style.height = big.naturalHeight * s + "px";
  }
  big.onload = fit;
  window.addEventListener("resize", fit);

  function open(src, alt) {
    big.removeAttribute("style");
    big.style.maxWidth = big.style.maxHeight = "calc(100% - 24px)";
    big.alt = alt || "Gambar";
    big.src = src;
    box.hidden = false;
    fit();
  }
  function close() { box.hidden = true; big.removeAttribute("src"); }

  const bgUrl = (el) => {
    const m = el && /url\(["']?(.*?)["']?\)/.exec(getComputedStyle(el).backgroundImage);
    return m && m[1] && !/\/(undefined)?$/.test(m[1]) ? m[1] : "";
  };

  // fase capture: diproses lebih dulu, jadi tidak memicu aksi lain (buka tautan, pilih berkas, dsb.)
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (box.contains(t)) { e.stopPropagation(); if (t !== big) close(); return; }
    let src = "", alt = "";
    const img = t.closest("img") || (t.closest(".proof-btn") && t.closest(".proof-btn").querySelector("img"));
    if (img) { src = img.currentSrc || img.src; alt = img.alt; }
    else if (t.closest(BG)) src = bgUrl(t.closest(BG));
    else if (t.closest(".hero") && !t.closest("button, a, input, h1, p")) src = bgUrl(document.querySelector("#heroImg"));
    if (!src) return;
    e.preventDefault(); e.stopPropagation();
    open(src, alt);
  }, true);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !box.hidden) { e.stopPropagation(); close(); }
  }, true);
})();
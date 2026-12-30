/* Akun saya (admin): ganti nama pengguna dan kata sandi */
(() => {
  const b = document.createElement("button");
  b.className = "nav-item"; b.textContent = "Akun saya"; b.hidden = true;
  $("#nav").appendChild(b);
  setInterval(() => { b.hidden = ME.role !== "admin"; }, 500);
  b.onclick = () => openModal({
    title: "Akun saya", small: true,
    body: `<form id="accForm" style="display:grid;gap:10px">
      ${field("Nama pengguna", `<input name="username" required pattern="[a-z0-9]{3,20}" value="${esc(ME.label || "")}">`)}
      ${field("Kata sandi saat ini", `<input name="old" type="password" required autocomplete="current-password">`)}
      ${field("Kata sandi baru", `<input name="pass" type="password" minlength="8" autocomplete="new-password">`, "Kosongkan bila tidak diganti.")}
      <button class="btn primary" type="submit">Simpan</button></form>`,
    mount(root) {
      $("#accForm", root).addEventListener("submit", async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(e.target)), u = auth.currentUser;
        try {
          await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, f.old));
          if (f.username !== ME.label) {
            const logins = db.collection("logins");
            if ((await logins.doc(f.username).get()).exists) throw new Error("Nama pengguna sudah dipakai.");
            const w = db.batch();
            w.set(logins.doc(f.username), { email: u.email, uid: u.uid });
            if (ME.label) w.delete(logins.doc(ME.label));
            w.update(db.collection("admins").doc(u.uid), { username: f.username });
            await w.commit();
            ME.label = f.username; $("#who").textContent = f.username;
          }
          if (f.pass) await u.updatePassword(f.pass);
          closeModal(); toast("Akun diperbarui.");
        } catch (x) { toast(x.code === "auth/wrong-password" || x.code === "auth/invalid-credential" ? "Kata sandi saat ini salah." : x.message); }
      });
    }
  });
})();

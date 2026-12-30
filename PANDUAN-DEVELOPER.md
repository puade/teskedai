# Pemasangan
1. Firebase Console > Authentication > Users > Add user: email Anda + kata sandi kuat. Salin UID-nya.
2. Di firestore.rules ganti GANTI_UID_DEVELOPER dengan UID itu.
3. Unggah semua file, lalu: firebase deploy --only firestore:rules
4. Buka developer.html, buat akun admin, serahkan ke pemilik kedai (minta segera ganti kata sandi).
5. HAPUS user admin@gmail.com di Authentication.

Lupa kata sandi admin: nonaktifkan akun lama, buat akun baru dengan nama pengguna lain.
Tes di tests/rules.test.js masih memakai admin lama dan perlu disesuaikan.

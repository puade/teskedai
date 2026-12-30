# Perubahan 20261227l: nama petugas di struk
- Struk yang dicetak admin memuat Kasir, Dapur, Bar, Waitress. Struk yang dicetak selain admin hanya memuat Kasir.
- Tombol "Cetak struk" di halaman Pesanan tidak tampil untuk waitress.
- File berubah: `admin.js`, `admin.html`, `staf.html`. Aturan Firestore tidak berubah.

---

# Perubahan 20261227b: bar status di atas navigasi bawah
- Bar status pelanggan (`#stateBar`: "Scan QR di mejamu untuk memesan.", kedai tutup, sesi berakhir, menunggu persetujuan gabung) kini menempel tepat di atas `#bottomNav`, tidak lagi di bawah header.
- Bila bar keranjang ikut tampil, bar keranjang digeser ke atas bar status. Tinggi bar status dibaca otomatis (teks panjang boleh 2-3 baris), dan ruang kosong di akhir daftar menu ditambah agar menu terbawah tidak tertutup.
- File berubah: `index.html` (letak elemen), `style.css`, `app.js`. Hanya tampilan, aturan Firestore tidak berubah.
- Belum diuji di browser. Cek di HP: buka `index.html` tanpa `?meja=`, lalu dengan QR meja yang valid (bar harus hilang), dan coba dengan 1 item di keranjang pada kedai yang sedang tutup.

---

# Perubahan 20261227: hemat baca Firestore
- Panel admin/staf (`admin.js`) tidak lagi memuat seluruh riwayat tiap kali dibuka: pesanan dan pembayaran hanya 2 hari terakhir (kemarin + hari ini), maks. 150 / 100 dokumen; chat maks. 30; kritik & saran maks. 50. Atur di konstanta `LOAD` (dekat `startListeners`). Riwayat lama tetap ada di menu Rekap.
- Aplikasi pelanggan (`app.js`) hanya membaca dokumen meja dari QR (1 baca), bukan seluruh koleksi `tables`. Bila meja tidak ketemu, otomatis memakai cara lama.
- File berubah: `admin.js`, `app.js`, `admin.html`, `staf.html`, `index.html` (nomor versi). Aturan Firestore TIDAK berubah, tidak perlu deploy rules, dan tidak butuh indeks baru.
- Perangkat yang dibiarkan menyala berhari-hari tetap memakai batas "2 hari" sejak terakhir dimuat; muat ulang sekali sehari bila perlu.
- Belum diuji terhadap Firebase sungguhan (hanya cek sintaks). Uji: buka panel admin dan kasir, buat 1 pesanan dari HP lewat QR, pastikan pesanan muncul dan status bisa diubah.

---

# Perubahan 20261223b: modal gabung meja
- Modal di tengah layar dengan latar gelap, input dan tombol bergaya baru, nama pembuka meja ditampilkan.
- File berubah: `join.js`, `style.css`, `index.html`, `firestore.rules`.
- Wajib terbitkan aturan: `firebase deploy --only firestore:rules` (koleksi baru `tableHosts`). Belum diuji di emulator.

---

# Perubahan 20261223a

## Pasang (urutan penting)
1. Salin SEMUA file ke hosting (termasuk file baru `voice.js`).
2. Terbitkan aturan: `firebase deploy --only firestore:rules`.
3. Panel admin > Pengaturan > Mode pembayaran: pilih **Pelanggan memilih: Bayar Sekarang atau Bayar Nanti**, lalu Simpan.
4. Di panel admin, klik **Aktifkan suara** sekali setiap kali halaman dibuka/dimuat ulang.

## Isi
- Pelanggan: Pesan Sekarang -> Bayar Sekarang / Bayar Nanti; menu Kritik/Saran di navigasi bawah.
- Admin: ubah jumlah (pensil) dan batalkan item (x), cetak struk 58/80 mm, halaman Kritik & Saran, pengumuman suara.
- Rekap: bagian dan sheet "Pembatalan" (layar, Excel, PDF).
- Perbaikan: catatan pesanan tidak lagi terhapus saat keranjang digambar ulang; kotak refund kini tampil untuk pesanan yang dibayar lewat tagihan meja.

## Catatan
- Aturan Firestore BELUM diuji di emulator. Uji dengan `tests/rules.test.js` sebelum dipakai di kedai.
- Tombol hapus (ikon tempat sampah) menghilangkan pesanan dari Rekap. Untuk pembatalan pakai **Batalkan**.

---

# Perubahan keamanan: validasi harga di server + kunci QR meja

## 1. Total pesanan divalidasi server (tanpa Cloud Functions)
- Panel admin menyalin harga menu aktif ke dokumen `settings/prices` (otomatis, tiap menu berubah; muncul toast "Harga menu disinkronkan").
- `firestore.rules` menolak pesanan bila ada item yang id/nama/harganya tidak sama dengan daftar itu, qty bukan bilangan bulat 1..99, atau `total` tidak sama dengan jumlah item. Batas 12 jenis menu per pesanan (keranjang pelanggan ikut dibatasi).
- Bila admin mengubah harga saat pelanggan sedang membuka menu, pesanan ditolak dan aplikasi memuat ulang menu lalu meminta pelanggan memeriksa keranjang.
- Tagihan meja (mode bayar setelah makan): admin kini mendapat konfirmasi bahaya bila total tagihan tidak sama dengan jumlah pesanan di server.

## 2. QR meja memuat kunci rahasia
- Tiap meja punya kunci acak di `tableKeys/{idMeja}` (hanya admin yang bisa membaca). QR menjadi `index.html?meja=ID&k=KUNCI`.
- Membuka sesi baru = satu batch yang menulis tiket `sessionTickets/{idMeja}` dan memperbarui meja. Aturan memeriksa kunci di tiket terhadap kunci meja di server; tiket hanya berlaku pada batch yang sama.
- Admin: tombol **Ganti kunci** di jendela QR (bila QR bocor). Kunci dibuat otomatis untuk meja lama saat panel admin dibuka.

## Urutan pemasangan (penting)
1. Salin semua file ke hosting.
2. Terbitkan aturan: `firebase deploy --only firestore:rules`.
3. **Login ke panel admin sekali.** Ini membuat `settings/prices` dan kunci semua meja. Sebelum itu pelanggan belum bisa memesan.
4. Buka menu Meja, **cetak ulang semua QR** (QR lama tanpa kunci tidak bisa membuka sesi baru).
5. Jalankan uji aturan (lihat `tests/rules.test.js`) di emulator sebelum dipakai di kedai.

## Batasan yang masih ada (jujur)
- `sessionId` meja yang sedang terisi masih terbaca publik (koleksi `tables` dibaca pelanggan). Orang yang memantau Firestore bisa menumpang memesan ke meja yang sedang terisi. Penutupnya: Firebase Anonymous Auth + daftar anggota sesi (perubahan lebih besar, tahap berikutnya).
- Pelanggan kedua yang bergabung ke sesi yang sudah hidup tidak memerlukan kunci (ia hanya membaca sesi yang ada).
- Pembayaran tagihan (`payments`) tetap berisi total dari HP pelanggan; pengamannya konfirmasi admin di atas.
- Aturan ini belum dijalankan di emulator pada sesi pembuatan (emulator tidak bisa diunduh di lingkungan kerja). Uji dulu.

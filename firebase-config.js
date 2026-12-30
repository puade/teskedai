/* ==========================
   Konfigurasi Firebase & Cloudinary
   Dipakai bersama oleh index.html (pelanggan) dan admin.html.
   Catatan: kunci Firebase web memang publik. Keamanan data diatur
   oleh aturan Firestore (lihat firestore.rules), bukan oleh kunci ini.
   ========================== */

const firebaseConfig = {
  apiKey: "AIzaSyBl2YlXE37zI8syWss3a0kr03quRkfBmqU",
  authDomain: "kedai-8488c.firebaseapp.com",
  projectId: "kedai-8488c",
  storageBucket: "kedai-8488c.firebasestorage.app",
  messagingSenderId: "432098847035",
  appId: "1:432098847035:web:cc2422537d649dae642f1e"
};

firebase.initializeApp(firebaseConfig);
let db = firebase.firestore();

// Upload gambar (unsigned preset harus berstatus "Unsigned" di dashboard Cloudinary)
const CLOUDINARY = {
  cloudName: "cdjv5ecm",
  uploadPreset: "kedai2026",     // gambar menu/logo (admin)
  proofPreset: "kedai2026-bukti"     // bukti transfer pelanggan (preset unsigned terpisah)
};

console.info("Kedai build 20261223a (bayar sekarang/nanti, batal item, suara)");
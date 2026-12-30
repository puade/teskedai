/* ==========================
   DATA DUMMY - Outletmu
   Ganti URL "img" dengan foto lokal (mis. "img/americano.jpg") bila perlu.
   Jika gambar gagal dimuat, kartu otomatis menampilkan placeholder.
   ========================== */

const U = (id) => `image/${id}?auto=format&fit=crop&w=700&q=75`;

const OUTLET = {
  brandName: "Bohulo Camp",   // teks di header (kosongkan jika logo sudah memuat nama)
  logo: "",                  // URL logo brand (diunggah lewat admin > Pengaturan)
  name: "Masa Rehat",
  tagline: "Jeda sebentar kerjamu, beri stimulan agar fokus terjaga!",
  badge: "Demo POS Basic",
  meja: "Meja 01",
  jamBuka: "08.00 - 22.00",
  area: "Indoor",
  sesi: "2 jam",
  heroImg: ""
};

const CATEGORIES = ["Semua", "Kopi", "Non Coffee", "Snack", "Makanan", "Dessert"];

const MENU = [
  // Kopi
  { id: 1,  name: "Kopi Susu Gula Aren", price: 22000, cat: "Kopi", fav: true, best: true, img: "", desc: "Espresso, susu segar, dan gula aren" },
  { id: 2,  name: "Americano Hot",       price: 20000, cat: "Kopi", fav: true, img: "", desc: "Espresso dengan air panas" },
  { id: 3,  name: "Cafe Latte",          price: 24000, cat: "Kopi", fav: true, img: "", desc: "Espresso dengan susu steamed dan latte art" },
  { id: 4,  name: "Cappuccino",          price: 23000, cat: "Kopi", fav: true, img: "", desc: "Espresso, susu, dan foam tebal" },
  { id: 5,  name: "Espresso Double",     price: 18000, cat: "Kopi", img: "", desc: "Dua shot espresso pekat" },
  { id: 6,  name: "Es Kopi Hitam",       price: 19000, cat: "Kopi", img: "", desc: "Kopi hitam dingin yang menyegarkan" },
  { id: 7,  name: "Caramel Macchiato",   price: 28000, cat: "Kopi", img: "", desc: "Susu vanila, espresso, dan saus karamel" },

  // Non Coffee
  { id: 8,  name: "Matcha Latte",        price: 26000, cat: "Non Coffee", img: "", desc: "Matcha premium dengan susu" },
  { id: 9,  name: "Chocolate Ice",       price: 24000, cat: "Non Coffee", img: "", desc: "Cokelat pekat dengan es dan susu" },
  { id: 10, name: "Thai Tea",            price: 20000, cat: "Non Coffee", img: "", desc: "Teh Thailand manis creamy" },
  { id: 11, name: "Lemon Tea",           price: 17000, cat: "Non Coffee", img: "", desc: "Teh dengan perasan lemon segar" },

  // Snack
  { id: 12, name: "Kentang Goreng",      price: 18000, cat: "Snack", img: "", desc: "Kentang goreng renyah dengan saus" },
  { id: 13, name: "Roti Bakar Cokelat",  price: 19000, cat: "Snack", img: "", desc: "Roti bakar dengan selai cokelat dan keju" },
  { id: 14, name: "Pisang Goreng",       price: 15000, cat: "Snack", img: "", desc: "Pisang goreng crispy dengan topping madu" },
  { id: 15, name: "Croissant Butter",    price: 22000, cat: "Snack", img: "", desc: "Croissant butter hangat yang berlapis" },

  // Makanan
  { id: 16, name: "Nasi Ayam Geprek",    price: 28000, cat: "Makanan", fav: true, layout: "row", img: "", desc: "Ayam geprek pedas dengan nasi hangat & lalapan" },
  { id: 17, name: "Nasi Goreng Spesial", price: 30000, cat: "Makanan", layout: "row", img: "", desc: "Nasi goreng dengan telur, ayam, dan acar" },
  { id: 18, name: "Mie Goreng Jawa",     price: 27000, cat: "Makanan", layout: "row", img: "", desc: "Mie goreng bumbu khas Jawa dengan telur" },
  { id: 19, name: "Chicken Katsu Rice",  price: 32000, cat: "Makanan", layout: "row", img: "", desc: "Ayam katsu crispy dengan saus dan nasi" },

  // Dessert
  { id: 20, name: "Tiramisu Cup",        price: 26000, cat: "Dessert", img: "", desc: "Lapisan krim mascarpone dan kopi" },
  { id: 21, name: "Brownies Ice Cream",  price: 27000, cat: "Dessert", img: "", desc: "Brownies hangat dengan es krim vanila" },
  { id: 22, name: "Cheesecake Slice",    price: 29000, cat: "Dessert", img: "", desc: "Cheesecake lembut dengan saus berry" }
];

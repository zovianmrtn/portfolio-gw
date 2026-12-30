# DESIGN — Retro Workstation Portfolio

## 1. Art direction
**Tema:** personal network engineer workstation, terinspirasi Windows 98.

Jangan membuat clone OS yang rumit. Buat portfolio yang terasa seperti desktop Windows 98 yang dirancang dengan teliti: chrome jendela klasik, title bar biru, tombol bevel, ikon pixel/desktop, taskbar, Start menu, dan wallpaper gelap bernuansa network terminal.

## 2. Visual hierarchy
- Hero/desktop harus langsung menampilkan nama dan role.
- Ikon desktop membuka jendela konten.
- Jendela About atau Welcome terbuka secara default.
- Sediakan satu jendela/area "Network Status" dekoratif, tetapi jangan menampilkan data jaringan operasional asli.
- CTA utama: View Experience dan Contact.
- 3D lanyard/ID card menjadi objek visual hero, bukan latar yang mengganggu teks.

## 3. Visual language
- Base: abu-abu klasik ala Windows 98.
- Title bar: biru tua ke biru terang, teks putih.
- Surface: bevel/highlight/shadow khas UI era 90-an.
- Wallpaper: navy/charcoal dengan grid, titik, atau ilustrasi jalur jaringan yang halus.
- Typography: font UI sans-serif yang mendekati sistem klasik; monospace untuk label terminal/status.
- Gunakan 98.css sebagai fondasi, lalu override seperlunya agar hasil konsisten dan tidak tampak seperti demo komponen mentah.

## 4. Desktop layout
- Full viewport desktop.
- Ikon: My Profile, Experience, Network Lab, Projects, Skills, Contact, Resume (hanya jika PDF CV final tersedia).
- Taskbar tetap di bawah.
- Start menu berisi navigasi ringkas dan identitas.
- Window manager minimal: open, close, minimize, focus/z-index, drag.
- Jaga batas jendela agar tidak hilang di luar viewport.
- Gunakan ukuran awal dan posisi jendela yang telah diuji pada resolusi desktop umum.

## 5. Lanyard 3D
- Gunakan Three.js melalui React Three Fiber/Drei bila cocok dengan stack.
- Satu lanyard dan satu ID card; hindari scene 3D tambahan.
- Kartu menampilkan nama, role, dan foto profil yang telah disetujui.
- Interaksi drag/swing harus terasa ringan dan tidak menghalangi navigasi.
- Muat secara lazy/dynamic setelah konten inti tersedia.
- Sediakan fallback HTML/CSS atau image statis jika WebGL gagal atau perangkat tidak memadai.
- Hentikan/kurangi render saat tab/scene tidak aktif; gunakan demand rendering bila memungkinkan.
- Batasi DPR dan kompleksitas scene di perangkat mobile.
- Hormati prefers-reduced-motion.

## 6. Mobile behavior
Jangan mengecilkan desktop Windows 98 sampai tidak terbaca.
Pada layar kecil:
- Tampilkan identitas dan CTA lebih dulu.
- Ubah desktop icons menjadi grid/list navigasi.
- Window menjadi panel full-width atau modal/panel yang mudah ditutup.
- Taskbar boleh berubah menjadi bottom navigation sederhana.
- Lanyard 3D diperkecil atau diganti fallback statis.
- Semua kontrol memiliki target sentuh yang cukup besar.
- Tidak boleh ada horizontal overflow.

## 7. Motion
- Animasi buka/tutup jendela singkat dan sederhana.
- Hover/pressed states untuk tombol klasik.
- Sedikit gerak pada lanyard.
- Hindari parallax berat, cursor custom yang mengganggu, animasi teks terus-menerus, dan efek scroll yang membuat konten sulit dibaca.
- Hormati reduced motion.

## 8. Accessibility
- Semua ikon navigasi memiliki label teks/aria-label.
- Fungsi utama bisa digunakan dengan keyboard.
- Focus ring jelas.
- Jangan gunakan warna saja untuk menandai status.
- Kontras teks memadai.
- Sediakan cara keluar/menutup window dengan keyboard.

## 9. Assets
- Foto: minta file foto profil resolusi tinggi dari pemilik; jangan crop foto dari screenshot PDF jika kualitasnya buruk.
- Ikon: gunakan aset konsisten, bukan campuran emoji acak.
- Jangan gunakan logo perusahaan/kampus seolah-olah ada endorsement; gunakan hanya jika pantas dan diizinkan.

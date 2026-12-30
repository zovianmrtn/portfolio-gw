# PRD — Reyhan Zovian Martin Portfolio

## 1. Ringkasan produk
Portfolio personal bilingual yang merepresentasikan Reyhan sebagai Network Engineer dan SysAdmin dengan pengalaman pendukung di full-stack development. Pengalaman utama dibungkus dalam metafora workstation retro Windows 98.

## 2. Tujuan
- Menunjukkan identitas profesional dalam beberapa detik pertama.
- Memudahkan recruiter memahami pengalaman, kemampuan, pendidikan, dan proyek.
- Menampilkan studi kasus teknis yang konkret, bukan sekadar daftar teknologi.
- Memiliki karakter visual yang mudah diingat tanpa mengorbankan keterbacaan, aksesibilitas, dan performa.

## 3. Target pengguna
- Recruiter dan hiring manager IT.
- Network/System Engineer dan praktisi infrastruktur.
- Kolaborator teknis yang ingin melihat proyek dan kemampuan implementasi.

## 4. Positioning
**Primary:** Network Engineer & SysAdmin  
**Supporting:** Full-Stack Developer

Narasi utama: praktisi infrastruktur jaringan yang juga memahami Linux, VPS, container, deployment, monitoring, dan pengembangan aplikasi.

## 5. Konsep pengalaman
Halaman utama terasa seperti desktop Windows 98:
- Desktop dengan wallpaper gelap bernuansa terminal/network diagnostics.
- Ikon desktop untuk membuka jendela About, Experience, Infrastructure, Projects, Skills, dan Contact.
- Taskbar di bagian bawah dengan tombol Start, daftar jendela aktif, dan jam.
- Jendela dapat dibuka, ditutup, diminimize, difokuskan, dan dipindahkan dengan drag pada perangkat yang mendukung.
- Tombol bahasa ID/EN mudah ditemukan.
- Hero memuat identitas dan satu objek 3D lanyard/ID card.

Jangan membangun sistem operasi sungguhan. Ini adalah antarmuka portfolio yang terinspirasi Windows 98.

## 6. Ruang lingkup MVP
### Wajib
- Bilingual Indonesia/English.
- Desktop retro responsif.
- About / profile.
- Experience.
- Infrastructure case studies.
- Projects.
- Skills & certifications.
- Education.
- Contact: email, LinkedIn, GitHub (GitHub URL menunggu konfirmasi).
- Lanyard 3D pada hero dengan fallback statis.
- Navigasi keyboard dasar dan fokus yang terlihat.
- Metadata SEO, favicon, dan Open Graph.
- `prefers-reduced-motion`.
- Tampilan mobile yang nyaman digunakan.

### Tidak termasuk MVP
- Login/admin/CMS.
- Backend/database.
- Visitor analytics yang mengidentifikasi pengunjung.
- Simulasi OS lengkap atau terminal palsu yang mengeksekusi perintah.
- Animasi berat pada seluruh elemen.
- Klaim uptime, skala jaringan, jumlah perangkat, atau dampak bisnis yang belum dibuktikan.

## 7. Konten utama
1. Hero: nama, role, satu kalimat positioning, CTA ke Experience dan Contact.
2. About: ringkasan perjalanan pendidikan dan karier.
3. Experience: GUCC, PLN Icon Plus, SmartClass.
4. Infrastructure: studi kasus jaringan kampus dan homelab/VPS.
5. Projects: ZoSpend, Sambal Joelid, dan proyek lain yang disetujui pemilik.
6. Skills: dikelompokkan berdasarkan Networking, Systems & Infrastructure, Development.
7. Education & Certifications.
8. Contact.

## 8. Persyaratan fungsional
- Klik ikon desktop membuka jendela yang sesuai.
- Klik jendela mengaktifkannya dan menaikkan z-index/fokus.
- Tombol minimize, maximize (jika digunakan), dan close bekerja konsisten.
- Taskbar mencerminkan jendela yang terbuka/minimized.
- Bahasa yang dipilih mengubah seluruh konten, bukan hanya label navigasi.
- Link eksternal memiliki tujuan yang benar.
- Email menggunakan `mailto:`.
- Drag tidak menghalangi tombol dan dapat dinonaktifkan/diadaptasi pada touch.
- Lanyard memiliki interaksi yang jelas, tetapi tidak menghalangi CTA atau teks.
- Jika WebGL gagal/tidak tersedia, tampilkan kartu statis yang tetap menarik.

## 9. Non-functional requirements
- Konten utama harus dapat dibaca tanpa menunggu scene 3D.
- Lazy-load scene 3D.
- Hindari render loop terus-menerus ketika scene tidak terlihat atau tidak berubah.
- Optimalkan ukuran tekstur, model, dan bundle.
- Gunakan semantic HTML, label aksesibel, kontras memadai, dan focus state.
- Hormati `prefers-reduced-motion`.
- Mobile-first fallback: jendela menjadi panel/kartu atau tampilan dokumen bertumpuk.
- Jangan mengandalkan hover untuk fungsi penting.

## 10. Acceptance criteria
- Semua jendela utama dapat dibuka dan ditutup.
- Taskbar menampilkan status jendela yang relevan.
- ID/EN berfungsi di semua bagian.
- Pengalaman dan proyek hanya memuat fakta yang telah dikonfirmasi.
- Lanyard dapat dimatikan/fallback tanpa merusak layout.
- Tidak ada horizontal overflow pada lebar 360px, 390px, tablet, dan desktop.
- Semua link kontak valid setelah URL GitHub dikonfirmasi.
- Build, lint, dan pemeriksaan dasar berhasil.

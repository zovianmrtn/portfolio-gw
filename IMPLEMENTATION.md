# IMPLEMENTATION — Codex Technical Plan

## 1. Stack yang disarankan
- React + Vite + TypeScript.
- CSS biasa/CSS modules untuk kontrol detail retro.
- 98.css sebagai fondasi komponen Windows 98.
- Three.js + React Three Fiber + Drei hanya untuk lanyard.
- Framer Motion/Motion tidak perlu ditambahkan di awal; gunakan CSS transitions untuk interaksi sederhana.
- Konten dipisahkan dari komponen dalam file data/locale agar bilingual mudah dirawat.

Jangan memasang seluruh library animasi sekaligus. Pilih dependency berdasarkan kebutuhan nyata.

## 2. Struktur awal yang disarankan
```text
src/
  app/
    App.tsx
    window-manager/
      WindowManager.tsx
      windowTypes.ts
  components/
    Desktop.tsx
    DesktopIcon.tsx
    Taskbar.tsx
    StartMenu.tsx
    RetroWindow.tsx
    LanguageToggle.tsx
  windows/
    AboutWindow.tsx
    ExperienceWindow.tsx
    InfrastructureWindow.tsx
    ProjectsWindow.tsx
    SkillsWindow.tsx
    ContactWindow.tsx
  scenes/
    LanyardScene.tsx
    LanyardFallback.tsx
  content/
    id.ts
    en.ts
    projects.ts
    experience.ts
  styles/
    tokens.css
    desktop.css
    windows.css
  assets/
```

## 3. Window manager behavior
- Simpan daftar window terbuka dalam state.
- Setiap window memiliki id, title, component key, position, size, z-index, dan minimized state.
- Klik title bar mengaktifkan window.
- Close menghapus window dari daftar aktif.
- Minimize menyembunyikan window tetapi tetap ada di taskbar.
- Taskbar click mengembalikan/fokus window.
- Cegah duplikasi window untuk jenis konten yang sama kecuali memang diinginkan.
- Drag hanya dari title bar; tombol kontrol tidak memulai drag.
- Batasi posisi agar title bar tetap dapat dijangkau.
- Pada touch, gunakan panel/mobile mode alih-alih drag desktop.

## 4. Three.js implementation
- Dynamic import/lazy load LanyardScene.
- Fallback jika WebGL context gagal.
- Batasi DPR, ukuran canvas, texture resolution, dan jumlah objek.
- Gunakan render-on-demand atau invalidation jika scene tidak membutuhkan animasi terus-menerus.
- Jangan memuat scene 3D sebelum hero/halaman utama siap.
- Pastikan pointer capture dan drag gesture tidak mengganggu CTA.
- Uji dengan reduced motion dan mobile viewport.

## 5. Performance and quality
- Periksa bundle size.
- Hindari render ulang seluruh desktop ketika pointer bergerak.
- Hindari interval animasi JavaScript yang tidak perlu.
- Gunakan gambar terkompresi dan ukuran responsif.
- Uji Chrome desktop dan mobile emulation.
- Periksa console untuk WebGL, hydration/runtime, dan asset errors.
- Tambahkan lint, typecheck, build, dan test script yang sesuai.

## 6. SEO and deployment
- Title: Reyhan Zovian Martin — Network Engineer & SysAdmin.
- Meta description bilingual atau default bahasa Indonesia.
- Open Graph image.
- Canonical URL: https://zvnmrtn.my.id/ (konfirmasi domain sebelum publikasi).
- Favicon retro sederhana.
- Jangan masukkan email atau informasi pribadi tambahan di metadata yang tidak perlu.
- Deploy ke VPS melalui reverse proxy yang sudah dimiliki setelah build dan review selesai.

## 7. Milestones
### M1 — Static shell
Desktop background, icons, taskbar, default About window, bilingual toggle. Tanpa 3D.

### M2 — Window manager
Open/close/minimize/focus/drag dan keyboard behavior.

### M3 — Content
Masukkan konten terverifikasi dari CONTENT.md. Tandai placeholder yang belum lengkap.

### M4 — Lanyard
Integrasi scene 3D, lazy loading, fallback, reduced motion, mobile quality cap.

### M5 — Responsive and accessibility
Mobile panel behavior, keyboard, focus, contrast, no overflow.

### M6 — QA and deployment
Lint, typecheck, build, link check, viewport checks, performance pass, deploy.

## 8. Instruksi awal untuk Codex
Baca README.md, PRD.md, CONTENT.md, DESIGN.md, dan IMPLEMENTATION.md terlebih dahulu. Jangan langsung menulis seluruh aplikasi. Mulai dengan memeriksa repository dan menyampaikan rencana file/komponen. Implementasikan milestone M1 saja, jalankan build, lalu laporkan file yang berubah dan hasil pemeriksaan. Jangan mengarang data profil atau proyek.

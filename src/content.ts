export const profile = {
  name: 'Reyhan Zovian Martin',
  role: 'Network Engineer & SysAdmin',
}

export const socials = [
  {name:'GitHub', href:'https://github.com/zovianmrtn'},
  {name:'LinkedIn', href:'https://www.linkedin.com/in/zovianmartin/'},
]

export const copy = {
  id: {
    controls: ['Minimalkan','Maksimalkan','Pulihkan','Tutup'],
    pending: 'Konten bagian ini sedang disiapkan.',
    shortcuts: ['Profil Saya', 'Pengalaman', 'Lab Jaringan', 'Proyek', 'Keahlian', 'Kontak'],
    about: 'Tentang Saya',
    photoAlt: 'Reyhan dengan laptop di bawah rak perangkat jaringan.',
    intro: 'Saya mengelola infrastruktur jaringan dan sistem agar layanan tetap andal. Saya juga membangun aplikasi full-stack untuk menyelesaikan masalah sehari-hari.',
    experience: 'Lihat pengalaman',
    language: 'Bahasa',
    start: 'Mulai',
  },
  en: {
    controls: ['Minimize','Maximize','Restore','Close'],
    pending: 'This section is being prepared.',
    shortcuts: ['My Profile', 'Experience', 'Network Lab', 'Projects', 'Skills', 'Contact'],
    about: 'About Me',
    photoAlt: 'Reyhan with a laptop beneath a wall-mounted network rack.',
    intro: 'I manage network infrastructure and systems to keep services reliable. I also build full-stack applications to solve everyday problems.',
    experience: 'View experience',
    language: 'Language',
    start: 'Start',
  },
}
export type Locale = keyof typeof copy
export type Copy = typeof copy[Locale]

import { Certificate, Education, BlogPost, SocialLink } from "./types";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/NextsuXD",
    username: "NextsuXD",
    platform: "github",
  },
  {
    name: "Instagram",
    url: "https://instagram.com/bahrul_izzudin",
    username: "@bahrul_izzudin",
    platform: "instagram",
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@nextsuxd",
    username: "@nextsuxd",
    platform: "tiktok",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/6288985651476",
    username: "+62 889-8565-1476",
    platform: "whatsapp",
  },
  {
    name: "Email",
    url: "mailto:bahrulilmiizzudin18@gmail.com",
    username: "bahrulilmiizzudin18@gmail.com",
    platform: "email",
  }
];

export const EDUCATION_DATA: Education[] = [
  {
    id: "edu_1",
    degree: "Sekolah Menengah Pertama (SMP)",
    institution: "SMP Negeri 1 Sentolo",
    major: "Mata Pelajaran Umum & Pemrograman Dasar",
    period: "2023 - Sekarang",
    status: "Aktif",
    description: "Fokus pada pendidikan menengah pertama dan aktif mempelajari rekayasa perangkat lunak serta desain web secara otodidak. Mengikuti ekstrakurikuler sains, teknologi, dan aktif berkarya di komunitas NextsuXD."
  },
  {
    id: "edu_2",
    degree: "Sekolah Dasar (SD)",
    institution: "SD Negeri 1 Sentolo",
    major: "Pendidikan Dasar",
    period: "2017 - 2023",
    status: "Lulus",
    description: "Memulai dasar ketertarikan di bidang komputer, desain grafis komputer sederhana, serta logika berhitung."
  }
];

export const CERTIFICATES_DATA: Certificate[] = [
  {
    id: "cert_1",
    title: "Juara 3 Street Parade Klasmen Display SMP",
    issuer: "Kejuaraan Drum Band Indonesia Kabupaten Kulon Progo",
    date: "Oktober 2024",
    credentialId: "KDBI-KP-III-SMP",
    credentialUrl: "#",
    category: "Prestasi / Non-Akademik"
  },
  {
    id: "cert_2",
    title: "Belajar Membuat Aplikasi Web dengan React",
    issuer: "Dicoding Indonesia",
    date: "Maret 2025",
    credentialId: "REACT-DEC-872A",
    credentialUrl: "https://dicoding.com",
    category: "Frontend Dev"
  },
  {
    id: "cert_3",
    title: "Responsive Web Design Certification",
    issuer: "freeCodeCamp",
    date: "Mei 2024",
    credentialId: "FCC-RESP-1109",
    credentialUrl: "https://freecodecamp.org",
    category: "Design"
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "post_1",
    title: "Membangun Portofolio Minimalis yang Elegan dengan Tailwind CSS v4",
    excerpt: "Bagaimana cara menyusun landing page super cepat dengan Tailwind CSS v4, performa maksimal, dan kombinasi warna cyan-indigo yang memanjakan mata.",
    content: "Desain minimalis bukan sekadar menghilangkan elemen, melainkan merancang tata letak secara cermat dengan mengutamakan keseimbangan ruang negatif (whitespace), tipografi yang tajam, dan palet warna kontras tinggi. \n\nDi artikel ini, kita akan membahas transisi asyik menggunakan Tailwind CSS v4, kegunaan framework anyar ini dalam mempercepat kompilasi CSS, serta resep memilih kontras warna terbaik untuk mata.\n\n### Mengapa Workspace Cyan & Indigo?\nCyan memberikan sentuhan modern neon-tech, sedangkan Indigo menyeimbangkannya dengan ketenangan malam yang solid (dark-depth). Desain ini sangat cocok untuk software engineer yang menginginkan profil berkarakter tanpa terkesan norak.\n\n### Kunci Keberhasilan Portofolio Minimalis:\n1. **Porsi Spasi Seragam**: Gunakan kelipatan padding Tailwind yang konsisten (`p-4`, `p-6`, `p-8`).\n2. **Kurangi Border, Maksimalkan Kontras**: Gunakan latar belakang yang sedikit berbeda untuk memisahkan konten (misalnya `zinc-900` vs `zinc-950`).\n3. **Efek Goyang/Micro-Animations**: Sedikit pergeseran sumbu-Y saat hover pada tautan akan membuat portofolio lebih bernyawa.",
    date: "04 Juni 2026",
    readTime: "4 menit baca",
    category: "Design & Desain",
    likes: 18,
    comments: [
      {
        id: "c1",
        author: "Rendra Kurnia",
        text: "Desain portofolio NextsuXD emang juara banget! Palet warna cyan-indigo-nya bener-bener estetik, adem di mata.",
        date: "05 Juni 2026"
      },
      {
        id: "c2",
        author: "Siti Rahma",
        text: "Artikel yang insightful! Boleh bagi tips cara mengoptimalkan font Inter di web seluler?",
        date: "06 Juni 2026"
      }
    ],
    tags: ["TailwindCSS", "Desain Web", "Minimalis", "Frontend"]
  },
  {
    id: "post_2",
    title: "Mengapa React 19 Mengubah Cara Kita Mengelola State Aplikasi",
    excerpt: "Ulasan mendalam mengenai fitur anyar di React 19 seperti Server Components, hooks 'useActionState', dan optimasi form handling tanpa boilerplate berat.",
    content: "React 19 hadir dengan segudang perombakan revolusioner yang meminimalkan boilerplate penulisan form dan penanganan asynchronous state.\n\nSalah satu fitur andalannya adalah `useActionState`, yang mengizinkan kita memetakan response server secara langsung dalam hook sederhana. Ditambah lagi, compiler React yang otomatis menyematkan memoization (tidak perlu `useMemo` dan `useCallback` membosankan lagi!)\n\n### Kelebihan Utama React 19:\n- **Instant Action Handlers**: Tidak ada lagi status `loading` manual yang berlebihan.\n- **Built-in Document Metadata**: Manajemen judul halaman (`<title>`) langsung di dalam komponen.\n- **Native Asset Loading**: Mempercepat load gambar dan stylesheet tanpa flash of unstyled content.\n\nKita menerapkan standar modern ini pada portofolio NextsuXD demi performa termulus di berbagai gawai pengunjung.",
    date: "01 Mei 2026",
    readTime: "6 menit baca",
    category: "Web Development",
    likes: 24,
    comments: [
      {
        id: "c3",
        author: "Ahmad Rizky",
        text: "Akhirnya bisa say goodbye sama useMemo yang ribet. Keren penjelasannya gan!",
        date: "02 Mei 2026"
      }
    ],
    tags: ["React 19", "JavaScript", "Tech Trends"]
  },
  {
    id: "post_3",
    title: "Panduan Menjadi Freelance Developer yang Dicari Klien Internasional",
    excerpt: "Tips praktis membangun personal branding, menyusun dokumen portofolio interaktif, dan cara efektif menentukan harga jasa programming Anda.",
    content: "Banyak developer berbakat yang gagal mendapatkan klien bukan karena kurangnya skill teknis, melainkan karena pengemasan profil yang ala kadarnya.\n\nKlien internasional menghargai kejujuran akademis, kejelasan komunikasi, dan kelincahan respons. Maka dari itu, memiliki kanal interaktif seperti formulir kontak responsif dan tautan WhatsApp instan di portofolio Anda adalah aset berharga.\n\n### Langkah Memulai Branding Mandiri:\n1. **Buat Hub Navigasi Satu Pintu**: Hubungkan GitHub, Instagram, Tiktok, dan Email Anda dalam satu layar ringkas.\n2. **Tunjukkan Sertifikat Sahih**: Pajang sertifikasi (seperti BNSP atau Cisco) untuk memberi jaminan kepercayaan instan.\n3. **Tulislah Blog**: Dengan menulis blog, Anda membuktikan bahwa Anda memahami konsep teknologi secara fundamental, bukan sekadar pengetik kode.",
    date: "15 April 2025",
    readTime: "5 menit baca",
    category: "Personal Branding",
    likes: 31,
    comments: [
      {
        id: "c4",
        author: "Kevin Chandra",
        text: "Setuju banget. Kontak yang gampang dihubungi (kayak WA & email langsung) itu game changer buat dapetin dealing cepet.",
        date: "18 April 2025"
      }
    ],
    tags: ["Freelancing", "Career", "Personal Brand"]
  }
];

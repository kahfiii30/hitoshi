export const siteData = {
  theme: 'luxury', // Options: luxury, minimal, soft

  personal: {
    name: 'Hitoshi',
    brand: 'Hitoshi',
    logoUrl: '/logo.png',
    role: 'Digital Designer & Creative Web Builder',
    headline: 'Selamat Datang di Portofolio Hitoshi. Di sini, ide visual bertemu dengan eksekusi digital yang premium.',
    subheadline: 'Saya membantu bisnis lokal, creator, dan personal brand memecahkan masalah operasional dan penjualan melalui desain konten, website, dashboard, dan sistem digital yang dirancang khusus untuk kebutuhan Anda.',
    badge: 'Available for Freelance Project',
    stats: [
      { value: '50+', label: 'Visual Content Created' },
      { value: '10+', label: 'Digital Project Concepts' },
      { value: '1+', label: 'Year Creative Experience' },
      { value: 'SMD', label: 'Based in Samarinda' } // Condensed label for design
    ],
    about: [
      'Saya adalah digital designer dan creative web builder yang berfokus pada desain visual, konten promosi, portfolio website, dan sistem digital untuk membantu bisnis tampil lebih profesional. Saya terbiasa membuat desain promosi produk, mengelola kebutuhan konten digital, menyusun tampilan yang rapi, serta membangun konsep website dan dashboard menggunakan tools modern.',
      'Fokus saya bukan hanya membuat desain yang bagus secara visual, tetapi juga membuat tampilan yang mudah dipahami, punya tujuan bisnis, dan membantu brand terlihat lebih dipercaya oleh calon customer.'
    ],
    values: [
      { title: 'Clean Visual', description: 'Desain yang rapi, elegan, dan menonjolkan kualitas brand.' },
      { title: 'Business Focused', description: 'Bukan sekadar indah, tapi membantu mencapai tujuan bisnis.' },
      { title: 'Digital System', description: 'Membangun sistem dan workflow yang efisien dan terstruktur.' },
      { title: 'Mobile First', description: 'Optimalisasi tampilan di perangkat mobile.' }
    ],
    avatarUrl: '', // Add an avatar URL here
  },

  contact: {
    email: 'hitoshinakamotoo@gmail.com',
    whatsapp: '6287773510503',
    instagram: 'https://instagram.com/hitoshi.studio',
    linkedin: 'https://linkedin.com/in/hitoshistudio',
    cvUrl: '#',
    ctaHeading: 'Punya project yang ingin dibuat lebih rapi dan premium?',
    ctaSubtext: 'Diskusikan kebutuhan desain, website, portfolio, atau sistem digital kamu.',
  },

  skills: {
    design: ['Canva Design', 'Social Media Design', 'Product Promotion Design', 'UI Layout', 'Landing Page Design', 'Brand Presentation'],
    web: ['React', 'Vite', 'Tailwind CSS', 'Supabase'],
    workflow: ['Google Drive Workflow', 'Automation Planning'],
    business: ['Marketplace Content', 'WhatsApp Business Concept', 'Copywriting Dasar', 'Meta & Instagram Ads']
  },

  experience: [
    {
      id: 1,
      role: 'Head Store & Admin Design',
      company: 'OG Store Samarinda',
      period: '2025 - Sekarang',
      description: 'Membuat desain promosi produk, konten social media, katalog, price list, dan materi digital untuk kebutuhan penjualan gadget. Terbiasa mengelola visual produk, CTA promosi, serta membuat desain yang clean, premium, dan mudah dipahami customer.'
    },
    {
      id: 2,
      role: 'IT Support Specialist',
      company: 'PT Intinya Teknologi / Selfie Time',
      period: '2024 - 2025',
      description: 'Bertanggung jawab dalam instalasi, pemeliharaan, dan perbaikan sistem teknologi informasi. Menangani troubleshooting perangkat keras maupun perangkat lunak untuk memastikan kelancaran operasional dan keandalan infrastruktur digital perusahaan.'
    },
    {
      id: 3,
      role: 'Food & Beverage Staff',
      company: 'RM Amado Samarinda',
      period: '2023 - 2024',
      description: 'Membentuk dasar kedisiplinan kerja, pelayanan customer, komunikasi, dan kemampuan bekerja dalam tekanan.'
    }
  ],

  projects: [
    {
      id: 1,
      category: 'Social Media Design',
      title: 'OG Store Social Media Design',
      description: 'Desain promosi gadget, price list, carousel Instagram, dan visual campaign untuk kebutuhan penjualan produk.',
      tools: ['Canva', 'Photoshop', 'Copywriting'],
      highlight: 'Membuat desain yang clean, premium, dan fokus pada informasi produk serta CTA.',
      link: '#',
    },
    {
      id: 2,
      category: 'Web App Concept',
      title: 'Dashboard Stok & Penjualan',
      description: 'Konsep dashboard internal untuk mencatat stok, penjualan, pengeluaran, hutang, piutang, dan data harian.',
      tools: ['React', 'Vite', 'Supabase', 'Tailwind CSS'],
      highlight: 'Membantu data bisnis lebih rapi dan mudah dipantau berdasarkan tanggal.',
      link: '#',
    },
    {
      id: 3,
      category: 'Automation Concept',
      title: 'Marketplace Posting Workflow',
      description: 'Konsep workflow untuk membantu input produk, mapping akun, dan antrean posting marketplace/social media.',
      tools: ['Google Drive', 'Spreadsheet', 'Automation Planning'],
      highlight: 'Membuat proses upload dan distribusi konten lebih terstruktur.',
      link: '#',
    },
    {
      id: 4,
      category: 'Website Template',
      title: 'Influencer Digital Media Kit',
      description: 'Template website untuk influencer agar bisa menampilkan profil, rate card, audience stats, portfolio campaign, dan kontak kerja sama dalam satu link.',
      tools: ['React', 'Tailwind', 'Framer Motion'],
      highlight: 'Cocok untuk creator yang ingin terlihat lebih profesional di depan brand.',
      link: '#',
    },
    {
      id: 5,
      category: 'Personal Branding',
      title: 'Personal Portfolio Website',
      description: 'Website portfolio premium untuk pencari kerja, freelancer, creator, dan personal brand.',
      tools: ['React', 'Vite', 'Tailwind CSS'],
      highlight: 'Mudah diganti nama, data, pengalaman, project, dan paket harga.',
      link: '#',
    }
  ],

  services: [
    {
      id: 'social-media',
      icon: 'Palette', // We'll map this to a Lucide icon
      title: 'Social Media Design',
      description: 'Bukan sekadar desain cantik, tapi visual yang dirancang untuk mengatasi masalah interaksi dan konversi pada feed atau promosi Anda.',
      target: 'Toko online, bisnis lokal, gadget store, kuliner, fashion, dan personal brand.',
    },
    {
      id: 'portfolio',
      icon: 'Globe',
      title: 'Portfolio Website',
      description: 'Menyelesaikan kendala personal branding Anda dengan website profesional yang menunjukkan kredibilitas secara instan.',
      target: 'Job seeker, designer, developer, content creator, dan freelancer.',
    },
    {
      id: 'media-kit',
      icon: 'FileStar',
      title: 'Influencer Media Kit',
      description: 'Sistem satu pintu untuk influencer agar tidak perlu repot mengirim rate card manual. Semua data campaign dan kontak terpusat rapi.',
      target: 'Selebgram, TikTok creator, YouTuber, KOL, dan personal brand.',
    },
    {
      id: 'dashboard',
      icon: 'LayoutDashboard',
      title: 'Business Dashboard',
      description: 'Pemecah masalah untuk pencatatan manual yang berantakan. Pantau stok, penjualan, dan arus kas harian dalam satu layar simpel.',
      target: 'UMKM, toko lokal, reseller, dan bisnis kecil.',
    },
    {
      id: 'workflow',
      icon: 'Workflow',
      title: 'Digital Workflow Setup',
      description: 'Mengubah alur kerja yang ruwet menjadi sistem digital otomatis dan terstruktur menggunakan Google Drive, spreadsheet, dan automation.',
      target: 'Bisnis yang ingin kerja lebih efisien dan tidak berantakan.',
    }
  ],

  pricing: [
    {
      id: 'basic',
      name: 'Paket Basic',
      price: 'Rp299.000',
      description: 'Cocok untuk personal profile sederhana.',
      features: [
        '1 halaman website',
        'Hero section',
        'Tentang saya & Skill',
        'Kontak WhatsApp',
        'Desain clean',
        'Revisi 1x'
      ],
      buttonText: 'Pilih Basic',
      isPopular: false,
      isExclusive: false,
    },
    {
      id: 'premium',
      name: 'Paket Premium',
      price: 'Rp599.000',
      description: 'Cocok untuk portfolio profesional.',
      features: [
        'Semua fitur Basic',
        'Section pengalaman',
        'Section project',
        'Section layanan',
        'Animasi halus',
        'Responsive mobile',
        'Revisi 2x'
      ],
      buttonText: 'Pilih Premium',
      isPopular: true,
      isExclusive: false,
    },
    {
      id: 'megah',
      name: 'Paket Megah',
      price: 'Rp999.000',
      description: 'Cocok untuk personal brand yang ingin terlihat lebih profesional dan eksklusif.',
      features: [
        'Semua fitur Premium',
        'Desain luxury custom',
        'Section paket harga',
        'Contact form',
        'Copywriting singkat',
        'CV download button',
        'Optimasi tampilan mobile',
        'Revisi 3x'
      ],
      buttonText: 'Pilih Megah',
      isPopular: false,
      isExclusive: true,
    }
  ],

  process: [
    { title: 'Problem mu apa?', description: 'Kita identifikasi masalah utama yang membuat bisnis Anda terasa jalan di tempat.' },
    { title: 'Kendalanya dimana?', description: 'Kita petakan hal-hal spesifik yang menghambat operasional atau penjualan Anda.' },
    { title: 'Apa yang kamu mau?', description: 'Kita diskusikan visi, target yang ingin dicapai, dan hasil ideal yang Anda harapkan.' },
    { title: 'Gimana sistemnya bekerja?', description: 'Kita rancang alur kerja digital yang rapi untuk mengatasi masalah tersebut dari akar.' }
  ],

  systemTypes: [
    'Website Profil Personal',
    'Portfolio Website',
    'Influencer Media Kit',
    'Katalog Produk Digital',
    'Dashboard Stok & Penjualan',
    'Dashboard Pengeluaran',
    'Sistem Data Harian',
    'Landing Page Jasa',
    'Workflow Google Drive / Spreadsheet',
    'Admin Panel Sederhana'
  ]
};

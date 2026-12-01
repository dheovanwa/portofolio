export type StationId = 'ST-01' | 'ST-02' | 'ST-03' | 'ST-04' | 'ST-05';

export type ProjectCategory = 'AI & ML' | 'Full-Stack' | 'Mobile';

export interface ProjectStation {
  id: StationId;
  name: string;
  coordinates: string;
  status: 'LIVE' | 'ACTIVE' | 'DEPLOYED' | 'FIELD';
  line: 'emerald' | 'red';
  lineLabel: string;
  categories: ProjectCategory[];
  summary: string;
  technicalDetail: string;
  highlights: string[];
  stack: string[];
}

export const PROJECT_STATIONS: ProjectStation[] = [
  {
    id: 'ST-01',
    name: 'NoFake',
    coordinates: '6.201°S 106.781°E',
    status: 'LIVE',
    line: 'emerald',
    lineLabel: 'Full-Stack Web',
    categories: ['Full-Stack', 'AI & ML'],
    summary:
      'Platform verifikasi informasi dan deteksi klaim menyesatkan berbasis web-scraper real-time.',
    technicalDetail:
      'Menggabungkan antarmuka React + TypeScript dengan pipeline web-scraping otomatis dan penyimpanan Firebase untuk mengecek kredibilitas sumber serta merangkum bukti silang secara cepat.',
    highlights: [
      'Pipeline web-scraper terstruktur untuk ekstraksi konten dan metadata sumber.',
      'Sinkronisasi riwayat verifikasi dan state pengguna menggunakan Firebase.',
      'Antarmuka React + TypeScript yang ringan untuk inspeksi bukti klaim.',
    ],
    stack: ['React', 'TypeScript', 'Firebase', 'Web-scraper'],
  },
  {
    id: 'ST-02',
    name: 'DeepPlan',
    coordinates: '6.204°S 106.785°E',
    status: 'ACTIVE',
    line: 'red',
    lineLabel: 'Mobile + ML',
    categories: ['Mobile', 'AI & ML'],
    summary:
      'Aplikasi perencana aktivitas dan penjadwalan adaptif Android dengan dukungan model Python ML.',
    technicalDetail:
      'Klien native Kotlin berkomunikasi dengan layanan analitik Python ML untuk memprediksi prioritas tugas, durasi realistis, dan rekomendasi jadwal harian berbasis pola pengguna.',
    highlights: [
      'Aplikasi Android native berbasis Kotlin dengan arsitektur UI yang responsif.',
      'Layanan Python ML untuk estimasi beban kerja dan penyesuaian jadwal.',
      'Integrasi API terstruktur antara klien mobile dan inference backend.',
    ],
    stack: ['Kotlin', 'Python ML'],
  },
  {
    id: 'ST-03',
    name: 'BINUS Support Chatbot',
    coordinates: '6.200°S 106.783°E',
    status: 'DEPLOYED',
    line: 'red',
    lineLabel: 'LLM Fine-Tuning',
    categories: ['AI & ML'],
    summary:
      'Asisten percakapan akademik dan layanan kampus BINUS hasil fine-tuning LLM di HuggingFace.',
    technicalDetail:
      'Melakukan kurasi dataset FAQ kampus, fine-tuning model bahasa menggunakan ekosistem HuggingFace, dan evaluasi akurasi jawaban agar respons tetap relevan pada konteks administrasi mahasiswa.',
    highlights: [
      'Fine-tuning model LLM domain kampus menggunakan ekosistem HuggingFace.',
      'Kurasi dan pembersihan korpus tanya-jawab akademik serta layanan mahasiswa.',
      'Pengujian relevansi jawaban untuk meminimalkan halusinasi informasi kampus.',
    ],
    stack: ['LLM fine-tuning', 'HuggingFace', 'Python'],
  },
  {
    id: 'ST-04',
    name: 'Serenity',
    coordinates: '6.208°S 106.790°E',
    status: 'LIVE',
    line: 'emerald',
    lineLabel: 'Real-Time TS',
    categories: ['Full-Stack'],
    summary:
      'Aplikasi web interaktif real-time untuk ruang refleksi dan pemantauan kondisi harian.',
    technicalDetail:
      'Dibangun penuh dengan TypeScript dan Firebase real-time database/listeners sehingga pembaruan sesi, catatan, dan status berlangsung instan tanpa reload halaman.',
    highlights: [
      'Arsitektur TypeScript end-to-end dengan kontrak data yang ketat.',
      'Sinkronisasi real-time berbasis Firebase untuk pembaruan sesi langsung.',
      'Antarmuka tenang dan terstruktur untuk interaksi harian yang konsisten.',
    ],
    stack: ['TypeScript', 'Firebase real-time'],
  },
  {
    id: 'ST-05',
    name: 'PreFarm',
    coordinates: '6.212°S 106.795°E',
    status: 'FIELD',
    line: 'emerald',
    lineLabel: 'AgriTech Mobile + ML',
    categories: ['Mobile', 'AI & ML'],
    summary:
      'Aplikasi pertanian cerdas lintas platform untuk pemantauan kondisi lahan dan prediksi panen.',
    technicalDetail:
      'Mengintegrasikan aplikasi mobile Flutter dengan backend Firebase serta model Machine Learning untuk membantu pengambilan keputusan tanam dan deteksi dini anomali lahan.',
    highlights: [
      'Aplikasi mobile lintas platform dengan Flutter untuk penggunaan lapangan.',
      'Integrasi model ML untuk prediksi dan analisis kondisi pertanian.',
      'Penyimpanan data historis dan autentikasi terpusat di Firebase.',
    ],
    stack: ['Flutter', 'Firebase', 'ML'],
  },
];

export interface CompetitionItem {
  name: string;
  year: string;
  track: string;
  note: string;
}

export const COMPETITIONS_2025: CompetitionItem[] = [
  {
    name: 'APAC Solution Challenge',
    year: '2025',
    track: 'Regional Google Developer Track',
    note: 'Membangun solusi berbasis AI & Cloud untuk dampak sosial regional Asia-Pasifik.',
  },
  {
    name: 'Alibaba GenAI Hackathon',
    year: '2025',
    track: 'Generative AI & Cloud',
    note: 'Eksplorasi arsitektur GenAI dan deployment cepat di ekosistem Alibaba Cloud.',
  },
  {
    name: 'TechnoScape',
    year: '2025',
    track: 'BNCC National Tech Competition',
    note: 'Kompetisi rekayasa perangkat lunak nasional di lingkungan BINUS.',
  },
  {
    name: 'Find IT! UGM',
    year: '2025',
    track: 'National IT Competition',
    note: 'Kompetisi teknologi tingkat nasional Universitas Gadjah Mada.',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  code: string;
  focus: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    code: 'AIF-C01',
    focus: 'Foundational AI, ML & Generative AI on AWS',
  },
  {
    title: 'Alibaba Cloud Certified Associate (ACA)',
    issuer: 'Alibaba Cloud',
    code: 'ACA',
    focus: 'Cloud Computing Architecture & Operations',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    code: 'AI-900',
    focus: 'Machine Learning, Computer Vision & NLP Workloads',
  },
  {
    title: 'Sertifikasi Cloud & AI Pendukung',
    issuer: 'Multi-Cloud & ML Programs',
    code: 'VERIFIED',
    focus: 'Sertifikasi lanjutan terkait AI engineering, data, dan deployment cloud',
  },
];

export interface StackGroup {
  group: string;
  items: { name: string; role: string }[];
}

export const TECH_STACK_GROUPS: StackGroup[] = [
  {
    group: 'Core Languages & AI',
    items: [
      { name: 'Python', role: 'ML pipelines, LLM fine-tuning, backend inference' },
      { name: 'Kotlin', role: 'Native Android engineering' },
      { name: 'TypeScript', role: 'Type-safe frontend & full-stack logic' },
      { name: 'HuggingFace', role: 'Fine-tuning & evaluasi model bahasa' },
    ],
  },
  {
    group: 'Frontend & Mobile',
    items: [
      { name: 'React', role: 'Interactive web interfaces & state architecture' },
      { name: 'Flutter', role: 'Cross-platform mobile apps' },
      { name: 'Tailwind CSS', role: 'Utility-first layout & responsive styling' },
    ],
  },
  {
    group: 'Cloud & Real-Time Infra',
    items: [
      { name: 'Cloud (AWS, Alibaba, Azure)', role: 'AI deployment, compute & managed services' },
      { name: 'Firebase', role: 'Real-time database, auth & hosting' },
      { name: 'Web-scraper', role: 'Automated data extraction pipelines' },
    ],
  },
];

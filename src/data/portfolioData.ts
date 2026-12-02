export type StationId = 'ST-01' | 'ST-02' | 'ST-03' | 'ST-04' | 'ST-05';

export const STATION_IDS: readonly StationId[] = [
  'ST-01',
  'ST-02',
  'ST-03',
  'ST-04',
  'ST-05',
];

export function isStationId(val: string | null | undefined): val is StationId {
  return Boolean(val && (STATION_IDS as readonly string[]).includes(val));
}

export function isRealContent(val?: string): val is string {
  return Boolean(val && val.trim().length > 0 && !val.trim().startsWith('['));
}

export type ProjectCategory = 'AI & ML' | 'Full-Stack' | 'Mobile';

export type ProjectStatus = 'LIVE' | 'ACTIVE' | 'DEPLOYED' | 'FIELD';

export const STATUS_DESCRIPTIONS: Record<ProjectStatus, string> = {
  LIVE: 'Aplikasi web aktif dan dapat diakses langsung',
  ACTIVE: 'Dalam pengembangan fitur lanjutan secara aktif',
  DEPLOYED: 'Model dan layanan inference sudah terpasang',
  FIELD: 'Prototipe lapangan siap uji coba',
};

export interface ProjectStation {
  id: StationId;
  name: string;
  platform: string;
  status: ProjectStatus;
  line: 'emerald' | 'red';
  lineLabel: string;
  categories: ProjectCategory[];
  summary: string;
  technicalDetail: string;
  highlights: string[];
  stack: string[];
  demoPlaceholder: string;
  repoPlaceholder: string;
  architectureSpec: string;
  screenshotPlaceholder: string;
}

export const PROJECT_STATIONS: ProjectStation[] = [
  {
    id: 'ST-01',
    name: 'NoFake',
    platform: 'Web App',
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
    demoPlaceholder: '',
    repoPlaceholder: 'https://github.com/dheovanwa',
    architectureSpec:
      'Client React + TypeScript · Pipeline web-scraper ekstraksi metadata · Persistensi & state Firebase',
    screenshotPlaceholder: '',
  },
  {
    id: 'ST-02',
    name: 'DeepPlan',
    platform: 'Android + ML',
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
    demoPlaceholder: '',
    repoPlaceholder: 'https://github.com/dheovanwa',
    architectureSpec:
      'Klien Android native Kotlin · Layanan inference & prediksi beban kerja Python ML · Integrasi API',
    screenshotPlaceholder: '',
  },
  {
    id: 'ST-03',
    name: 'BINUS Support Chatbot',
    platform: 'NLP / LLM',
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
    demoPlaceholder: '',
    repoPlaceholder: 'https://github.com/dheovanwa',
    architectureSpec:
      'Fine-tuning LLM (HuggingFace + Python) · Kurasi korpus FAQ kampus · Evaluasi relevansi respons',
    screenshotPlaceholder: '',
  },
  {
    id: 'ST-04',
    name: 'Serenity',
    platform: 'Real-Time Web',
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
    demoPlaceholder: '',
    repoPlaceholder: 'https://github.com/dheovanwa',
    architectureSpec:
      'TypeScript end-to-end · Firebase real-time database & listeners · Sinkronisasi sesi tanpa reload',
    screenshotPlaceholder: '',
  },
  {
    id: 'ST-05',
    name: 'PreFarm',
    platform: 'Cross-Platform',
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
    demoPlaceholder: '',
    repoPlaceholder: 'https://github.com/dheovanwa',
    architectureSpec:
      'Aplikasi mobile lintas platform Flutter · Backend & autentikasi Firebase · Model prediksi ML',
    screenshotPlaceholder: '',
  },
];

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  focus: string;
}

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    institution: 'BINUS University',
    program:
      'Master of Information Technology (Master Track · Fast-Track S1–S2 AI & Software Engineering)',
    period: '2023 – 2028',
    focus: 'Artificial Intelligence, Machine Learning, dan Full-Stack Software Engineering',
  },
  {
    institution: 'SMAK Saint John',
    program: 'Sekolah Menengah Atas, Ilmu Pengetahuan Alam',
    period: '',
    focus: '',
  },
];

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const LANGUAGES: LanguageItem[] = [
  {
    language: 'Bahasa Indonesia',
    proficiency: 'Native or Bilingual',
  },
  {
    language: 'Bahasa Inggris',
    proficiency: 'Professional Working',
  },
];

export interface ActivityItem {
  role: string;
  context: string;
  period: string;
  detail: string;
}

export const ACTIVITIES_HISTORY: ActivityItem[] = [
  {
    role: 'Proyek Akademik & Kompetisi Tim (AI & Full-Stack)',
    context: 'BINUS University & Kompetisi Nasional/Regional',
    period: '2023 – Sekarang',
    detail:
      'Membangun 5 proyek terpasang (NoFake, DeepPlan, BINUS Support Chatbot, Serenity, PreFarm) serta berpartisipasi dalam 4 kompetisi teknologi 2025.',
  },
];

export interface CompetitionItem {
  name: string;
  year: string;
  track: string;
  role: string;
  built: string;
  outcome: string;
}

export const COMPETITIONS_2025: CompetitionItem[] = [
  {
    name: 'APAC Solution Challenge',
    year: '2025',
    track: 'Regional Google Developer Track',
    role: 'AI & Cloud Developer',
    built: 'Solusi berbasis AI & Cloud untuk dampak sosial regional Asia-Pasifik.',
    outcome: '',
  },
  {
    name: 'Alibaba GenAI Hackathon',
    year: '2025',
    track: 'Generative AI & Cloud',
    role: 'GenAI & Cloud Engineer',
    built: 'Prototipe arsitektur GenAI dan deployment di ekosistem Alibaba Cloud.',
    outcome: '',
  },
  {
    name: 'TechnoScape',
    year: '2025',
    track: 'BNCC National Tech Competition',
    role: 'Full-Stack Software Engineer',
    built: 'Aplikasi perangkat lunak untuk kompetisi rekayasa teknologi tingkat nasional.',
    outcome: '',
  },
  {
    name: 'Find IT! UGM',
    year: '2025',
    track: 'National IT Competition',
    role: 'AI & Software Engineer',
    built: 'Solusi teknologi informasi pada kompetisi tingkat nasional Universitas Gadjah Mada.',
    outcome: '',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  code: string;
  date: string;
  focus: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    code: 'AIF-C01',
    date: '',
    focus: 'Foundational AI, ML & Generative AI on AWS',
  },
  {
    title: 'Alibaba Cloud Certified Associate (ACA)',
    issuer: 'Alibaba Cloud',
    code: 'ACA',
    date: '',
    focus: 'Cloud Computing Architecture & Operations',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    code: 'AI-900',
    date: '',
    focus: 'Machine Learning, Computer Vision & NLP Workloads',
  },
  {
    title: 'Introduction to Git and Github',
    issuer: '',
    code: '',
    date: '',
    focus: '',
  },
  {
    title: 'Get Started with Figma',
    issuer: '',
    code: '',
    date: '',
    focus: '',
  },
  {
    title: 'Introduction to C',
    issuer: '',
    code: '',
    date: '',
    focus: '',
  },
  {
    title: 'C Intermediate',
    issuer: '',
    code: '',
    date: '',
    focus: '',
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
      { name: 'Python', role: 'Python ML di DeepPlan & fine-tuning LLM di BINUS Support Chatbot' },
      { name: 'TypeScript', role: 'Aplikasi web end-to-end di NoFake & Serenity' },
      { name: 'Kotlin', role: 'Aplikasi Android native di DeepPlan' },
      { name: 'C', role: 'Pemrograman C dasar & menengah (Introduction to C, C Intermediate)' },
      { name: 'HuggingFace', role: 'Fine-tuning LLM di BINUS Support Chatbot' },
    ],
  },
  {
    group: 'Frontend, Mobile & Data Real-Time',
    items: [
      { name: 'React', role: 'Antarmuka web di NoFake' },
      { name: 'Flutter', role: 'Aplikasi mobile lintas platform di PreFarm' },
      { name: 'Firebase', role: 'Real-time sync & backend di NoFake, Serenity, dan PreFarm' },
      { name: 'Web-scraper', role: 'Pipeline ekstraksi konten sumber di NoFake' },
    ],
  },
  {
    group: 'Cloud, Styling & Tooling',
    items: [
      { name: 'Cloud (AWS, Alibaba, Azure)', role: 'Dasar arsitektur cloud & AI (tersertifikasi)' },
      { name: 'Tailwind CSS', role: 'Styling responsif pada aplikasi web' },
      { name: 'Git & GitHub', role: 'Version control & kolaborasi repositori (Introduction to Git and Github)' },
      { name: 'Figma', role: 'Desain antarmuka & prototyping (Get Started with Figma)' },
    ],
  },
];

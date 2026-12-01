export type StationId = 'ST-01' | 'ST-02' | 'ST-03' | 'ST-04' | 'ST-05';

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
  metricsPlaceholder: string;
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
    demoPlaceholder: '[TODO: isi link demo NoFake]',
    repoPlaceholder: '[TODO: isi link repo NoFake]',
    metricsPlaceholder: '[TODO: isi metrik NoFake, mis. akurasi / waktu proses / jumlah uji]',
    screenshotPlaceholder: '[SCREENSHOT: NoFake]',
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
    demoPlaceholder: '[TODO: isi link demo / APK DeepPlan]',
    repoPlaceholder: '[TODO: isi link repo DeepPlan]',
    metricsPlaceholder: '[TODO: isi metrik DeepPlan, mis. akurasi estimasi / pengguna uji]',
    screenshotPlaceholder: '[SCREENSHOT: DeepPlan]',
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
    demoPlaceholder: '[TODO: isi link demo / HuggingFace Space BINUS Support Chatbot]',
    repoPlaceholder: '[TODO: isi link repo BINUS Support Chatbot]',
    metricsPlaceholder:
      '[TODO: isi metrik BINUS Support Chatbot, mis. ukuran dataset / skor evaluasi]',
    screenshotPlaceholder: '[SCREENSHOT: BINUS Support Chatbot]',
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
    demoPlaceholder: '[TODO: isi link demo Serenity]',
    repoPlaceholder: '[TODO: isi link repo Serenity]',
    metricsPlaceholder: '[TODO: isi metrik Serenity, mis. latensi sync / jumlah pengguna]',
    screenshotPlaceholder: '[SCREENSHOT: Serenity]',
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
    demoPlaceholder: '[TODO: isi link demo PreFarm]',
    repoPlaceholder: '[TODO: isi link repo PreFarm]',
    metricsPlaceholder: '[TODO: isi metrik PreFarm, mis. akurasi prediksi / skenario uji]',
    screenshotPlaceholder: '[SCREENSHOT: PreFarm]',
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
    program: 'Program Fast-Track S1–S2 AI & Software Engineering',
    period: '2023 – 2027/2028 (diharapkan)',
    focus: 'Artificial Intelligence, Machine Learning, dan Full-Stack Software Engineering',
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
  {
    role: '[TODO: isi pengalaman asisten lab / magang / freelance / open source jika ada]',
    context: '[TODO: isi nama organisasi / lab / proyek]',
    period: '[TODO: isi bulan/tahun]',
    detail: '[TODO: isi peran dan kontribusi spesifik]',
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
    role: '[TODO: isi peran tim, mis. AI / Full-Stack Developer]',
    built: 'Solusi berbasis AI & Cloud untuk dampak sosial regional Asia-Pasifik.',
    outcome: '[TODO: isi hasil/peringkat APAC Solution Challenge jika ada]',
  },
  {
    name: 'Alibaba GenAI Hackathon',
    year: '2025',
    track: 'Generative AI & Cloud',
    role: '[TODO: isi peran tim, mis. GenAI Engineer]',
    built: 'Prototipe arsitektur GenAI dan deployment di ekosistem Alibaba Cloud.',
    outcome: '[TODO: isi hasil/peringkat Alibaba GenAI Hackathon jika ada]',
  },
  {
    name: 'TechnoScape',
    year: '2025',
    track: 'BNCC National Tech Competition',
    role: '[TODO: isi peran tim]',
    built: 'Aplikasi perangkat lunak untuk kompetisi rekayasa teknologi tingkat nasional.',
    outcome: '[TODO: isi hasil/peringkat TechnoScape jika ada]',
  },
  {
    name: 'Find IT! UGM',
    year: '2025',
    track: 'National IT Competition',
    role: '[TODO: isi peran tim]',
    built: 'Solusi teknologi informasi pada kompetisi tingkat nasional Universitas Gadjah Mada.',
    outcome: '[TODO: isi hasil/peringkat Find IT! UGM jika ada]',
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
    date: '[TODO: isi bulan/tahun terbit]',
    focus: 'Foundational AI, ML & Generative AI on AWS',
  },
  {
    title: 'Alibaba Cloud Certified Associate (ACA)',
    issuer: 'Alibaba Cloud',
    code: 'ACA',
    date: '[TODO: isi bulan/tahun terbit]',
    focus: 'Cloud Computing Architecture & Operations',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    code: 'AI-900',
    date: '[TODO: isi bulan/tahun terbit]',
    focus: 'Machine Learning, Computer Vision & NLP Workloads',
  },
];

export interface StackGroup {
  group: string;
  items: { name: string; role: string }[];
}

export const TECH_STACK_GROUPS: StackGroup[] = [
  {
    group: 'Core Languages & AI (Dipakai di Proyek)',
    items: [
      { name: 'Python', role: 'Python ML di DeepPlan & fine-tuning LLM di BINUS Support Chatbot' },
      { name: 'TypeScript', role: 'Aplikasi web end-to-end di NoFake & Serenity' },
      { name: 'Kotlin', role: 'Aplikasi Android native di DeepPlan' },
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
    group: 'Cloud & Styling',
    items: [
      { name: 'Cloud (AWS, Alibaba, Azure)', role: 'Dasar arsitektur cloud & AI (tersertifikasi)' },
      { name: 'Tailwind CSS', role: 'Styling responsif pada aplikasi web' },
    ],
  },
];

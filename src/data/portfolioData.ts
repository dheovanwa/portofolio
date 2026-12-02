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

export interface ProjectStory {
  problem: string;
  built: string;
  outcome: string;
}

export interface ProjectStation {
  id: StationId;
  name: string;
  platform: string;
  line: 'emerald' | 'red';
  categories: ProjectCategory[];
  story: ProjectStory;
  highlights: string[];
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export const PROJECT_STATIONS: ProjectStation[] = [
  {
    id: 'ST-01',
    name: 'NoFake',
    platform: 'Aplikasi Web',
    line: 'emerald',
    categories: ['Full-Stack', 'AI & ML'],
    story: {
      problem:
        'Berita yang belum jelas benar atau tidak sering sudah terlanjur diteruskan ke mana-mana.',
      built:
        'Aplikasi web untuk mengecek satu klaim ke beberapa sumber berita sekaligus, lalu menampilkan bukti yang saling bertentangan dengan React, TypeScript, dan Firebase.',
      outcome:
        'Saya bikin sesederhana mungkin — tempel satu klaim, lalu lihat sumber-sumbernya berdampingan. Saya pakai sendiri sebelum meneruskan berita.',
    },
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
    platform: 'Android + ML',
    line: 'red',
    categories: ['Mobile', 'AI & ML'],
    story: {
      problem:
        'Jadwal kuliah dan tugas saya sendiri sering bentrok di tengah minggu yang padat.',
      built:
        'Aplikasi Android native Kotlin untuk menyusun jadwal harian. Model Python ML-nya memperkirakan tugas mana yang paling berat minggu itu, lalu menyusun ulang prioritasnya.',
      outcome:
        'Saya pakai sendiri satu semester. Bagian prediksinya masih sering meleset kalau ada tugas mendadak, dan itu yang sedang saya perbaiki.',
    },
    highlights: [
      'Klien Android native berbasis Kotlin dengan antarmuka responsif.',
      'Layanan Python ML untuk estimasi beban kerja dan penyesuaian jadwal.',
      'Integrasi API terstruktur antara klien mobile dan backend inference.',
    ],
    stack: ['Kotlin', 'Python ML'],
  },
  {
    id: 'ST-03',
    name: 'BINUS Support Chatbot',
    platform: 'NLP / LLM',
    line: 'red',
    categories: ['AI & ML'],
    story: {
      problem: 'Pertanyaan soal kampus itu-itu saja, tapi jawabannya tersebar di mana-mana.',
      built:
        'Chatbot yang dilatih dari FAQ kampus BINUS melalui fine-tuning LLM memakai HuggingFace dan Python.',
      outcome:
        'Saya kumpulkan FAQ-nya, latih modelnya, lalu uji jawabannya satu per satu. Yang paling susah bukan bikin modelnya, tapi memastikan jawabannya tidak mengarang.',
    },
    highlights: [
      'Fine-tuning model LLM domain kampus menggunakan ekosistem HuggingFace.',
      'Kurasi dan pembersihan korpus tanya-jawab akademik serta layanan mahasiswa.',
      'Pengujian relevansi jawaban secara manual untuk menekan halusinasi.',
    ],
    stack: ['LLM fine-tuning', 'HuggingFace', 'Python'],
  },
  {
    id: 'ST-04',
    name: 'Serenity',
    platform: 'Web Real-Time',
    line: 'emerald',
    categories: ['Full-Stack'],
    story: {
      problem:
        'Butuh catatan harian yang ringan tanpa target atau skor yang justru bikin terbebani.',
      built:
        'Aplikasi web real-time untuk mencatat kondisi harian, dibangun dengan TypeScript dan Firebase.',
      outcome:
        'Saya bikin sesederhana mungkin, supaya saya sendiri mau membukanya setiap hari. Tidak ada target, tidak ada skor. Cuma catatan.',
    },
    highlights: [
      'Arsitektur TypeScript end-to-end dengan kontrak data yang ketat.',
      'Sinkronisasi real-time berbasis Firebase listeners tanpa reload halaman.',
      'Antarmuka tenang dan minim distraksi untuk catatan harian.',
    ],
    stack: ['TypeScript', 'Firebase real-time'],
  },
  {
    id: 'ST-05',
    name: 'PreFarm',
    platform: 'Mobile Lintas Platform',
    line: 'emerald',
    categories: ['Mobile', 'AI & ML'],
    story: {
      problem: 'Petani butuh tahu kapan tanamannya bermasalah, sebelum terlambat.',
      built:
        'Aplikasi mobile Flutter untuk memantau kondisi lahan, dengan model ML untuk prediksi panen dan Firebase untuk datanya.',
      outcome:
        'Masih prototipe lapangan. Saya bikin aplikasinya, tapi saya belum cukup tahu soal pertanian — jadi bagian ini masih banyak tebakan saya.',
    },
    highlights: [
      'Aplikasi mobile lintas platform dengan Flutter untuk penggunaan lapangan.',
      'Integrasi model ML untuk prediksi panen dan kondisi lahan.',
      'Penyimpanan data historis dan autentikasi terpusat di Firebase.',
    ],
    stack: ['Flutter', 'Firebase', 'ML'],
  },
];

export interface EducationItem {
  institution: string;
  program: string;
  period?: string;
  focus?: string;
}

export const EDUCATION_HISTORY: EducationItem[] = [
  {
    institution: 'BINUS University',
    program: 'Fast-Track S1–S2 AI & Software Engineering',
    period: '2023 – 2028 · Semester 5',
  },
  {
    institution: 'SMAK Saint John',
    program: 'Sekolah Menengah Atas, Ilmu Pengetahuan Alam',
  },
];

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const LANGUAGES: LanguageItem[] = [
  {
    language: 'Bahasa Indonesia',
    proficiency: 'Bahasa Ibu (Native)',
  },
  {
    language: 'Bahasa Inggris',
    proficiency: 'Profesional',
  },
];

export interface CompetitionItem {
  name: string;
  year: string;
  track: string;
  role: string;
  built: string;
  outcome?: string;
}

export const COMPETITIONS_2025: CompetitionItem[] = [
  {
    name: 'APAC Solution Challenge',
    year: '2025',
    track: 'Kompetisi Regional Google Developer',
    role: 'AI & Cloud Developer',
    built: 'Membangun prototipe solusi AI dan layanan cloud pada jalur regional Google Developer.',
  },
  {
    name: 'Alibaba GenAI Hackathon',
    year: '2025',
    track: 'Generative AI & Cloud',
    role: 'GenAI & Cloud Engineer',
    built: 'Membuat prototipe aplikasi GenAI dan menguji deployment di ekosistem Alibaba Cloud.',
  },
  {
    name: 'TechnoScape',
    year: '2025',
    track: 'Kompetisi Teknologi Nasional BNCC',
    role: 'Full-Stack Software Engineer',
    built: 'Mengembangkan aplikasi perangkat lunak bersama tim untuk kompetisi BNCC tingkat nasional.',
  },
  {
    name: 'Find IT! UGM',
    year: '2025',
    track: 'Kompetisi IT Nasional',
    role: 'AI & Software Engineer',
    built: 'Membangun solusi perangkat lunak dan AI untuk kompetisi teknologi nasional di UGM.',
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  code: string;
  date?: string;
  focus: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Certified AI Practitioner',
    issuer: 'Amazon Web Services',
    code: 'AIF-C01',
    focus: 'Dasar AI, Machine Learning, dan Generative AI di AWS',
  },
  {
    title: 'Alibaba Cloud Certified Associate (ACA)',
    issuer: 'Alibaba Cloud',
    code: 'ACA',
    focus: 'Arsitektur dan Operasional Cloud Computing',
  },
  {
    title: 'Microsoft Certified: Azure AI Fundamentals',
    issuer: 'Microsoft',
    code: 'AI-900',
    focus: 'Workload Machine Learning, Computer Vision, dan NLP',
  },
];

export interface StackGroup {
  group: string;
  items: { name: string; role: string }[];
}

export const TECH_STACK_GROUPS: StackGroup[] = [
  {
    group: 'Bahasa Inti & AI',
    items: [
      { name: 'Python', role: 'Python ML di DeepPlan & fine-tuning LLM di BINUS Support Chatbot' },
      { name: 'TypeScript', role: 'Aplikasi web end-to-end di NoFake & Serenity' },
      { name: 'Kotlin', role: 'Aplikasi Android native di DeepPlan' },
      { name: 'C', role: 'Pemrograman sistem dasar hingga menengah' },
      { name: 'HuggingFace', role: 'Fine-tuning LLM di BINUS Support Chatbot' },
    ],
  },
  {
    group: 'Frontend, Mobile & Real-Time',
    items: [
      { name: 'React', role: 'Antarmuka web di NoFake' },
      { name: 'Flutter', role: 'Aplikasi mobile lintas platform di PreFarm' },
      { name: 'Firebase', role: 'Sinkronisasi real-time & backend di NoFake, Serenity, dan PreFarm' },
      { name: 'Web-scraper', role: 'Pipeline ekstraksi konten sumber di NoFake' },
    ],
  },
  {
    group: 'Cloud, Styling & Perkakas',
    items: [
      { name: 'Cloud (AWS, Alibaba, Azure)', role: 'Dasar arsitektur cloud & AI (tersertifikasi)' },
      { name: 'Tailwind CSS', role: 'Styling responsif pada aplikasi web' },
      { name: 'Git & GitHub', role: 'Version control & kolaborasi repositori' },
      { name: 'Figma', role: 'Desain antarmuka & prototyping' },
    ],
  },
];

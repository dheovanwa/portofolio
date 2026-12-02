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

export interface ProjectStory {
  problem: string;
  built: string;
  outcome: string;
}

export interface ProjectStation {
  id: StationId;
  name: string;
  platform: string;
  status: ProjectStatus;
  line: 'emerald' | 'red';
  lineLabel: string;
  categories: ProjectCategory[];
  summary: string;
  story: ProjectStory;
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
      'NoFake saya bikin karena saya capek melihat berita yang belum jelas benar atau tidak, tapi sudah diteruskan ke mana-mana. Saya bikin alat sederhana: tempel satu klaim, lalu lihat sumber-sumbernya berdampingan.',
    story: {
      problem:
        'Berita yang belum jelas benar atau tidak sering sudah terlanjur diteruskan ke mana-mana.',
      built:
        'Aplikasi web untuk mengecek satu klaim ke beberapa sumber berita sekaligus, lalu menampilkan bukti yang saling bertentangan. Dibangun dengan React, TypeScript, dan Firebase.',
      outcome:
        'Saya bikin sesederhana mungkin — tempel satu klaim, lalu lihat sumber-sumbernya berdampingan. Saya pakai sendiri sebelum meneruskan berita.',
    },
    technicalDetail:
      'Menggabungkan antarmuka React + TypeScript dengan pipeline web-scraping otomatis dan penyimpanan Firebase untuk mengecek sumber serta merangkum bukti silang.',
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
      'DeepPlan berawal dari jadwal saya sendiri yang sering bentrok. Saya bikin aplikasi Android yang menyusun ulang tugas saya berdasarkan beban minggu itu.',
    story: {
      problem:
        'Jadwal kuliah dan tugas saya sendiri sering bentrok di tengah minggu yang padat.',
      built:
        'Aplikasi Android untuk menyusun jadwal harian. Model Python-nya menebak tugas mana yang paling berat minggu itu, lalu menyusun ulang prioritasnya.',
      outcome:
        'Saya pakai sendiri satu semester. Bagian prediksinya masih sering meleset kalau ada tugas mendadak, dan itu yang sedang saya perbaiki.',
    },
    technicalDetail:
      'Klien native Kotlin berkomunikasi dengan layanan analitik Python ML untuk memperkirakan prioritas tugas dan rekomendasi jadwal harian.',
    highlights: [
      'Aplikasi Android native berbasis Kotlin dengan antarmuka yang responsif.',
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
      'Chatbot ini saya bikin karena pertanyaan soal kampus itu-itu saja, tapi jawabannya tersebar di mana-mana.',
    story: {
      problem: 'Pertanyaan soal kampus itu-itu saja, tapi jawabannya tersebar di mana-mana.',
      built: 'Chatbot yang dilatih dari FAQ kampus BINUS, memakai HuggingFace dan Python.',
      outcome:
        'Saya kumpulkan FAQ-nya, latih modelnya, lalu uji jawabannya satu per satu. Yang paling susah bukan bikin modelnya, tapi memastikan jawabannya tidak mengarang.',
    },
    technicalDetail:
      'Melakukan kurasi dataset FAQ kampus, fine-tuning model bahasa menggunakan ekosistem HuggingFace, serta menguji jawaban satu per satu agar tetap relevan.',
    highlights: [
      'Fine-tuning model LLM domain kampus menggunakan ekosistem HuggingFace.',
      'Kurasi dan pembersihan korpus tanya-jawab akademik serta layanan mahasiswa.',
      'Pengujian relevansi jawaban untuk meminimalkan jawaban yang mengarang.',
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
      'Serenity itu aplikasi kecil buat mencatat kondisi harian. Saya bikin sesederhana mungkin, supaya saya sendiri mau membukanya setiap hari.',
    story: {
      problem:
        'Butuh catatan harian yang ringan tanpa target atau skor yang justru bikin terbebani.',
      built:
        'Aplikasi web real-time untuk mencatat kondisi harian, memakai TypeScript dan Firebase.',
      outcome:
        'Saya bikin sesederhana mungkin, supaya saya sendiri mau membukanya setiap hari. Tidak ada target, tidak ada skor. Cuma catatan.',
    },
    technicalDetail:
      'Dibangun penuh dengan TypeScript dan Firebase real-time database/listeners sehingga pembaruan catatan berlangsung instan tanpa reload halaman.',
    highlights: [
      'Arsitektur TypeScript end-to-end dengan kontrak data yang ketat.',
      'Sinkronisasi real-time berbasis Firebase untuk pembaruan sesi langsung.',
      'Antarmuka tenang dan sederhana untuk catatan harian.',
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
      'PreFarm masih prototipe lapangan. Idenya sederhana: petani butuh tahu kapan tanamannya bermasalah, sebelum terlambat.',
    story: {
      problem: 'Petani butuh tahu kapan tanamannya bermasalah, sebelum terlambat.',
      built:
        'Aplikasi mobile Flutter untuk memantau kondisi lahan, dengan model ML untuk prediksi panen, dan Firebase untuk datanya.',
      outcome:
        'Masih prototipe lapangan. Saya bikin aplikasinya, tapi saya belum cukup tahu soal pertanian — jadi bagian ini masih banyak tebakan saya.',
    },
    technicalDetail:
      'Mengintegrasikan aplikasi mobile Flutter dengan backend Firebase serta model Machine Learning untuk pemantauan kondisi lahan dan prediksi panen.',
    highlights: [
      'Aplikasi mobile lintas platform dengan Flutter untuk penggunaan lapangan.',
      'Integrasi model ML untuk prediksi panen dan kondisi lahan.',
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
    program: 'Fast-Track S1–S2 AI & Software Engineering',
    period: '2023 – 2028 · Semester 5',
    focus: '',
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
      'Membangun 5 proyek (NoFake, DeepPlan, BINUS Support Chatbot, Serenity, PreFarm) serta berpartisipasi dalam 4 kompetisi teknologi 2025.',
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
    built: 'Membangun prototipe solusi AI dan layanan cloud pada track regional Google Developer.',
    outcome: '',
  },
  {
    name: 'Alibaba GenAI Hackathon',
    year: '2025',
    track: 'Generative AI & Cloud',
    role: 'GenAI & Cloud Engineer',
    built: 'Membuat prototipe aplikasi GenAI dan menguji deployment di ekosistem Alibaba Cloud.',
    outcome: '',
  },
  {
    name: 'TechnoScape',
    year: '2025',
    track: 'BNCC National Tech Competition',
    role: 'Full-Stack Software Engineer',
    built: 'Mengembangkan aplikasi perangkat lunak bersama tim untuk kompetisi BNCC tingkat nasional.',
    outcome: '',
  },
  {
    name: 'Find IT! UGM',
    year: '2025',
    track: 'National IT Competition',
    role: 'AI & Software Engineer',
    built: 'Membangun solusi perangkat lunak dan AI untuk kompetisi teknologi nasional di UGM.',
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
      { name: 'C', role: 'Pemrograman sistem dasar hingga menengah' },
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
      { name: 'Git & GitHub', role: 'Version control & kolaborasi repositori' },
      { name: 'Figma', role: 'Desain antarmuka & prototyping' },
    ],
  },
];

export type DayId =
  | "senin"
  | "selasa"
  | "rabu"
  | "kamis"
  | "jumat"
  | "sabtu"
  | "minggu";

export type Period = "pagi" | "siang" | "malam";

export interface Slot {
  time: string; // "09:00 - 10:00"
  period: Period;
}

export interface DayAvailability {
  day: DayId;
  slots: Slot[];
}

export interface Review {
  initials: string;
  service: string; // e.g. "e-Counseling"
  helped: boolean;
  date: string; // ISO
  text: string;
}

export interface Education {
  institution: string;
  year: string;
  degree: string;
}

export interface Psychologist {
  id: string;
  slug: string;
  name: string; // includes credentials, e.g. "..., M.Psi., Psikolog"
  category: string; // "Psikolog Klinis Umum"
  avatar: string;
  sessions: number;
  helpedPercent: number;
  reviewsCount: number;
  experience: string; // "4 - 10 Tahun"
  pricePerSession: number; // IDR (online)
  priceOffline: number; // IDR
  sessionTypes: ("online" | "offline")[];
  locations: string[];
  sipp: string;
  str: string;
  about: string;
  topics: string[];
  education: Education[];
  availability: DayAvailability[];
  reviews: Review[];
}

export const DAYS: { id: DayId; label: string; short: string }[] = [
  { id: "senin", label: "Senin", short: "Sen" },
  { id: "selasa", label: "Selasa", short: "Sel" },
  { id: "rabu", label: "Rabu", short: "Rab" },
  { id: "kamis", label: "Kamis", short: "Kam" },
  { id: "jumat", label: "Jumat", short: "Jum" },
  { id: "sabtu", label: "Sabtu", short: "Sab" },
  { id: "minggu", label: "Minggu", short: "Min" },
];

export const PERIODS: { id: Period; label: string; range: string }[] = [
  { id: "pagi", label: "Pagi", range: "06:00 - 12:00" },
  { id: "siang", label: "Siang", range: "12:01 - 18:00" },
  { id: "malam", label: "Malam", range: "18:01 - 23:59" },
];

const avatar = (seed: string) =>
  `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(
    seed,
  )}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;

function makeAvailability(config: Partial<Record<DayId, Slot[]>>): DayAvailability[] {
  return (Object.keys(config) as DayId[]).map((day) => ({
    day,
    slots: config[day] ?? [],
  }));
}

const morning = (t: string): Slot => ({ time: t, period: "pagi" });
const afternoon = (t: string): Slot => ({ time: t, period: "siang" });
const evening = (t: string): Slot => ({ time: t, period: "malam" });

export const PSYCHOLOGISTS: Psychologist[] = [
  {
    id: "annisa-poedji",
    slug: "annisa-poedji-pratiwi",
    name: "Annisa Poedji Pratiwi, M.Psi., Psikolog",
    category: "Psikolog Klinis Umum",
    avatar: avatar("Annisa Poedji"),
    sessions: 1553,
    helpedPercent: 99,
    reviewsCount: 168,
    experience: "4 - 10 Tahun",
    pricePerSession: 185000,
    priceOffline: 350000,
    sessionTypes: ["online", "offline"],
    locations: ["Jakarta", "Online"],
    sipp: "0123-45-2-1",
    str: "LR000016S9567924",
    about:
      "Annisa merupakan psikolog klinis yang berpraktik sejak 2015. Keunikan Annisa dalam menangani klien adalah dengan menggunakan Optimal Health Program sehingga klien dapat mengenal & mengelola dirinya secara holistik (aspek fisik, mental, sosial, serta spiritual). Annisa juga menguasai mindfulness, compassion, forgiveness therapy, art therapy, behavior activation, dan stabilisasi emosi.",
    topics: [
      "Anak & Remaja",
      "Hubungan Relasi",
      "Karir",
      "Keluarga",
      "Masalah Diri",
      "Masalah Emosi",
      "Pengembangan Diri",
      "Pernikahan",
      "Trauma",
    ],
    education: [
      { institution: "Universitas Gadjah Mada", year: "2012", degree: "Sarjana Psikologi" },
      {
        institution: "Universitas Gadjah Mada",
        year: "2015",
        degree: "Magister Profesi Psikologi - Klinis Umum",
      },
    ],
    availability: makeAvailability({
      senin: [morning("09:00 - 10:00"), afternoon("13:00 - 14:00")],
      selasa: [evening("19:00 - 20:00")],
      kamis: [morning("08:00 - 09:00"), afternoon("15:00 - 16:00")],
      sabtu: [morning("10:00 - 11:00"), evening("20:00 - 21:00")],
    }),
    reviews: [
      {
        initials: "CA",
        service: "e-Counseling",
        helped: true,
        date: "2026-05-22",
        text: "Sesi yang sangat membantu, Mbak Annisa mendengarkan dengan penuh empati. the best!",
      },
      {
        initials: "DH",
        service: "e-Counseling",
        helped: true,
        date: "2026-05-10",
        text: "Saya merasa lebih lega setelah bercerita. Terima kasih banyak.",
      },
    ],
  },
  {
    id: "rizky-pratama",
    slug: "rizky-pratama",
    name: "Rizky Pratama, M.Psi., Psikolog",
    category: "Psikolog Klinis Dewasa",
    avatar: avatar("Rizky Pratama"),
    sessions: 980,
    helpedPercent: 97,
    reviewsCount: 112,
    experience: "3 - 6 Tahun",
    pricePerSession: 165000,
    priceOffline: 320000,
    sessionTypes: ["online"],
    locations: ["Online"],
    sipp: "0456-78-2-2",
    str: "LR000027S1122334",
    about:
      "Rizky berfokus pada penanganan kecemasan, stres kerja, dan burnout. Pendekatan utamanya adalah Cognitive Behavioral Therapy (CBT) yang terstruktur dan berorientasi pada solusi praktis untuk kehidupan sehari-hari.",
    topics: ["Karir", "Masalah Emosi", "Pengembangan Diri", "Industri dan Organisasi", "Masalah Diri"],
    education: [
      { institution: "Universitas Indonesia", year: "2014", degree: "Sarjana Psikologi" },
      { institution: "Universitas Indonesia", year: "2018", degree: "Magister Profesi Psikologi - Klinis" },
    ],
    availability: makeAvailability({
      senin: [evening("19:00 - 20:00"), evening("20:00 - 21:00")],
      rabu: [afternoon("13:00 - 14:00")],
      jumat: [morning("09:00 - 10:00")],
      minggu: [afternoon("16:00 - 17:00")],
    }),
    reviews: [
      {
        initials: "EA",
        service: "e-Counseling",
        helped: true,
        date: "2026-05-18",
        text: "Insight yang diberikan sangat aplikatif. Recommended untuk masalah kerja.",
      },
    ],
  },
  {
    id: "sarah-wijaya",
    slug: "sarah-wijaya",
    name: "Sarah Wijaya, M.Psi., Psikolog",
    category: "Psikolog Klinis Anak",
    avatar: avatar("Sarah Wijaya"),
    sessions: 1320,
    helpedPercent: 98,
    reviewsCount: 145,
    experience: "5 - 9 Tahun",
    pricePerSession: 195000,
    priceOffline: 375000,
    sessionTypes: ["online", "offline"],
    locations: ["Bandung", "Online"],
    sipp: "0789-01-2-3",
    str: "LR000038S4455667",
    about:
      "Sarah berpengalaman menangani anak dan remaja dengan pendekatan play therapy dan parenting coaching. Ia membantu orang tua memahami kebutuhan emosional anak serta membangun komunikasi keluarga yang sehat.",
    topics: ["Anak & Remaja", "Parenting", "Keluarga", "Perilaku", "Anak Berkebutuhan Khusus"],
    education: [
      { institution: "Universitas Padjadjaran", year: "2013", degree: "Sarjana Psikologi" },
      { institution: "Universitas Padjadjaran", year: "2017", degree: "Magister Profesi Psikologi - Klinis Anak" },
    ],
    availability: makeAvailability({
      selasa: [morning("08:00 - 09:00"), morning("10:00 - 11:00")],
      kamis: [afternoon("14:00 - 15:00")],
      sabtu: [morning("09:00 - 10:00"), afternoon("13:00 - 14:00")],
    }),
    reviews: [
      {
        initials: "LP",
        service: "Counseling Corner",
        helped: true,
        date: "2026-05-25",
        text: "Anak saya jadi lebih terbuka. Mbak Sarah sabar sekali.",
      },
    ],
  },
  {
    id: "bagus-santoso",
    slug: "bagus-santoso",
    name: "Bagus Santoso, M.Psi., Psikolog",
    category: "Psikolog Pendidikan",
    avatar: avatar("Bagus Santoso"),
    sessions: 760,
    helpedPercent: 96,
    reviewsCount: 88,
    experience: "3 - 5 Tahun",
    pricePerSession: 150000,
    priceOffline: 300000,
    sessionTypes: ["online"],
    locations: ["Online"],
    sipp: "0234-56-2-4",
    str: "LR000049S7788990",
    about:
      "Bagus membantu pelajar dan mahasiswa menghadapi tekanan akademik, manajemen waktu, dan perencanaan karier. Ia menggabungkan konseling pendidikan dengan teknik motivasi dan goal-setting.",
    topics: ["Karir", "Pengembangan Diri", "Masalah Diri", "Anak & Remaja"],
    education: [
      { institution: "Universitas Negeri Yogyakarta", year: "2015", degree: "Sarjana Psikologi" },
      { institution: "Universitas Gadjah Mada", year: "2019", degree: "Magister Profesi Psikologi - Pendidikan" },
    ],
    availability: makeAvailability({
      rabu: [evening("19:00 - 20:00")],
      jumat: [afternoon("15:00 - 16:00"), evening("19:00 - 20:00")],
      minggu: [morning("10:00 - 11:00")],
    }),
    reviews: [
      {
        initials: "CH",
        service: "e-Counseling",
        helped: true,
        date: "2026-04-30",
        text: "Membantu saya menyusun rencana studi. Terima kasih!",
      },
    ],
  },
  {
    id: "intan-permata",
    slug: "intan-permata",
    name: "Intan Permata, M.Psi., Psikolog",
    category: "Psikolog Klinis Umum",
    avatar: avatar("Intan Permata"),
    sessions: 1105,
    helpedPercent: 98,
    reviewsCount: 121,
    experience: "4 - 8 Tahun",
    pricePerSession: 175000,
    priceOffline: 340000,
    sessionTypes: ["online", "offline"],
    locations: ["Jakarta", "Online"],
    sipp: "0345-67-2-5",
    str: "LR000050S1212121",
    about:
      "Intan menangani isu hubungan, pernikahan, dan dinamika keluarga. Ia menggunakan pendekatan person-centered dan emotionally focused therapy untuk membangun relasi yang lebih sehat.",
    topics: ["Hubungan Relasi", "Pernikahan", "Pranikah", "Keluarga", "Masalah Emosi"],
    education: [
      { institution: "Universitas Airlangga", year: "2012", degree: "Sarjana Psikologi" },
      { institution: "Universitas Airlangga", year: "2016", degree: "Magister Profesi Psikologi - Klinis" },
    ],
    availability: makeAvailability({
      senin: [afternoon("13:00 - 14:00")],
      selasa: [evening("20:00 - 21:00")],
      kamis: [morning("09:00 - 10:00")],
      sabtu: [afternoon("14:00 - 15:00"), evening("19:00 - 20:00")],
    }),
    reviews: [
      {
        initials: "AQ",
        service: "Couple e-Counseling",
        helped: true,
        date: "2026-05-12",
        text: "Kami berdua merasa lebih saling memahami. Sangat membantu hubungan kami.",
      },
    ],
  },
  {
    id: "dimas-nugroho",
    slug: "dimas-nugroho",
    name: "Dimas Nugroho, M.Psi., Psikolog",
    category: "Psikolog Industri & Organisasi",
    avatar: avatar("Dimas Nugroho"),
    sessions: 640,
    helpedPercent: 95,
    reviewsCount: 72,
    experience: "3 - 6 Tahun",
    pricePerSession: 160000,
    priceOffline: 310000,
    sessionTypes: ["online"],
    locations: ["Online"],
    sipp: "0567-89-2-6",
    str: "LR000061S3434343",
    about:
      "Dimas berfokus pada pengembangan karier, asesmen, dan kesejahteraan karyawan. Ia membantu klien mengenali kekuatan diri dan menavigasi transisi karier dengan percaya diri.",
    topics: ["Karir", "Industri dan Organisasi", "Pengembangan Diri", "Masalah Diri"],
    education: [
      { institution: "Universitas Diponegoro", year: "2014", degree: "Sarjana Psikologi" },
      { institution: "Universitas Indonesia", year: "2018", degree: "Magister Profesi Psikologi - PIO" },
    ],
    availability: makeAvailability({
      selasa: [afternoon("13:00 - 14:00")],
      rabu: [morning("09:00 - 10:00")],
      jumat: [evening("19:00 - 20:00")],
    }),
    reviews: [
      {
        initials: "DE",
        service: "e-Counseling",
        helped: true,
        date: "2026-05-02",
        text: "Asesmen kariernya membuka wawasan baru. Mantap!",
      },
    ],
  },
];

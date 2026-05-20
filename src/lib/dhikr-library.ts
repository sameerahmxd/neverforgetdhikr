import type { Dhikr } from "./dhikr-store";

export interface DhikrPack {
  id: string;
  name: string;
  category: string;
  description: string;
  emoji?: string;
  dhikrs: Dhikr[];
}

/* -------------------- Individual adhkar -------------------- */

const D = {
  subhanAllah: {
    id: "subhanallah",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 33,
  },
  alhamdulillah: {
    id: "alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  },
  allahuAkbar: {
    id: "allahuakbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 34,
  },
  laIlaha: {
    id: "lailahaillallah",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    target: 33,
  },
  astaghfirullah: {
    id: "astaghfirullah",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah",
    target: 100,
  },
  subhanAllahWaBihamdihi: {
    id: "subhanallah-wa-bihamdihi",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
    transliteration: "SubhanAllahi wa bihamdihi",
    meaning: "Glory and praise be to Allah",
    target: 100,
  },
  subhanAllahAlAzeem: {
    id: "subhanallah-al-azeem",
    arabic: "سُبْحَانَ ٱللَّٰهِ ٱلْعَظِيمِ",
    transliteration: "SubhanAllahil Azeem",
    meaning: "Glory be to Allah, the Most Great",
    target: 33,
  },
  laHawla: {
    id: "la-hawla",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power nor strength except with Allah",
    target: 33,
  },
  hasbunAllah: {
    id: "hasbunallah",
    arabic: "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ",
    transliteration: "HasbunAllahu wa ni'mal wakeel",
    meaning: "Allah is sufficient for us and the best Disposer of affairs",
    target: 7,
  },
  rabbiZidni: {
    id: "rabbi-zidni-ilma",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidni 'ilma",
    meaning: "My Lord, increase me in knowledge",
    target: 33,
  },
  rabbiShrah: {
    id: "rabbi-shrah-li-sadri",
    arabic: "رَبِّ ٱشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    transliteration: "Rabbi shrah li sadri wa yassir li amri",
    meaning: "My Lord, expand my chest and ease my task",
    target: 11,
  },
  salawat: {
    id: "salawat-ibrahimiya",
    arabic: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ",
    transliteration: "Allahumma salli 'ala Muhammad wa 'ala aali Muhammad",
    meaning: "O Allah, send blessings upon Muhammad and his family",
    target: 100,
  },
  salawatShort: {
    id: "salawat-short",
    arabic: "صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ",
    transliteration: "SallAllahu 'alayhi wa sallam",
    meaning: "May Allah bless him and grant him peace",
    target: 100,
  },
  sayyidulIstighfar: {
    id: "sayyidul-istighfar",
    arabic:
      "ٱللَّٰهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ",
    transliteration: "Allahumma Anta Rabbi la ilaha illa Ant…",
    meaning: "The Master of seeking forgiveness — recite morning and evening",
    target: 1,
  },
  ayatulKursi: {
    id: "ayatul-kursi",
    arabic: "ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ…",
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum…",
    meaning: "The Verse of the Throne (Qur'an 2:255)",
    target: 1,
  },
  qulHuwallahu: {
    id: "qul-huwallahu",
    arabic: "قُلْ هُوَ ٱللَّٰهُ أَحَدٌ",
    transliteration: "Qul Huwa Allahu Ahad (Al-Ikhlas)",
    meaning: "Surah Al-Ikhlas — equal to a third of the Qur'an",
    target: 3,
  },
  qulAuzuFalaq: {
    id: "qul-auzu-falaq",
    arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
    transliteration: "Qul A'udhu bi Rabbil-Falaq (Al-Falaq)",
    meaning: "Seeking refuge with the Lord of daybreak",
    target: 3,
  },
  qulAuzuNas: {
    id: "qul-auzu-nas",
    arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
    transliteration: "Qul A'udhu bi Rabbin-Naas (An-Naas)",
    meaning: "Seeking refuge with the Lord of mankind",
    target: 3,
  },
  bismillah: {
    id: "bismillah",
    arabic:
      "بِسْمِ ٱللَّٰهِ ٱلَّذِي لَا يَضُرُّ مَعَ ٱسْمِهِ شَيْءٌ فِي ٱلْأَرْضِ وَلَا فِي ٱلسَّمَاءِ",
    transliteration: "Bismillahilladhi la yadurru ma'asmihi shay'…",
    meaning: "In the name of Allah, with whose name nothing is harmed…",
    target: 3,
  },
  audhuBiKalimat: {
    id: "audhu-bi-kalimat",
    arabic: "أَعُوذُ بِكَلِمَاتِ ٱللَّٰهِ ٱلتَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bi kalimatillahit-tammati min sharri ma khalaq",
    meaning: "I seek refuge in the perfect words of Allah from the evil He created",
    target: 3,
  },
  morningEvening: {
    id: "morning-dua",
    arabic:
      "أَصْبَحْنَا وَأَصْبَحَ ٱلْمُلْكُ لِلَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Asbahna wa asbahal-mulku lillah wal-hamdu lillah",
    meaning: "We have entered the morning, the kingdom belongs to Allah",
    target: 1,
  },
  eveningOpener: {
    id: "evening-dua",
    arabic: "أَمْسَيْنَا وَأَمْسَى ٱلْمُلْكُ لِلَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Amsayna wa amsal-mulku lillah wal-hamdu lillah",
    meaning: "We have entered the evening, the kingdom belongs to Allah",
    target: 1,
  },
  bismikaAmutu: {
    id: "bismika-amutu",
    arabic: "بِٱسْمِكَ ٱللَّٰهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    meaning: "In Your name, O Allah, I die and I live",
    target: 1,
  },
  tawbah: {
    id: "tawbah",
    arabic:
      "أَسْتَغْفِرُ ٱللَّٰهَ ٱلْعَظِيمَ ٱلَّذِي لَا إِلَٰهَ إِلَّا هُوَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullah al-'Azeem alladhi la ilaha illa Huwa wa atubu ilayh",
    meaning: "I seek forgiveness from Allah the Mighty and turn to Him in repentance",
    target: 100,
  },
  rabbanaAtina: {
    id: "rabbana-atina",
    arabic:
      "رَبَّنَا آتِنَا فِي ٱلدُّنْيَا حَسَنَةً وَفِي ٱلْآخِرَةِ حَسَنَةً",
    transliteration: "Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah",
    meaning: "Our Lord, give us good in this world and the next",
    target: 7,
  },
  allahummaAjirni: {
    id: "allahumma-ajirni",
    arabic: "ٱللَّٰهُمَّ أَجِرْنِي مِنَ ٱلنَّارِ",
    transliteration: "Allahumma ajirni minan-nar",
    meaning: "O Allah, protect me from the Fire",
    target: 7,
  },
  yaHayyu: {
    id: "ya-hayyu-ya-qayyum",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    transliteration: "Ya Hayyu Ya Qayyumu bi rahmatika astagheeth",
    meaning: "O Ever-Living, O Sustainer, by Your mercy I seek help",
    target: 33,
  },
  tawakkalt: {
    id: "tawakkalt",
    arabic: "تَوَكَّلْتُ عَلَى ٱللَّٰهِ",
    transliteration: "Tawakkaltu 'ala Allah",
    meaning: "I place my trust in Allah",
    target: 33,
  },
  allahuLatif: {
    id: "allahu-latif",
    arabic: "ٱللَّٰهُ لَطِيفٌ بِعِبَادِهِ",
    transliteration: "Allahu Lateefun bi 'ibadih",
    meaning: "Allah is Subtle and Kind to His servants",
    target: 11,
  },
  innaLillah: {
    id: "inna-lillah",
    arabic: "إِنَّا لِلَّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
    transliteration: "Inna lillahi wa inna ilayhi raji'un",
    meaning: "Indeed to Allah we belong and to Him we return",
    target: 7,
  },
  laIlahaIllaAnta: {
    id: "la-ilaha-illa-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "There is no god but You, glory be to You; I have wronged myself (Du'a of Yunus AS)",
    target: 40,
  },
} satisfies Record<string, Dhikr>;

/* -------------------- Packs -------------------- */

export const CATEGORIES = [
  "Basic Tasbeeh",
  "Istighfar",
  "Salawat",
  "Morning Adhkar",
  "Evening Adhkar",
  "Sleep Adhkar",
  "After Salah",
  "Dhul Hijjah",
  "Tawbah & Peace",
  "Stress & Anxiety",
  "Study & Focus",
  "Gratitude",
  "Tawakkul",
] as const;

export const LIBRARY_PACKS: DhikrPack[] = [
  {
    id: "basic-tasbeeh",
    name: "Basic Tasbeeh",
    category: "Basic Tasbeeh",
    description: "The classic morning and evening tasbeeh — 33 / 33 / 34.",
    dhikrs: [D.subhanAllah, D.alhamdulillah, D.allahuAkbar, D.laIlaha],
  },
  {
    id: "after-salah",
    name: "After Salah",
    category: "After Salah",
    description: "The Sunnah dhikr to recite after every prayer.",
    dhikrs: [
      D.astaghfirullah,
      D.subhanAllah,
      D.alhamdulillah,
      D.allahuAkbar,
      D.laIlaha,
      D.ayatulKursi,
    ],
  },
  {
    id: "istighfar",
    name: "Istighfar",
    category: "Istighfar",
    description: "Seek Allah's forgiveness with multiple authentic forms.",
    dhikrs: [D.astaghfirullah, D.tawbah, D.sayyidulIstighfar],
  },
  {
    id: "salawat",
    name: "Salawat upon the Prophet ﷺ",
    category: "Salawat",
    description: "Send peace and blessings upon the beloved Messenger ﷺ.",
    dhikrs: [D.salawat, D.salawatShort],
  },
  {
    id: "morning-adhkar",
    name: "Morning Adhkar",
    category: "Morning Adhkar",
    description: "Begin your day with protection and praise.",
    dhikrs: [
      D.morningEvening,
      D.ayatulKursi,
      D.qulHuwallahu,
      D.qulAuzuFalaq,
      D.qulAuzuNas,
      D.sayyidulIstighfar,
      D.bismillah,
      D.subhanAllahWaBihamdihi,
    ],
  },
  {
    id: "evening-adhkar",
    name: "Evening Adhkar",
    category: "Evening Adhkar",
    description: "Seal your day with remembrance and refuge.",
    dhikrs: [
      D.eveningOpener,
      D.ayatulKursi,
      D.qulHuwallahu,
      D.qulAuzuFalaq,
      D.qulAuzuNas,
      D.audhuBiKalimat,
      D.subhanAllahWaBihamdihi,
    ],
  },
  {
    id: "sleep-adhkar",
    name: "Sleep Adhkar",
    category: "Sleep Adhkar",
    description: "Calm the heart before sleep — 33 / 33 / 34 + Ikhlas.",
    emoji: "🌙",
    dhikrs: [
      D.subhanAllah,
      D.alhamdulillah,
      D.allahuAkbar,
      D.ayatulKursi,
      D.qulHuwallahu,
      D.qulAuzuFalaq,
      D.qulAuzuNas,
      D.bismikaAmutu,
    ],
  },
  {
    id: "dhul-hijjah",
    name: "Dhul Hijjah Adhkar",
    category: "Dhul Hijjah",
    description: "The blessed dhikr of the first 10 days.",
    emoji: "✨",
    dhikrs: [D.allahuAkbar, D.laIlaha, D.alhamdulillah, D.subhanAllah],
  },
  {
    id: "tawbah-peace",
    name: "Tawbah & Peace",
    category: "Tawbah & Peace",
    description: "Return to Allah with a calm and sincere heart.",
    dhikrs: [D.tawbah, D.laIlahaIllaAnta, D.astaghfirullah, D.innaLillah],
  },
  {
    id: "stress-anxiety",
    name: "Stress & Anxiety",
    category: "Stress & Anxiety",
    description: "Adhkar for relief, ease, and tranquility.",
    emoji: "🕊️",
    dhikrs: [
      D.hasbunAllah,
      D.laHawla,
      D.yaHayyu,
      D.laIlahaIllaAnta,
      D.allahuLatif,
      D.innaLillah,
    ],
  },
  {
    id: "study-focus",
    name: "Study & Focus",
    category: "Study & Focus",
    description: "Open the heart and mind before learning.",
    emoji: "📖",
    dhikrs: [D.rabbiShrah, D.rabbiZidni, D.bismillah],
  },
  {
    id: "gratitude",
    name: "Gratitude",
    category: "Gratitude",
    description: "Magnify Allah with constant thanks.",
    dhikrs: [D.alhamdulillah, D.subhanAllahWaBihamdihi, D.rabbanaAtina],
  },
  {
    id: "tawakkul",
    name: "Tawakkul",
    category: "Tawakkul",
    description: "Trust Allah and surrender every affair to Him.",
    dhikrs: [D.hasbunAllah, D.tawakkalt, D.laHawla, D.allahuLatif],
  },
  {
    id: "protection",
    name: "Daily Protection",
    category: "Morning Adhkar",
    description: "The 3 Quls and Ayat ul-Kursi for protection.",
    dhikrs: [D.ayatulKursi, D.qulHuwallahu, D.qulAuzuFalaq, D.qulAuzuNas, D.audhuBiKalimat],
  },
];

export function getPackById(id: string): DhikrPack | undefined {
  return LIBRARY_PACKS.find((p) => p.id === id);
}

export const ALL_DHIKRS = D;

import type { Dhikr } from "./dhikr-store";

export interface DhikrPack {
  id: string;
  name: string;
  category: string;
  description: string;
  emoji?: string;
  dhikrs: Dhikr[];
}

export interface DhikrCategory {
  id: string;
  name: string;
  description: string;
  emoji?: string;
}

export const BALANCED_LIBRARY_PACK_ID = "balanced-mixed";

export const CATEGORY_DEFINITIONS = [
  { id: "tasbeeh", name: "Basic Tasbeeh", description: "Praise, glorification, and remembrance.", emoji: "◌" },
  { id: "istighfar", name: "Istighfar", description: "Seeking forgiveness and a softer heart.", emoji: "☾" },
  { id: "salawat", name: "Salawat", description: "Blessings upon the Prophet ﷺ.", emoji: "ﷺ" },
  { id: "morning", name: "Morning Adhkar", description: "Protection and gratitude at daybreak.", emoji: "☀" },
  { id: "evening", name: "Evening Adhkar", description: "Refuge and calm at sunset.", emoji: "☽" },
  { id: "sleep", name: "Sleep Adhkar", description: "Gentle remembrance before rest.", emoji: "🌙" },
  { id: "after-salah", name: "After Salah", description: "Sunnah remembrance after prayer.", emoji: "✦" },
  { id: "tawbah", name: "Tawbah", description: "Returning to Allah with sincerity.", emoji: "♡" },
  { id: "stress-relief", name: "Stress Relief", description: "Dhikr for anxiety, ease, and reliance.", emoji: "🕊" },
  { id: "study-focus", name: "Study & Focus", description: "Duas for knowledge, clarity, and focus.", emoji: "📖" },
  { id: "gratitude", name: "Gratitude", description: "Thankfulness and contentment.", emoji: "✧" },
  { id: "tawakkul", name: "Tawakkul", description: "Trusting Allah in every affair.", emoji: "◍" },
  { id: "dhul-hijjah", name: "Dhul Hijjah", description: "Takbir, tahmid, tahlil, and tasbeeh.", emoji: "✨" },
] as const satisfies readonly DhikrCategory[];

export type DhikrCategoryId = (typeof CATEGORY_DEFINITIONS)[number]["id"];

export const CATEGORIES = CATEGORY_DEFINITIONS.map((category) => category.name);

const categoryName = (id: string) => CATEGORY_DEFINITIONS.find((category) => category.id === id)?.name ?? id;

function dhikr(category: DhikrCategoryId, item: Omit<Dhikr, "category">): Dhikr {
  return { ...item, category };
}

export const DHIKR_DATABASE: Dhikr[] = [
  dhikr("tasbeeh", {
    id: "tasbeeh-subhanallah",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-allahu-akbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 34,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-la-ilaha-illallah",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    transliteration: "La ilaha illallah",
    meaning: "There is no god but Allah",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subhanallahi-wa-bihamdihi",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
    transliteration: "SubhanAllahi wa bihamdihi",
    meaning: "Glory and praise be to Allah",
    target: 100,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subhanallahil-azeem",
    arabic: "سُبْحَانَ ٱللَّٰهِ ٱلْعَظِيمِ",
    transliteration: "SubhanAllahil Azeem",
    meaning: "Glory be to Allah, the Most Great",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-la-hawla",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power nor strength except with Allah",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subhanallahi-walhamdulillah",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ",
    transliteration: "SubhanAllahi walhamdulillahi wa la ilaha illAllahu wallahu akbar",
    meaning: "Glory, praise, tahlil, and takbir",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-la-ilaha-wahdahu",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    transliteration: "La ilaha illAllahu wahdahu la shareeka lah",
    meaning: "There is no god but Allah alone, without partner",
    target: 100,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subbuhun-quddusun",
    arabic: "سُبُّوحٌ قُدُّوسٌ رَبُّ ٱلْمَلَائِكَةِ وَٱلرُّوحِ",
    transliteration: "Subbuhun Quddusun Rabbul-mala'ikati war-Ruh",
    meaning: "Perfect and Holy, Lord of the angels and the Spirit",
    target: 3,
  }),

  dhikr("istighfar", {
    id: "istighfar-astaghfirullah",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah",
    target: 100,
  }),
  dhikr("istighfar", {
    id: "istighfar-wa-atubu-ilayh",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullaha wa atubu ilayh",
    meaning: "I seek Allah's forgiveness and turn to Him",
    target: 100,
  }),
  dhikr("istighfar", {
    id: "istighfar-rabbi-ighfir-li",
    arabic: "رَبِّ ٱغْفِرْ لِي",
    transliteration: "Rabbi ighfir li",
    meaning: "My Lord, forgive me",
    target: 33,
  }),
  dhikr("istighfar", {
    id: "istighfar-allahumma-ighfir-li",
    arabic: "ٱللَّٰهُمَّ ٱغْفِرْ لِي وَٱرْحَمْنِي",
    transliteration: "Allahumma-ghfir li warhamni",
    meaning: "O Allah, forgive me and have mercy on me",
    target: 33,
  }),
  dhikr("istighfar", {
    id: "istighfar-rabbana-zalamna",
    arabic: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَاسِرِينَ",
    transliteration: "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna...",
    meaning: "Our Lord, we have wronged ourselves",
    target: 7,
  }),
  dhikr("istighfar", {
    id: "istighfar-la-ilaha-illa-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "The du'a of Yunus عليه السلام",
    target: 40,
  }),
  dhikr("istighfar", {
    id: "istighfar-rabbi-inni-zalamtu",
    arabic: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَٱغْفِرْ لِي",
    transliteration: "Rabbi inni zalamtu nafsi faghfir li",
    meaning: "My Lord, I have wronged myself, so forgive me",
    target: 7,
  }),
  dhikr("istighfar", {
    id: "istighfar-sayyidul-istighfar",
    arabic: "ٱللَّٰهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ",
    transliteration: "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduk...",
    meaning: "The master supplication for forgiveness",
    target: 1,
  }),

  dhikr("salawat", {
    id: "salawat-sallallahu-alayhi",
    arabic: "صَلَّى ٱللَّٰهُ عَلَيْهِ وَسَلَّمَ",
    transliteration: "SallAllahu 'alayhi wa sallam",
    meaning: "May Allah bless him and grant him peace",
    target: 100,
  }),
  dhikr("salawat", {
    id: "salawat-allahumma-salli-ala-muhammad",
    arabic: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ",
    transliteration: "Allahumma salli 'ala Muhammad",
    meaning: "O Allah, send blessings upon Muhammad ﷺ",
    target: 100,
  }),
  dhikr("salawat", {
    id: "salawat-wa-sallim",
    arabic: "ٱللَّٰهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa sallim 'ala nabiyyina Muhammad",
    meaning: "O Allah, bless and grant peace to our Prophet Muhammad ﷺ",
    target: 100,
  }),
  dhikr("salawat", {
    id: "salawat-ala-muhammad-wa-alihi",
    arabic: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ",
    transliteration: "Allahumma salli 'ala Muhammad wa 'ala aali Muhammad",
    meaning: "Blessings upon Muhammad and the family of Muhammad ﷺ",
    target: 100,
  }),
  dhikr("salawat", {
    id: "salawat-ibrahimiyyah",
    arabic: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ",
    transliteration: "Allahumma salli 'ala Muhammad wa 'ala aali Muhammad kama sallayta 'ala Ibrahim...",
    meaning: "The Ibrahimiyyah salawat recited in salah",
    target: 1,
  }),
  dhikr("salawat", {
    id: "salawat-baarik",
    arabic: "ٱللَّٰهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ",
    transliteration: "Allahumma barik 'ala Muhammad wa 'ala aali Muhammad",
    meaning: "O Allah, place barakah upon Muhammad and his family ﷺ",
    target: 33,
  }),
  dhikr("salawat", {
    id: "salawat-jazallahu-anna",
    arabic: "جَزَى ٱللَّٰهُ عَنَّا مُحَمَّدًا خَيْرًا",
    transliteration: "JazAllahu 'anna Muhammadan khayra",
    meaning: "May Allah reward Muhammad ﷺ with good on our behalf",
    target: 33,
  }),

  dhikr("morning", {
    id: "morning-asbahna",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ ٱلْمُلْكُ لِلَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Asbahna wa asbahal-mulku lillah wal-hamdu lillah",
    meaning: "We entered the morning and the kingdom belongs to Allah",
    target: 1,
  }),
  dhikr("morning", {
    id: "morning-allahumma-bika-asbahna",
    arabic: "ٱللَّٰهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ",
    transliteration: "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namut",
    meaning: "O Allah, by You we enter morning and evening",
    target: 1,
  }),
  dhikr("morning", {
    id: "morning-ayat-kursi",
    arabic: "ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ",
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
    meaning: "Ayat al-Kursi",
    target: 1,
  }),
  dhikr("morning", {
    id: "morning-ikhlas",
    arabic: "قُلْ هُوَ ٱللَّٰهُ أَحَدٌ",
    transliteration: "Qul Huwa Allahu Ahad",
    meaning: "Surah Al-Ikhlas",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-falaq",
    arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
    transliteration: "Qul a'udhu bi Rabbil-Falaq",
    meaning: "Surah Al-Falaq",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-nas",
    arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
    transliteration: "Qul a'udhu bi Rabbin-Nas",
    meaning: "Surah An-Nas",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-bismillah-protection",
    arabic: "بِسْمِ ٱللَّٰهِ ٱلَّذِي لَا يَضُرُّ مَعَ ٱسْمِهِ شَيْءٌ فِي ٱلْأَرْضِ وَلَا فِي ٱلسَّمَاءِ",
    transliteration: "Bismillahilladhi la yadurru ma'asmihi shay'un...",
    meaning: "In Allah's name, nothing can harm with His name",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-raditu-billah",
    arabic: "رَضِيتُ بِٱللَّٰهِ رَبًّا وَبِٱلْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ ﷺ نَبِيًّا",
    transliteration: "Raditu billahi Rabba, wa bil-Islami dina, wa bi Muhammadin nabiyya",
    meaning: "I am pleased with Allah as Lord, Islam as religion, and Muhammad ﷺ as Prophet",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-hasbi-allah",
    arabic: "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ",
    transliteration: "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkalt",
    meaning: "Allah is sufficient for me; upon Him I rely",
    target: 7,
  }),

  dhikr("evening", {
    id: "evening-amsayna",
    arabic: "أَمْسَيْنَا وَأَمْسَى ٱلْمُلْكُ لِلَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Amsayna wa amsal-mulku lillah wal-hamdu lillah",
    meaning: "We entered the evening and the kingdom belongs to Allah",
    target: 1,
  }),
  dhikr("evening", {
    id: "evening-allahumma-bika-amsayna",
    arabic: "ٱللَّٰهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ",
    transliteration: "Allahumma bika amsayna wa bika asbahna wa bika nahya wa bika namut",
    meaning: "O Allah, by You we enter evening and morning",
    target: 1,
  }),
  dhikr("evening", {
    id: "evening-ayat-kursi",
    arabic: "ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ",
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
    meaning: "Ayat al-Kursi",
    target: 1,
  }),
  dhikr("evening", {
    id: "evening-ikhlas",
    arabic: "قُلْ هُوَ ٱللَّٰهُ أَحَدٌ",
    transliteration: "Qul Huwa Allahu Ahad",
    meaning: "Surah Al-Ikhlas",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-falaq",
    arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ",
    transliteration: "Qul a'udhu bi Rabbil-Falaq",
    meaning: "Surah Al-Falaq",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-nas",
    arabic: "قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
    transliteration: "Qul a'udhu bi Rabbin-Nas",
    meaning: "Surah An-Nas",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-audhu-bi-kalimat",
    arabic: "أَعُوذُ بِكَلِمَاتِ ٱللَّٰهِ ٱلتَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bi kalimatillahit-tammati min sharri ma khalaq",
    meaning: "I seek refuge in Allah's perfect words from evil",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-allahumma-inni-amsaytu",
    arabic: "ٱللَّٰهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ",
    transliteration: "Allahumma inni amsaytu ushhiduka wa ushhidu hamalata 'arshik...",
    meaning: "O Allah, I have entered evening calling You to witness",
    target: 4,
  }),

  dhikr("sleep", {
    id: "sleep-bismika-amutu",
    arabic: "بِٱسْمِكَ ٱللَّٰهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    meaning: "In Your name, O Allah, I die and live",
    target: 1,
  }),
  dhikr("sleep", {
    id: "sleep-bismika-rabbi",
    arabic: "بِٱسْمِكَ رَبِّي وَضَعْتُ جَنْبِي وَبِكَ أَرْفَعُهُ",
    transliteration: "Bismika Rabbi wada'tu janbi wa bika arfa'uh",
    meaning: "In Your name, my Lord, I lay down and rise",
    target: 1,
  }),
  dhikr("sleep", {
    id: "sleep-allahumma-qini",
    arabic: "ٱللَّٰهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
    transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak",
    meaning: "O Allah, protect me from Your punishment",
    target: 3,
  }),
  dhikr("sleep", {
    id: "sleep-subhanallah",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 33,
  }),
  dhikr("sleep", {
    id: "sleep-alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  }),
  dhikr("sleep", {
    id: "sleep-allahu-akbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 34,
  }),
  dhikr("sleep", {
    id: "sleep-ayat-kursi",
    arabic: "ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ",
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
    meaning: "Ayat al-Kursi before sleep",
    target: 1,
  }),
  dhikr("sleep", {
    id: "sleep-three-quls",
    arabic: "قُلْ هُوَ ٱللَّٰهُ أَحَدٌ ۝ قُلْ أَعُوذُ بِرَبِّ ٱلْفَلَقِ ۝ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ",
    transliteration: "Al-Ikhlas, Al-Falaq, An-Nas",
    meaning: "The three Quls before sleep",
    target: 3,
  }),

  dhikr("after-salah", {
    id: "after-salah-astaghfirullah",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek Allah's forgiveness after salah",
    target: 3,
  }),
  dhikr("after-salah", {
    id: "after-salah-antas-salam",
    arabic: "ٱللَّٰهُمَّ أَنْتَ ٱلسَّلَامُ وَمِنْكَ ٱلسَّلَامُ تَبَارَكْتَ يَا ذَا ٱلْجَلَالِ وَٱلْإِكْرَامِ",
    transliteration: "Allahumma Antas-Salam wa minkas-salam tabarakta ya Dhal-Jalali wal-Ikram",
    meaning: "O Allah, You are Peace and from You is peace",
    target: 1,
  }),
  dhikr("after-salah", {
    id: "after-salah-subhanallah",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 33,
  }),
  dhikr("after-salah", {
    id: "after-salah-alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 33,
  }),
  dhikr("after-salah", {
    id: "after-salah-allahu-akbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 33,
  }),
  dhikr("after-salah", {
    id: "after-salah-la-ilaha-wahdahu",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ",
    transliteration: "La ilaha illAllahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamd",
    meaning: "There is no god but Allah alone",
    target: 1,
  }),
  dhikr("after-salah", {
    id: "after-salah-ayat-kursi",
    arabic: "ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ ٱلْحَيُّ ٱلْقَيُّومُ",
    transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
    meaning: "Ayat al-Kursi after salah",
    target: 1,
  }),

  dhikr("tawbah", {
    id: "tawbah-astaghfirullah-al-azeem",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ ٱلْعَظِيمَ ٱلَّذِي لَا إِلَٰهَ إِلَّا هُوَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullahal-'Azeem alladhi la ilaha illa Huwa wa atubu ilayh",
    meaning: "I seek forgiveness from Allah the Mighty and repent to Him",
    target: 100,
  }),
  dhikr("tawbah", {
    id: "tawbah-rabbighfir-warham",
    arabic: "رَبِّ ٱغْفِرْ وَٱرْحَمْ وَأَنْتَ خَيْرُ ٱلرَّاحِمِينَ",
    transliteration: "Rabbi-ghfir warham wa Anta khayrur-rahimeen",
    meaning: "My Lord, forgive and have mercy",
    target: 7,
  }),
  dhikr("tawbah", {
    id: "tawbah-rabbana-zalamna",
    arabic: "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَاسِرِينَ",
    transliteration: "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna...",
    meaning: "Our Lord, we have wronged ourselves",
    target: 7,
  }),
  dhikr("tawbah", {
    id: "tawbah-la-ilaha-illa-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "There is no god but You; I was among the wrongdoers",
    target: 40,
  }),
  dhikr("tawbah", {
    id: "tawbah-allahumma-innaka-afuww",
    arabic: "ٱللَّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ ٱلْعَفْوَ فَٱعْفُ عَنِّي",
    transliteration: "Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni",
    meaning: "O Allah, You are Pardoning and love pardon, so pardon me",
    target: 33,
  }),
  dhikr("tawbah", {
    id: "tawbah-rabbi-inni-zalamtu",
    arabic: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَٱغْفِرْ لِي",
    transliteration: "Rabbi inni zalamtu nafsi faghfir li",
    meaning: "My Lord, I have wronged myself, so forgive me",
    target: 7,
  }),

  dhikr("stress-relief", {
    id: "stress-hasbunallah",
    arabic: "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ",
    transliteration: "HasbunAllahu wa ni'mal wakeel",
    meaning: "Allah is sufficient for us and the best disposer of affairs",
    target: 33,
  }),
  dhikr("stress-relief", {
    id: "stress-la-hawla",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power nor strength except with Allah",
    target: 33,
  }),
  dhikr("stress-relief", {
    id: "stress-ya-hayyu",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    transliteration: "Ya Hayyu Ya Qayyumu bi rahmatika astagheeth",
    meaning: "O Ever-Living, O Sustainer, by Your mercy I seek help",
    target: 33,
  }),
  dhikr("stress-relief", {
    id: "stress-allahumma-rahmataka",
    arabic: "ٱللَّٰهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ",
    transliteration: "Allahumma rahmataka arju fala takilni ila nafsi tarfata 'ayn",
    meaning: "O Allah, I hope for Your mercy; do not leave me to myself",
    target: 7,
  }),
  dhikr("stress-relief", {
    id: "stress-la-ilaha-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "A supplication of relief and return",
    target: 40,
  }),
  dhikr("stress-relief", {
    id: "stress-hasbi-allahu",
    arabic: "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ",
    transliteration: "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkalt",
    meaning: "Allah is sufficient for me; upon Him I rely",
    target: 7,
  }),
  dhikr("stress-relief", {
    id: "stress-inna-lillah",
    arabic: "إِنَّا لِلَّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ",
    transliteration: "Inna lillahi wa inna ilayhi raji'un",
    meaning: "Indeed we belong to Allah and to Him we return",
    target: 7,
  }),

  dhikr("study-focus", {
    id: "study-rabbi-zidni-ilma",
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    transliteration: "Rabbi zidni 'ilma",
    meaning: "My Lord, increase me in knowledge",
    target: 33,
  }),
  dhikr("study-focus", {
    id: "study-rabbi-shrah-li-sadri",
    arabic: "رَبِّ ٱشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    transliteration: "Rabbi shrah li sadri wa yassir li amri",
    meaning: "My Lord, expand my chest and ease my task",
    target: 11,
  }),
  dhikr("study-focus", {
    id: "study-allahumma-ilman-nafia",
    arabic: "ٱللَّٰهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا",
    transliteration: "Allahumma inni as'aluka 'ilman nafi'an wa rizqan tayyiban wa 'amalan mutaqabbala",
    meaning: "O Allah, I ask You for beneficial knowledge",
    target: 7,
  }),
  dhikr("study-focus", {
    id: "study-rabbi-yassir",
    arabic: "رَبِّ يَسِّرْ وَلَا تُعَسِّرْ",
    transliteration: "Rabbi yassir wa la tu'assir",
    meaning: "My Lord, make it easy and do not make it difficult",
    target: 33,
  }),
  dhikr("study-focus", {
    id: "study-rabbi-adkhilni",
    arabic: "رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ",
    transliteration: "Rabbi adkhilni mudkhala sidqin wa akhrijni mukhraja sidq",
    meaning: "My Lord, let my entry and exit be truthful",
    target: 7,
  }),
  dhikr("study-focus", {
    id: "study-allahumma-faqihni",
    arabic: "ٱللَّٰهُمَّ فَقِّهْنِي فِي ٱلدِّينِ",
    transliteration: "Allahumma faqqihni fid-deen",
    meaning: "O Allah, grant me understanding of the religion",
    target: 11,
  }),

  dhikr("gratitude", {
    id: "gratitude-alhamdulillah",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 100,
  }),
  dhikr("gratitude", {
    id: "gratitude-alhamdulillah-kathiran",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ",
    transliteration: "Alhamdulillahi hamdan kathiran tayyiban mubarakan feeh",
    meaning: "Abundant, pure, blessed praise belongs to Allah",
    target: 33,
  }),
  dhikr("gratitude", {
    id: "gratitude-rabbi-awzini",
    arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ ٱلَّتِي أَنْعَمْتَ عَلَيَّ",
    transliteration: "Rabbi awzi'ni an ashkura ni'mataka allati an'amta 'alayya",
    meaning: "My Lord, enable me to be grateful for Your favor",
    target: 7,
  }),
  dhikr("gratitude", {
    id: "gratitude-rabbana-atina",
    arabic: "رَبَّنَا آتِنَا فِي ٱلدُّنْيَا حَسَنَةً وَفِي ٱلْآخِرَةِ حَسَنَةً",
    transliteration: "Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah",
    meaning: "Our Lord, give us good in this world and the next",
    target: 7,
  }),
  dhikr("gratitude", {
    id: "gratitude-allahumma-ma-asbaha",
    arabic: "ٱللَّٰهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ فَمِنْكَ وَحْدَكَ",
    transliteration: "Allahumma ma asbaha bi min ni'matin faminka wahdak",
    meaning: "O Allah, every blessing this morning is from You alone",
    target: 1,
  }),
  dhikr("gratitude", {
    id: "gratitude-subhanallahi-wa-bihamdihi",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
    transliteration: "SubhanAllahi wa bihamdihi",
    meaning: "Glory and praise be to Allah",
    target: 100,
  }),

  dhikr("tawakkul", {
    id: "tawakkul-tawakkaltu-alallah",
    arabic: "تَوَكَّلْتُ عَلَى ٱللَّٰهِ",
    transliteration: "Tawakkaltu 'ala Allah",
    meaning: "I place my trust in Allah",
    target: 33,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-hasbunallah",
    arabic: "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ",
    transliteration: "HasbunAllahu wa ni'mal wakeel",
    meaning: "Allah is sufficient for us and the best disposer",
    target: 33,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-bismillah-tawakkaltu",
    arabic: "بِسْمِ ٱللَّٰهِ تَوَكَّلْتُ عَلَى ٱللَّٰهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ",
    transliteration: "Bismillah, tawakkaltu 'ala Allah, wa la hawla wa la quwwata illa billah",
    meaning: "In Allah's name, I rely upon Allah",
    target: 1,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-hasbi-allahu",
    arabic: "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ",
    transliteration: "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkalt",
    meaning: "Allah is sufficient for me; upon Him I rely",
    target: 7,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-afawwidu-amri",
    arabic: "وَأُفَوِّضُ أَمْرِي إِلَى ٱللَّٰهِ إِنَّ ٱللَّٰهَ بَصِيرٌ بِٱلْعِبَادِ",
    transliteration: "Wa ufawwidu amri ila Allah, inna Allaha Baseerun bil-'ibad",
    meaning: "I entrust my affair to Allah",
    target: 7,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-in-yansurkum",
    arabic: "إِن يَنصُرْكُمُ ٱللَّٰهُ فَلَا غَالِبَ لَكُمْ",
    transliteration: "In yansurkumullahu fala ghaliba lakum",
    meaning: "If Allah helps you, none can overcome you",
    target: 7,
  }),

  dhikr("dhul-hijjah", {
    id: "dhul-hijjah-takbir",
    arabic: "ٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ وَلِلَّٰهِ ٱلْحَمْدُ",
    transliteration: "Allahu akbar, Allahu akbar, la ilaha illAllah, wallahu akbar, wa lillahil-hamd",
    meaning: "The takbir of Dhul Hijjah",
    target: 33,
  }),
  dhikr("dhul-hijjah", {
    id: "dhul-hijjah-tahleel",
    arabic: "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ",
    transliteration: "La ilaha illAllah",
    meaning: "There is no god but Allah",
    target: 100,
  }),
  dhikr("dhul-hijjah", {
    id: "dhul-hijjah-tahmeed",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Alhamdulillah",
    meaning: "All praise is due to Allah",
    target: 100,
  }),
  dhikr("dhul-hijjah", {
    id: "dhul-hijjah-tasbeeh",
    arabic: "سُبْحَانَ ٱللَّٰهِ",
    transliteration: "SubhanAllah",
    meaning: "Glory be to Allah",
    target: 100,
  }),
  dhikr("dhul-hijjah", {
    id: "dhul-hijjah-allahu-akbar",
    arabic: "ٱللَّٰهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    meaning: "Allah is the Greatest",
    target: 100,
  }),
  dhikr("dhul-hijjah", {
    id: "dhul-hijjah-talbiya",
    arabic: "لَبَّيْكَ ٱللَّٰهُمَّ لَبَّيْكَ لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ",
    transliteration: "Labbayka Allahumma labbayk, labbayka la shareeka laka labbayk",
    meaning: "The talbiyah of Hajj",
    target: 33,
  }),
];

const PACK_ALIASES: Record<string, string> = {
  "basic-tasbeeh": "tasbeeh",
  "morning-adhkar": "morning",
  "evening-adhkar": "evening",
  "sleep-adhkar": "sleep",
  "tawbah-peace": "tawbah",
  "stress-anxiety": "stress-relief",
};

export function getCategoryById(id: string): DhikrCategory | undefined {
  return CATEGORY_DEFINITIONS.find((category) => category.id === id);
}

export function getDhikrsByCategory(categoryId: string): Dhikr[] {
  return DHIKR_DATABASE.filter((item) => item.category === categoryId);
}

export function getBalancedDhikrs(enabledCategoryIds?: string[]): Dhikr[] {
  const enabled = enabledCategoryIds?.length
    ? new Set(enabledCategoryIds)
    : new Set(CATEGORY_DEFINITIONS.filter((category) => category.id !== "dhul-hijjah").map((category) => category.id));
  const filtered = DHIKR_DATABASE.filter((item) => item.category && enabled.has(item.category));
  return filtered.length > 0 ? filtered : DHIKR_DATABASE.filter((item) => item.category !== "dhul-hijjah");
}

function createCategoryPack(category: DhikrCategory): DhikrPack {
  return {
    id: category.id,
    name: category.name,
    category: category.name,
    description: category.description,
    emoji: category.emoji,
    dhikrs: getDhikrsByCategory(category.id),
  };
}

export function createBalancedPack(enabledCategoryIds?: string[]): DhikrPack {
  return {
    id: BALANCED_LIBRARY_PACK_ID,
    name: "Balanced Dhikr",
    category: "Balanced",
    description: "A calm mixed rotation across tasbeeh, istighfar, salawat, and daily adhkar.",
    emoji: "◌",
    dhikrs: getBalancedDhikrs(enabledCategoryIds),
  };
}

export const LIBRARY_PACKS: DhikrPack[] = [
  createBalancedPack(),
  ...CATEGORY_DEFINITIONS.map(createCategoryPack),
];

export function getPackById(id: string): DhikrPack | undefined {
  const normalized = PACK_ALIASES[id] ?? id;
  if (normalized === BALANCED_LIBRARY_PACK_ID) return createBalancedPack();
  return LIBRARY_PACKS.find((pack) => pack.id === normalized);
}

export function getDhikrById(id: string): Dhikr | undefined {
  return DHIKR_DATABASE.find((item) => item.id === id);
}

export const ALL_DHIKRS = Object.fromEntries(DHIKR_DATABASE.map((item) => [item.id, item])) as Record<string, Dhikr>;

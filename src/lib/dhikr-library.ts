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
  {
    id: "tasbeeh",
    name: "Basic Tasbeeh",
    description: "Praise, glorification, and remembrance.",
    emoji: "◌",
  },
  {
    id: "istighfar",
    name: "Istighfar",
    description: "Seeking forgiveness and a softer heart.",
    emoji: "☾",
  },
  { id: "salawat", name: "Salawat", description: "Blessings upon the Prophet ﷺ.", emoji: "ﷺ" },
  {
    id: "morning",
    name: "Morning Adhkar",
    description: "Protection and gratitude at daybreak.",
    emoji: "☀",
  },
  { id: "evening", name: "Evening Adhkar", description: "Refuge and calm at sunset.", emoji: "☽" },
  {
    id: "sleep",
    name: "Sleep Adhkar",
    description: "Gentle remembrance before rest.",
    emoji: "🌙",
  },
  {
    id: "after-salah",
    name: "After Salah",
    description: "Readings grouped for after prayer.",
    emoji: "✦",
  },
  { id: "tawbah", name: "Tawbah", description: "Returning to Allah with sincerity.", emoji: "♡" },
  {
    id: "stress-relief",
    name: "Stress Relief",
    description: "Dhikr for anxiety, ease, and reliance.",
    emoji: "🕊",
  },
  {
    id: "study-focus",
    name: "Study & Focus",
    description: "Duas for knowledge, clarity, and focus.",
    emoji: "📖",
  },
  { id: "gratitude", name: "Gratitude", description: "Thankfulness and contentment.", emoji: "✧" },
  { id: "tawakkul", name: "Tawakkul", description: "Trusting Allah in every affair.", emoji: "◍" },
  {
    id: "dhul-hijjah",
    name: "Dhul Hijjah",
    description: "Takbir, tahmid, tahlil, and tasbeeh.",
    emoji: "✨",
  },
] as const satisfies readonly DhikrCategory[];

export type DhikrCategoryId = (typeof CATEGORY_DEFINITIONS)[number]["id"];

export const CATEGORIES = CATEGORY_DEFINITIONS.map((category) => category.name);

export type LibraryEntry = Dhikr & { muslim?: string };
function dhikr(category: DhikrCategoryId, item: Omit<LibraryEntry, "category">): LibraryEntry {
  return { ...item, category };
}

export const DHIKR_DATABASE: LibraryEntry[] = [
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
    arabic:
      "سُبْحَانَ ٱللَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ وَلَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ",
    transliteration: "SubhanAllahi walhamdulillahi wa la ilaha illAllahu wallahu akbar",
    meaning:
      "Glory and praise belong to Allah. There is no god but Allah and Allah is the Greatest.",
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
    arabic:
      "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَاسِرِينَ",
    transliteration:
      "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakuunanna minal-khasiriin.",
    meaning:
      "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will certainly be among the losers.",
    target: 7,
  }),
  dhikr("istighfar", {
    id: "istighfar-la-ilaha-illa-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "There is no god but You. Glory be to You. I was indeed among the wrongdoers.",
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
    arabic:
      "ٱللَّٰهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا ٱسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَٱغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ ٱلذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana abduk, wa ana ala ahdika wa wa'dika mastata't, a'udhu bika min sharri ma sana't, abu'u laka bini'matika alayya wa abu'u bidhanbi, faghfir li fa innahu la yaghfirudh-dhunuba illa Ant.",
    meaning:
      "O Allah, You are my Lord. None is worthy of worship but You. You created me and I am Your servant. I keep my covenant and promise to You as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favour to me and confess my sin. Forgive me, for only You forgive sins.",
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
    meaning: "O Allah, send prayers upon Muhammad and the family of Muhammad.",
    target: 100,
  }),
  dhikr("salawat", {
    id: "salawat-ibrahimiyyah",
    arabic:
      "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ۝ ٱللَّٰهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَىٰ إِبْرَاهِيمَ وَعَلَىٰ آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    transliteration:
      "Allahumma salli ala Muhammadin wa ala ali Muhammad, kama sallayta ala Ibrahima wa ala ali Ibrahim, innaka Hamidun Majeed. Allahumma barik ala Muhammadin wa ala ali Muhammad, kama barakta ala Ibrahima wa ala ali Ibrahim, innaka Hamidun Majeed.",
    meaning:
      "O Allah, send prayers upon Muhammad and his family as You sent prayers upon Ibrahim and his family. You are Praiseworthy and Glorious. O Allah, bless Muhammad and his family as You blessed Ibrahim and his family. You are Praiseworthy and Glorious.",
    target: 1,
  }),
  dhikr("salawat", {
    id: "salawat-baarik",
    arabic: "ٱللَّٰهُمَّ بَارِكْ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ",
    transliteration: "Allahumma barik 'ala Muhammad wa 'ala aali Muhammad",
    meaning: "O Allah, bless Muhammad and the family of Muhammad.",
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
    meaning: "We have entered morning and all dominion belongs to Allah. Praise belongs to Allah.",
    target: 1,
  }),
  dhikr("morning", {
    id: "morning-allahumma-bika-asbahna",
    arabic: "ٱللَّٰهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ",
    transliteration: "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namut",
    meaning: "O Allah, by You we reach morning and evening, by You we live and by You we die.",
    target: 1,
  }),
  dhikr("morning", {
    id: "morning-ayat-kursi",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta'khudhahu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhalladhi yashfa'u indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bishay'in min ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifzuhuma. Wa Huwal-Aliyyul-Azeem.",
    meaning:
      "Allah! There is no god but Him, the Ever-Living, the Sustainer. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and earth. Who can intercede with Him except by His permission? He knows what lies before them and behind them. They grasp nothing of His knowledge except what He wills. His Kursi encompasses the heavens and earth. Guarding them does not tire Him. He is the Most High, the Magnificent.",
    target: 1,
  }),
  dhikr("morning", {
    id: "morning-ikhlas",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    transliteration:
      "Qul Huwa Allahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.",
    meaning:
      "Say, He is Allah, One. Allah, the One on whom all depend. He neither begets nor was born. None is equal to Him.",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-falaq",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    transliteration:
      "Qul a'udhu bi Rabbil-Falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-uqad. Wa min sharri hasidin idha hasad.",
    meaning:
      "Say, I seek refuge in the Lord of daybreak from the evil of what He created, from the evil of darkness as it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies.",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-nas",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
    transliteration:
      "Qul a'udhu bi Rabbin-Nas. Malikin-Nas. Ilahin-Nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.",
    meaning:
      "Say, I seek refuge in the Lord of humanity, the King of humanity, the God of humanity, from the evil of the retreating whisperer who whispers into human hearts, from among jinn and people.",
    target: 3,
  }),
  dhikr("morning", {
    id: "morning-bismillah-protection",
    arabic:
      "بِسْمِ ٱللَّٰهِ ٱلَّذِي لَا يَضُرُّ مَعَ ٱسْمِهِ شَيْءٌ فِي ٱلْأَرْضِ وَلَا فِي ٱلسَّمَاءِ وَهُوَ ٱلسَّمِيعُ ٱلْعَلِيمُ",
    transliteration:
      "Bismillahilladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama', wa Huwas-Sami'ul-Aleem.",
    meaning:
      "In the name of Allah, with whose name nothing on earth or in heaven can harm. He is the All-Hearing, the All-Knowing.",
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
    meaning: "Allah is enough for me. There is no god but Him. In Him I trust.",
    target: 7,
  }),
  dhikr("evening", {
    id: "evening-amsayna",
    arabic: "أَمْسَيْنَا وَأَمْسَى ٱلْمُلْكُ لِلَّٰهِ وَٱلْحَمْدُ لِلَّٰهِ",
    transliteration: "Amsayna wa amsal-mulku lillah wal-hamdu lillah",
    meaning: "We have entered evening and all dominion belongs to Allah. Praise belongs to Allah.",
    target: 1,
  }),
  dhikr("evening", {
    id: "evening-allahumma-bika-amsayna",
    arabic: "ٱللَّٰهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ",
    transliteration: "Allahumma bika amsayna wa bika asbahna wa bika nahya wa bika namut",
    meaning: "O Allah, by You we reach evening and morning, by You we live and by You we die.",
    target: 1,
  }),
  dhikr("evening", {
    id: "evening-ayat-kursi",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta'khudhahu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhalladhi yashfa'u indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bishay'in min ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifzuhuma. Wa Huwal-Aliyyul-Azeem.",
    meaning:
      "Allah! There is no god but Him, the Ever-Living, the Sustainer. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and earth. Who can intercede with Him except by His permission? He knows what lies before them and behind them. They grasp nothing of His knowledge except what He wills. His Kursi encompasses the heavens and earth. Guarding them does not tire Him. He is the Most High, the Magnificent.",
    target: 1,
  }),
  dhikr("evening", {
    id: "evening-ikhlas",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
    transliteration:
      "Qul Huwa Allahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.",
    meaning:
      "Say, He is Allah, One. Allah, the One on whom all depend. He neither begets nor was born. None is equal to Him.",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-falaq",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    transliteration:
      "Qul a'udhu bi Rabbil-Falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-uqad. Wa min sharri hasidin idha hasad.",
    meaning:
      "Say, I seek refuge in the Lord of daybreak from the evil of what He created, from the evil of darkness as it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies.",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-nas",
    arabic:
      "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
    transliteration:
      "Qul a'udhu bi Rabbin-Nas. Malikin-Nas. Ilahin-Nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.",
    meaning:
      "Say, I seek refuge in the Lord of humanity, the King of humanity, the God of humanity, from the evil of the retreating whisperer who whispers into human hearts, from among jinn and people.",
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
    arabic:
      "ٱللَّٰهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
    transliteration:
      "Allahumma inni amsaytu ushhiduka wa ushhidu hamalata arshik, wa mala'ikataka wa jami'a khalqik, annaka Antallahu la ilaha illa Ant, wa anna Muhammadan abduka wa rasuluk.",
    meaning:
      "O Allah, this evening I call You, the bearers of Your Throne, Your angels and all Your creation to witness that You are Allah, there is no god but You, and Muhammad is Your servant and messenger.",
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
    meaning: "O Allah, protect me from Your punishment on the day You resurrect Your servants.",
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
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta'khudhahu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhalladhi yashfa'u indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bishay'in min ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifzuhuma. Wa Huwal-Aliyyul-Azeem.",
    meaning:
      "Allah! There is no god but Him, the Ever-Living, the Sustainer. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and earth. Who can intercede with Him except by His permission? He knows what lies before them and behind them. They grasp nothing of His knowledge except what He wills. His Kursi encompasses the heavens and earth. Guarding them does not tire Him. He is the Most High, the Magnificent.",
    target: 1,
  }),
  dhikr("sleep", {
    id: "sleep-three-quls",
    arabic:
      "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
    transliteration:
      "Al-Ikhlas: Qul Huwa Allahu Ahad. Allahus-Samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad. | Al-Falaq: Qul a'udhu bi Rabbil-Falaq. Min sharri ma khalaq. Wa min sharri ghasiqin idha waqab. Wa min sharrin-naffathati fil-uqad. Wa min sharri hasidin idha hasad. | An-Nas: Qul a'udhu bi Rabbin-Nas. Malikin-Nas. Ilahin-Nas. Min sharril-waswasil-khannas. Alladhi yuwaswisu fi sudurin-nas. Minal-jinnati wan-nas.",
    meaning:
      "Say, He is Allah, One. Allah, the One on whom all depend. He neither begets nor was born. None is equal to Him. Say, I seek refuge in the Lord of daybreak from the evil of what He created, from the evil of darkness as it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies. Say, I seek refuge in the Lord of humanity, the King of humanity, the God of humanity, from the evil of the retreating whisperer who whispers into human hearts, from among jinn and people.",
    target: 3,
  }),
  dhikr("after-salah", {
    id: "after-salah-astaghfirullah",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ",
    transliteration: "Astaghfirullah",
    meaning: "I seek forgiveness from Allah.",
    target: 3,
  }),
  dhikr("after-salah", {
    id: "after-salah-antas-salam",
    arabic:
      "ٱللَّٰهُمَّ أَنْتَ ٱلسَّلَامُ وَمِنْكَ ٱلسَّلَامُ تَبَارَكْتَ ذَا ٱلْجَلَالِ وَٱلْإِكْرَامِ",
    transliteration:
      "Allāhumma anta as-salāmu wa minka as-salām, tabārakta dhā al-jalāli wal-ikrām.",
    meaning:
      "O Allah, You are Peace and peace comes from You. Blessed are You, Possessor of majesty and honour.",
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
    meaning: "There is no god but Allah alone, without partner. Dominion and praise belong to Him.",
    target: 1,
  }),
  dhikr("after-salah", {
    id: "after-salah-ayat-kursi",
    arabic:
      "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta'khudhahu sinatun wa la nawm. Lahu ma fis-samawati wa ma fil-ard. Man dhalladhi yashfa'u indahu illa bi-idhnih. Ya'lamu ma bayna aydihim wa ma khalfahum. Wa la yuhituna bishay'in min ilmihi illa bima sha'. Wasi'a kursiyyuhus-samawati wal-ard. Wa la ya'uduhu hifzuhuma. Wa Huwal-Aliyyul-Azeem.",
    meaning:
      "Allah! There is no god but Him, the Ever-Living, the Sustainer. Neither drowsiness nor sleep overtakes Him. To Him belongs all that is in the heavens and earth. Who can intercede with Him except by His permission? He knows what lies before them and behind them. They grasp nothing of His knowledge except what He wills. His Kursi encompasses the heavens and earth. Guarding them does not tire Him. He is the Most High, the Magnificent.",
    target: 1,
  }),
  dhikr("tawbah", {
    id: "tawbah-astaghfirullah-al-azeem",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ ٱلْعَظِيمَ ٱلَّذِي لَا إِلَٰهَ إِلَّا هُوَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullahal-'Azeem alladhi la ilaha illa Huwa wa atubu ilayh",
    meaning:
      "I seek forgiveness from Allah the Magnificent, besides whom there is no god, and I repent to Him.",
    target: 100,
  }),
  dhikr("tawbah", {
    id: "tawbah-rabbighfir-warham",
    arabic: "رَبِّ ٱغْفِرْ وَٱرْحَمْ وَأَنْتَ خَيْرُ ٱلرَّاحِمِينَ",
    transliteration: "Rabbi-ghfir warham wa Anta khayrur-rahimeen",
    meaning: "My Lord, forgive and show mercy. You are the best of those who show mercy.",
    target: 7,
  }),
  dhikr("tawbah", {
    id: "tawbah-rabbana-zalamna",
    arabic:
      "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَاسِرِينَ",
    transliteration:
      "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakuunanna minal-khasiriin.",
    meaning:
      "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will certainly be among the losers.",
    target: 7,
  }),
  dhikr("tawbah", {
    id: "tawbah-la-ilaha-illa-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "There is no god but You. Glory be to You. I was indeed among the wrongdoers.",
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
    meaning:
      "O Allah, I hope for Your mercy. Do not leave me to myself even for the blink of an eye.",
    target: 7,
  }),
  dhikr("stress-relief", {
    id: "stress-la-ilaha-anta",
    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّالِمِينَ",
    transliteration: "La ilaha illa Anta subhanaka inni kuntu minaz-zalimeen",
    meaning: "There is no god but You. Glory be to You. I was indeed among the wrongdoers.",
    target: 40,
  }),
  dhikr("stress-relief", {
    id: "stress-hasbi-allahu",
    arabic: "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ",
    transliteration: "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkalt",
    meaning: "Allah is enough for me. There is no god but Him. In Him I trust.",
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
    arabic:
      "ٱللَّٰهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا",
    transliteration:
      "Allahumma inni as'aluka 'ilman nafi'an wa rizqan tayyiban wa 'amalan mutaqabbala",
    meaning: "O Allah, I ask You for beneficial knowledge, wholesome provision and accepted deeds.",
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
    arabic: "بِسْمِ ٱللَّٰهِ تَوَكَّلْتُ عَلَى ٱللَّٰهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ",
    transliteration: "Bismillāh, tawakkaltu ʿalā Allāh, lā ḥawla wa lā quwwata illā billāh.",
    meaning:
      "In Allah’s name, I trust in Allah. There is no power or strength except through Allah.",
    target: 1,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-hasbi-allahu",
    arabic: "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ",
    transliteration: "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkalt",
    meaning: "Allah is enough for me. There is no god but Him. In Him I trust.",
    target: 7,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-afawwidu-amri",
    arabic: "وَأُفَوِّضُ أَمْرِي إِلَى ٱللَّٰهِ إِنَّ ٱللَّٰهَ بَصِيرٌ بِٱلْعِبَادِ",
    transliteration: "Wa ufawwidu amri ila Allah, inna Allaha Baseerun bil-'ibad",
    meaning: "I entrust my affairs to Allah. Allah sees His servants.",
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
    arabic:
      "ٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ وَلِلَّٰهِ ٱلْحَمْدُ",
    transliteration:
      "Allāhu akbar, Allāhu akbar, lā ilāha illā Allāh, wallāhu akbar, Allāhu akbar, wa lillāhi l-ḥamd.",
    meaning:
      "Allah is the Greatest, Allah is the Greatest. There is no god but Allah. Allah is the Greatest, Allah is the Greatest, and all praise belongs to Allah.",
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
    meaning:
      "Here I am at Your service, O Allah, here I am. Here I am, You have no partner, here I am.",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subhanallah-adada",
    arabic:
      "سُبْحَانَ ٱللَّٰهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
    transliteration:
      "SubhanAllahi 'adada khalqih, wa rida nafsih, wa zinata 'arshih, wa midada kalimatih",
    meaning:
      "Glory be to Allah, as much as His creation, His pleasure, the weight of His Throne, and the ink of His words",
    target: 3,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-bismillah",
    arabic: "بِسْمِ ٱللَّٰهِ",
    transliteration: "Bismillah",
    meaning: "In the name of Allah",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subhana-rabbi-azeem",
    arabic: "سُبْحَانَ رَبِّيَ ٱلْعَظِيمِ",
    transliteration: "Subhana Rabbiyal-'Azeem",
    meaning: "Glory be to my Lord, the Most Great",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-subhana-rabbi-ala",
    arabic: "سُبْحَانَ رَبِّيَ ٱلْأَعْلَىٰ",
    transliteration: "Subhana Rabbiyal-A'la",
    meaning: "Glory be to my Lord, the Most High",
    target: 33,
  }),
  dhikr("tasbeeh", {
    id: "tasbeeh-allahumma-ainni",
    arabic: "ٱللَّٰهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik",
    meaning: "O Allah, help me to remember You, thank You, and worship You well",
    target: 7,
  }),
  dhikr("istighfar", {
    id: "istighfar-allahumma-anta-rabbi",
    arabic: "ٱللَّٰهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ",
    transliteration: "Allahumma Anta Rabbi la ilaha illa Ant",
    meaning: "O Allah, You are my Lord; none has the right to be worshipped but You",
    target: 33,
  }),
  dhikr("istighfar", {
    id: "istighfar-ghaffar",
    arabic: "يَا غَفَّارُ ٱغْفِرْ لِي",
    transliteration: "Ya Ghaffar, ighfir li",
    meaning: "O Oft-Forgiving, forgive me",
    target: 33,
  }),
  dhikr("istighfar", {
    id: "istighfar-allahumma-tahhirni",
    arabic: "ٱللَّٰهُمَّ طَهِّرْنِي مِنَ ٱلذُّنُوبِ وَٱلْخَطَايَا",
    transliteration: "Allahumma tahhirni minadh-dhunubi wal-khataya",
    meaning: "O Allah, purify me from sins and wrongdoings",
    target: 11,
  }),
  dhikr("istighfar", {
    id: "istighfar-naseer",
    arabic: "أَسْتَغْفِرُ ٱللَّٰهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullaha Rabbi min kulli dhanbin wa atubu ilayh",
    meaning: "I seek Allah my Lord's forgiveness from every sin and turn to Him",
    target: 33,
  }),
  dhikr("salawat", {
    id: "salawat-allahumma-salli-wa-baarik",
    arabic: "ٱللَّٰهُمَّ صَلِّ وَبَارِكْ عَلَىٰ سَيِّدِنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa barik 'ala sayyidina Muhammad",
    meaning: "O Allah, send blessings and barakah upon our master Muhammad ﷺ",
    target: 100,
  }),
  dhikr("salawat", {
    id: "salawat-afdal",
    arabic: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ ٱلنَّبِيِّ ٱلْأُمِّيِّ وَعَلَىٰ آلِهِ وَسَلِّمْ",
    transliteration:
      "Allāhumma ṣalli ʿalā Muḥammadin an-nabiyyi al-ummiyyi wa ʿalā ālihi wa sallim.",
    meaning:
      "O Allah, send prayers and peace upon Muhammad, the unlettered Prophet, and his family.",
    target: 33,
  }),
  dhikr("salawat", {
    id: "salawat-noor",
    arabic: "ٱللَّٰهُمَّ صَلِّ عَلَىٰ نُورِ ٱلْأَنْوَارِ سَيِّدِنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli 'ala nuril-anwari sayyidina Muhammad",
    meaning: "O Allah, bless the light of lights, our master Muhammad ﷺ",
    target: 33,
  }),
  dhikr("morning", {
    id: "morning-subhanallahi-wa-bihamdihi",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
    transliteration: "SubhanAllahi wa bihamdihi",
    meaning: "Glory and praise be to Allah.",
    target: 100,
  }),
  dhikr("morning", {
    id: "morning-la-ilaha-100",
    arabic:
      "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illAllahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamd, wa Huwa 'ala kulli shay'in Qadeer",
    meaning:
      "There is no god but Allah alone, without partner. Dominion and praise belong to Him. He has power over everything.",
    target: 100,
  }),
  dhikr("morning", {
    id: "morning-allahumma-afini",
    arabic:
      "ٱللَّٰهُمَّ عَافِنِي فِي بَدَنِي، ٱللَّٰهُمَّ عَافِنِي فِي سَمْعِي، ٱللَّٰهُمَّ عَافِنِي فِي بَصَرِي",
    transliteration:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari",
    meaning: "O Allah, grant me well-being in my body, hearing, and sight",
    target: 3,
  }),
  dhikr("evening", {
    id: "evening-subhanallahi-wa-bihamdihi",
    arabic: "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ",
    transliteration: "SubhanAllahi wa bihamdihi",
    meaning: "Glory and praise be to Allah.",
    target: 100,
  }),
  dhikr("evening", {
    id: "evening-la-ilaha-100",
    arabic:
      "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ ٱلْمُلْكُ وَلَهُ ٱلْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illAllahu wahdahu la shareeka lah, lahul-mulku wa lahul-hamd, wa Huwa ala kulli shay'in Qadeer.",
    meaning:
      "There is no god but Allah alone, without partner. Dominion and praise belong to Him. He has power over everything.",
    target: 10,
  }),
  dhikr("evening", {
    id: "evening-hasbiyallah-7",
    arabic:
      "حَسْبِيَ ٱللَّٰهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ ٱلْعَرْشِ ٱلْعَظِيمِ",
    transliteration:
      "HasbiyAllahu la ilaha illa Huwa 'alayhi tawakkalt wa Huwa Rabbul-'Arshil-'Azeem",
    meaning:
      "Allah is enough for me. There is no god but Him. I trust in Him and He is Lord of the magnificent Throne.",
    target: 7,
  }),
  dhikr("sleep", {
    id: "sleep-alhamdulillahilladhi",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ ٱلَّذِي أَطْعَمَنَا وَسَقَانَا وَكَفَانَا وَآوَانَا",
    transliteration: "Alhamdulillahilladhi at'amana wa saqana wa kafana wa awana",
    meaning:
      "Praise belongs to Allah who fed us, gave us drink, provided enough for us and sheltered us.",
    target: 1,
  }),
  dhikr("sleep", {
    id: "sleep-allahumma-aslamtu",
    arabic: "ٱللَّٰهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ",
    transliteration: "Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk",
    meaning: "O Allah, I submit myself to You and entrust my affair to You",
    target: 1,
  }),
  dhikr("after-salah", {
    id: "after-salah-la-hawla",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِٱللَّٰهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    meaning: "There is no power nor strength except with Allah",
    target: 10,
  }),
  dhikr("after-salah", {
    id: "after-salah-allahumma-ainni",
    arabic: "ٱللَّٰهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik",
    meaning: "O Allah, help me remember You, thank You, and worship You well",
    target: 1,
  }),
  dhikr("tawbah", {
    id: "tawbah-rabbi-tubt",
    arabic: "رَبِّ تُبْتُ إِلَيْكَ فَتُبْ عَلَيَّ",
    transliteration: "Rabbi tubtu ilayka fa tub 'alayy",
    meaning: "My Lord, I turn to You in repentance, so accept my repentance",
    target: 33,
  }),
  dhikr("tawbah", {
    id: "tawbah-ya-tawwab",
    arabic: "يَا تَوَّابُ تُبْ عَلَيَّ",
    transliteration: "Ya Tawwab, tub 'alayy",
    meaning: "O Acceptor of Repentance, accept my repentance",
    target: 33,
  }),
  dhikr("tawbah", {
    id: "tawbah-allahumma-inni-as-aluka-tawbatan",
    arabic: "ٱللَّٰهُمَّ إِنِّي أَسْأَلُكَ تَوْبَةً نَصُوحًا",
    transliteration: "Allahumma inni as'aluka tawbatan nasuha",
    meaning: "O Allah, I ask You for sincere repentance",
    target: 11,
  }),
  dhikr("stress-relief", {
    id: "stress-allahumma-inni-aoodhu",
    arabic: "ٱللَّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ ٱلْهَمِّ وَٱلْحَزَنِ",
    transliteration: "Allahumma inni a'udhu bika minal-hammi wal-hazan",
    meaning: "O Allah, I seek refuge in You from anxiety and sorrow",
    target: 7,
  }),
  dhikr("stress-relief", {
    id: "stress-la-ilaha-illallah-haleem",
    arabic:
      "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ ٱلْعَظِيمُ ٱلْحَلِيمُ، لَا إِلَٰهَ إِلَّا ٱللَّٰهُ رَبُّ ٱلْعَرْشِ ٱلْعَظِيمِ",
    transliteration:
      "La ilaha illAllahul-'Azeemul-Haleem, la ilaha illAllahu Rabbul-'Arshil-'Azeem",
    meaning:
      "There is no god but Allah, the Magnificent, the Forbearing. There is no god but Allah, Lord of the magnificent Throne.",
    target: 3,
  }),
  dhikr("study-focus", {
    id: "study-allahumma-la-sahla",
    arabic: "ٱللَّٰهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا",
    transliteration: "Allahumma la sahla illa ma ja'altahu sahla",
    meaning: "O Allah, nothing is easy except what You make easy",
    target: 7,
  }),
  dhikr("study-focus", {
    id: "study-allahumma-anfa-ni",
    arabic:
      "ٱللَّٰهُمَّ ٱنْفَعْنِي بِمَا عَلَّمْتَنِي وَعَلِّمْنِي مَا يَنْفَعُنِي وَزِدْنِي عِلْمًا",
    transliteration: "Allahumma anfa'ni bima 'allamtani wa 'allimni ma yanfa'uni wa zidni 'ilma",
    meaning:
      "O Allah, benefit me through what You taught me, teach me what benefits me, and increase me in knowledge.",
    target: 3,
  }),
  dhikr("gratitude", {
    id: "gratitude-alhamdulillah-hamdan",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ",
    transliteration: "Alhamdulillahi hamdan yuwafi ni'amahu wa yukafi'u mazeedah",
    meaning: "Praise that matches His blessings and equals His increase",
    target: 11,
  }),
  dhikr("gratitude", {
    id: "gratitude-ya-shakur",
    arabic: "يَا شَكُورُ",
    transliteration: "Ya Shakur",
    meaning: "O Most Appreciative",
    target: 33,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-rabbi-hasbi",
    arabic: "حَسْبِيَ ٱللَّٰهُ",
    transliteration: "HasbiyAllah",
    meaning: "Allah is sufficient for me",
    target: 33,
  }),
  dhikr("tawakkul", {
    id: "tawakkul-wakil",
    arabic: "نِعْمَ ٱلْمَوْلَىٰ وَنِعْمَ ٱلنَّصِيرُ",
    transliteration: "Ni'mal-Mawla wa ni'man-Naseer",
    meaning: "An excellent Protector, an excellent Helper",
    target: 11,
  }),
  dhikr("morning", {
    id: "morning-muslim-2726a",
    arabic:
      "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ",
    transliteration:
      "Subḥānallāhi wa biḥamdihi ʿadada khalqihi wa riḍā nafsihi wa zinata ʿarshihi wa midāda kalimātih.",
    meaning:
      "Glory and praise be to Allah, as many times as His creation, as much as pleases Him, as heavy as His Throne and as vast as the ink of His words.",
    target: 3,
    muslim: "2726a",
  }),
  dhikr("istighfar", {
    id: "istighfar-muslim-2696",
    arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي",
    transliteration: "Allāhumma ighfir lī warḥamnī wahdinī warzuqnī.",
    meaning: "O Allah, forgive me, have mercy on me, guide me and provide for me.",
    target: 1,
    muslim: "2696",
  }),
  dhikr("tawakkul", {
    id: "tawakkul-muslim-2721a",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    transliteration: "Allāhumma innī asʾaluka al-hudā wat-tuqā wal-ʿafāfa wal-ghinā.",
    meaning: "O Allah, I ask You for guidance, piety, chastity and freedom from need.",
    target: 1,
    muslim: "2721a",
  }),
  dhikr("study-focus", {
    id: "study-muslim-2725a",
    arabic: "اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي",
    transliteration: "Allāhumma ihdinī wa saddidnī.",
    meaning: "O Allah, guide me and keep me on the right course.",
    target: 1,
    muslim: "2725a",
  }),
  dhikr("tawakkul", {
    id: "tawakkul-muslim-2720",
    arabic:
      "اللَّهُمَّ أَصْلِحْ لِي دِينِيَ الَّذِي هُوَ عِصْمَةُ أَمْرِي وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي وَأَصْلِحْ لِي آخِرَتِي الَّتِي فِيهَا مَعَادِي وَاجْعَلِ الْحَيَاةَ زِيَادَةً لِي فِي كُلِّ خَيْرٍ وَاجْعَلِ الْمَوْتَ رَاحَةً لِي مِنْ كُلِّ شَرٍّ",
    transliteration:
      "Allāhumma aṣliḥ lī dīniya alladhī huwa ʿiṣmatu amrī, wa aṣliḥ lī dunyāya allatī fīhā maʿāshī, wa aṣliḥ lī ākhiratī allatī fīhā maʿādī, wajʿali al-ḥayāta ziyādatan lī fī kulli khayrin, wajʿali al-mawta rāḥatan lī min kulli sharr.",
    meaning:
      "O Allah, set right my religion, which safeguards my affairs. Set right my worldly life, in which I earn my living, and my Hereafter, to which I return. Make life an increase in every good for me and death a relief from every evil.",
    target: 1,
    muslim: "2720",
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
    : new Set(
        CATEGORY_DEFINITIONS.filter((category) => category.id !== "dhul-hijjah").map(
          (category) => category.id,
        ),
      );
  const filtered = DHIKR_DATABASE.filter((item) => item.category && enabled.has(item.category));
  return filtered.length > 0
    ? filtered
    : DHIKR_DATABASE.filter((item) => item.category !== "dhul-hijjah");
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

export const ALL_DHIKRS = Object.fromEntries(
  DHIKR_DATABASE.map((item) => [item.id, item]),
) as Record<string, Dhikr>;

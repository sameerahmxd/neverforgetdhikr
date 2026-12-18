export interface Dua {
  id: string;
  category: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  source: string;
}

export const DUA_CATEGORIES = [
  { id: "morning", name: "Morning", emoji: "☀️" },
  { id: "evening", name: "Evening", emoji: "🌙" },
  { id: "protection", name: "Protection", emoji: "🛡️" },
  { id: "forgiveness", name: "Forgiveness", emoji: "🤲" },
  { id: "gratitude", name: "Gratitude", emoji: "💛" },
  { id: "anxiety", name: "Anxiety & Worry", emoji: "🕊️" },
  { id: "travel", name: "Travel", emoji: "✈️" },
  { id: "food", name: "Food & Eating", emoji: "🍽️" },
];

export const DUAS: Dua[] = [
  {
    id: "dua-morning-wake",
    category: "morning",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ ٱلَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ ٱلنُّشُورُ",
    transliteration: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur",
    meaning:
      "All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.",
    source: "Sahih al-Bukhari 6314",
  },
  {
    id: "dua-morning-dua",
    category: "morning",
    arabic:
      "ٱللَّٰهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ ٱلنُّشُورُ",
    transliteration:
      "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilaykan-nushur",
    meaning:
      "O Allah, by You we enter the morning, by You we enter the evening, by You we live and by You we die, and to You is the resurrection.",
    source: "Sunan Abu Dawud 5068",
  },
  {
    id: "dua-evening-wake",
    category: "evening",
    arabic:
      "ٱللَّٰهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ ٱلْمَصِيرُ",
    transliteration:
      "Allahumma bika amsayna wa bika asbahna wa bika nahya wa bika namutu wa ilaykal-masir",
    meaning:
      "O Allah, by Your leave we have reached the evening and by Your leave we have reached the morning, by You we live and by You we die, and to You is our return.",
    source: "Hisnul Muslim 78",
  },
  {
    id: "dua-protection-evil",
    category: "protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ ٱللَّٰهِ ٱلتَّامَّاتِ مِن شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    meaning: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    source: "Sahih Muslim 2708a",
  },
  {
    id: "dua-protection-anxiety",
    category: "anxiety",
    arabic:
      "ٱللَّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ ٱلْهَمِّ وَٱلْحَزَنِ وَٱلْعَجْزِ وَٱلْكَسَلِ وَٱلْبُخْلِ وَٱلْجُبْنِ وَضَلَعِ ٱلدَّيْنِ وَغَلَبَةِ ٱلرِّجَالِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-ajzi wal-kasal, wal-bukhli wal-jubn, wa dala'id-dayni wa ghalabatir-rijal",
    meaning:
      "O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from miserliness and cowardice, from the burden of debt and from being overpowered by men.",
    source: "Sahih al-Bukhari 2893",
  },
  {
    id: "dua-forgiveness-master",
    category: "forgiveness",
    arabic: "رَبِّ ٱغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ ٱلتَّوَّابُ ٱلرَّحِيمُ",
    transliteration: "Rabbigh-fir li wa tub 'alayya innaka Antat-Tawwabur-Rahim",
    meaning:
      "My Lord, forgive me and accept my repentance. Indeed You are the Accepting of repentance, the Merciful.",
    source: "Sunan Abu Dawud 1516",
  },
  {
    id: "dua-gratitude",
    category: "gratitude",
    arabic: "ٱللَّٰهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
    transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik",
    meaning:
      "O Allah, help me to remember You, to be grateful to You, and to worship You in an excellent manner.",
    source: "Sunan Abu Dawud 1522",
  },
  {
    id: "dua-travel",
    category: "travel",
    arabic:
      "ٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ ٱللَّٰهُ أَكْبَرُ سُبْحَانَ ٱلَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ",
    transliteration:
      "Allahu Akbar, Allahu Akbar, Allahu Akbar. Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun",
    meaning:
      "Allah is the Greatest (x3). Glory be to the One Who has subjected this to us, and we were not capable of doing so, and indeed, to our Lord we shall return.",
    source: "Sahih Muslim 1342 · Quran 43:13 · Quran 43:14",
  },
  {
    id: "dua-food-before",
    category: "food",
    arabic: "بِسْمِ ٱللَّٰهِ",
    transliteration: "Bismillah",
    meaning: "In the name of Allah.",
    source: "Sahih al-Bukhari 5376",
  },
  {
    id: "dua-food-after",
    category: "food",
    arabic: "ٱلْحَمْدُ لِلَّٰهِ ٱلَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    transliteration: "Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana muslimin",
    meaning: "All praise is for Allah who fed us and gave us drink and made us Muslims.",
    source: "Sunan Abu Dawud 3850",
  },
  {
    id: "dua-protection-sleep",
    category: "protection",
    arabic: "ٱللَّٰهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا",
    transliteration: "Allahumma bismika amutu wa ahya",
    meaning: "O Allah, in Your name I die and I live.",
    source: "Sahih al-Bukhari 6314",
  },
  {
    id: "dua-anxiety-relief",
    category: "anxiety",
    arabic: "حَسْبُنَا ٱللَّٰهُ وَنِعْمَ ٱلْوَكِيلُ",
    transliteration: "Hasbunallahu wa ni'mal-wakil",
    meaning: "Allah is sufficient for us, and He is the best Disposer of affairs.",
    source: "Quran 3:173 · Sahih al-Bukhari 4563",
  },
];

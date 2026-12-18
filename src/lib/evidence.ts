export type Evidence = {
  status: string;
  links: { source: string; number: string; url: string; grade?: string }[];
  occasion?: string;
  count?: string;
  note?: string;
};
export const evidence: Record<string, Evidence> = {
  "tasbeeh-subhanallah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "tasbeeh-alhamdulillah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "tasbeeh-allahu-akbar": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "tasbeeh-la-ilaha-illallah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "tasbeeh-subhanallahi-wa-bihamdihi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6405",
        url: "https://sunnah.com/bukhari:6405",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Daily",
    count: "100",
    note: "The report describes forgiveness even for sins as plentiful as sea foam.",
  },
  "tasbeeh-subhanallahil-azeem": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6406",
        url: "https://sunnah.com/bukhari:6406",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "One of two expressions described together as weighty on the scales.",
  },
  "tasbeeh-la-hawla": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "4205",
        url: "https://sunnah.com/bukhari:4205",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Described as a treasure of Paradise.",
  },
  "tasbeeh-subhanallahi-walhamdulillah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "tasbeeh-la-ilaha-wahdahu": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6403",
        url: "https://sunnah.com/bukhari:6403",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Excerpt only. The daily count in this report concerns the entire formula.",
  },
  "tasbeeh-subbuhun-quddusun": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "487a",
        url: "https://sunnah.com/muslim:487a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Bowing and prostration",
  },
  "istighfar-astaghfirullah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "591",
        url: "https://sunnah.com/muslim:591",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After Salah",
    count: "3",
    note: "The narrator explains the words used to seek forgiveness.",
  },
  "istighfar-wa-atubu-ilayh": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6307",
        url: "https://sunnah.com/bukhari:6307",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Daily",
    count: "More than 70 reported",
    note: "Describes the Prophet’s practice.",
  },
  "istighfar-rabbi-ighfir-li": {
    status: "Quran",
    links: [{ source: "Quran", number: "7:151", url: "https://quran.com/7/151" }],
  },
  "istighfar-allahumma-ighfir-li": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2696",
        url: "https://sunnah.com/muslim:2696",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "Opening words of a longer prayer.",
  },
  "istighfar-rabbana-zalamna": {
    status: "Quran",
    links: [{ source: "Quran", number: "7:23", url: "https://quran.com/7/23" }],
  },
  "istighfar-la-ilaha-illa-anta": {
    status: "Quran",
    links: [{ source: "Quran", number: "21:87", url: "https://quran.com/21/87" }],
  },
  "istighfar-rabbi-inni-zalamtu": {
    status: "Quran",
    links: [{ source: "Quran", number: "28:16", url: "https://quran.com/28/16" }],
  },
  "istighfar-sayyidul-istighfar": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6306",
        url: "https://sunnah.com/bukhari:6306",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Day or night",
    note: "The report promises Paradise for one who recites with firm faith and dies before that evening or the following morning respectively.",
  },
  "salawat-sallallahu-alayhi": { status: "General Dhikr", links: [] },
  "salawat-allahumma-salli-ala-muhammad": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "3370",
        url: "https://sunnah.com/bukhari:3370",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Excerpt from a longer prayer for blessings.",
  },
  "salawat-wa-sallim": { status: "General Dhikr", links: [] },
  "salawat-ala-muhammad-wa-alihi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "3370",
        url: "https://sunnah.com/bukhari:3370",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Excerpt from a longer prayer for blessings.",
  },
  "salawat-ibrahimiyyah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "3370",
        url: "https://sunnah.com/bukhari:3370",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
  },
  "salawat-baarik": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "3370",
        url: "https://sunnah.com/bukhari:3370",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Excerpt from a longer prayer for blessings.",
  },
  "salawat-jazallahu-anna": { status: "General Dhikr", links: [] },
  "morning-asbahna": {
    status: "Awaiting review",
    links: [
      {
        source: "Hisnul Muslim",
        number: "77",
        url: "https://sunnah.com/hisn:77",
        grade: "Grading pending",
      },
    ],
    note: "Collection wording located. Primary evidence pending review.",
  },
  "morning-allahumma-bika-asbahna": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5068",
        url: "https://sunnah.com/abudawud:5068",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "Morning",
    note: "See the report for the full wording.",
  },
  "morning-ayat-kursi": {
    status: "Quran",
    links: [{ source: "Quran", number: "2:255", url: "https://quran.com/2/255" }],
    note: "Ayat al-Kursi. The verse itself specifies no timing.",
  },
  "morning-ikhlas": {
    status: "Quran",
    links: [
      { source: "Quran", number: "112:1-4", url: "https://quran.com/112/1-4" },
      {
        source: "Sunan Abu Dawud",
        number: "5082",
        url: "https://sunnah.com/abudawud:5082",
        grade: "Hasan (Al-Albani)",
      },
    ],
    occasion: "Morning and evening",
    count: "3 each",
    note: "Recite Al-Ikhlas, Al-Falaq and An-Nas together.",
  },
  "morning-falaq": {
    status: "Quran",
    links: [
      { source: "Quran", number: "113:1-5", url: "https://quran.com/113/1-5" },
      {
        source: "Sunan Abu Dawud",
        number: "5082",
        url: "https://sunnah.com/abudawud:5082",
        grade: "Hasan (Al-Albani)",
      },
    ],
    occasion: "Morning and evening",
    count: "3 each",
    note: "Recite Al-Ikhlas, Al-Falaq and An-Nas together.",
  },
  "morning-nas": {
    status: "Quran",
    links: [
      { source: "Quran", number: "114:1-6", url: "https://quran.com/114/1-6" },
      {
        source: "Sunan Abu Dawud",
        number: "5082",
        url: "https://sunnah.com/abudawud:5082",
        grade: "Hasan (Al-Albani)",
      },
    ],
    occasion: "Morning and evening",
    count: "3 each",
    note: "Recite Al-Ikhlas, Al-Falaq and An-Nas together.",
  },
  "morning-bismillah-protection": {
    status: "Hasan",
    links: [
      {
        source: "Jami at-Tirmidhi",
        number: "3388",
        url: "https://sunnah.com/tirmidhi:3388",
        grade: "Hasan (Darussalam)",
      },
    ],
    occasion: "Morning and evening",
    count: "3",
  },
  "morning-raditu-billah": {
    status: "Awaiting review",
    links: [
      {
        source: "Hisnul Muslim",
        number: "87",
        url: "https://sunnah.com/hisn:87",
        grade: "Grading pending",
      },
    ],
    note: "Collection wording located. Primary evidence pending review.",
  },
  "morning-hasbi-allah": {
    status: "Quran",
    links: [{ source: "Quran", number: "9:129", url: "https://quran.com/9/129" }],
  },
  "evening-amsayna": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2723a",
        url: "https://sunnah.com/muslim:2723a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Evening",
    note: "Opening excerpt.",
  },
  "evening-allahumma-bika-amsayna": {
    status: "Sahih",
    links: [
      {
        source: "Jami at-Tirmidhi",
        number: "3391",
        url: "https://sunnah.com/tirmidhi:3391",
        grade: "Sahih (Darussalam)",
      },
    ],
    occasion: "Evening",
    note: "Opening excerpt.",
  },
  "evening-ayat-kursi": {
    status: "Quran",
    links: [{ source: "Quran", number: "2:255", url: "https://quran.com/2/255" }],
    note: "Ayat al-Kursi. The verse itself specifies no timing.",
  },
  "evening-ikhlas": {
    status: "Quran",
    links: [
      { source: "Quran", number: "112:1-4", url: "https://quran.com/112/1-4" },
      {
        source: "Sunan Abu Dawud",
        number: "5082",
        url: "https://sunnah.com/abudawud:5082",
        grade: "Hasan (Al-Albani)",
      },
    ],
    occasion: "Morning and evening",
    count: "3 each",
    note: "Recite Al-Ikhlas, Al-Falaq and An-Nas together.",
  },
  "evening-falaq": {
    status: "Quran",
    links: [
      { source: "Quran", number: "113:1-5", url: "https://quran.com/113/1-5" },
      {
        source: "Sunan Abu Dawud",
        number: "5082",
        url: "https://sunnah.com/abudawud:5082",
        grade: "Hasan (Al-Albani)",
      },
    ],
    occasion: "Morning and evening",
    count: "3 each",
    note: "Recite Al-Ikhlas, Al-Falaq and An-Nas together.",
  },
  "evening-nas": {
    status: "Quran",
    links: [
      { source: "Quran", number: "114:1-6", url: "https://quran.com/114/1-6" },
      {
        source: "Sunan Abu Dawud",
        number: "5082",
        url: "https://sunnah.com/abudawud:5082",
        grade: "Hasan (Al-Albani)",
      },
    ],
    occasion: "Morning and evening",
    count: "3 each",
    note: "Recite Al-Ikhlas, Al-Falaq and An-Nas together.",
  },
  "evening-audhu-bi-kalimat": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2708a",
        url: "https://sunnah.com/muslim:2708a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Stopping at a place",
    note: "The narration describes protection until departure.",
  },
  "evening-allahumma-inni-amsaytu": { status: "Awaiting review", links: [] },
  "sleep-bismika-amutu": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6324",
        url: "https://sunnah.com/bukhari:6324",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
  },
  "sleep-bismika-rabbi": { status: "Awaiting review", links: [] },
  "sleep-allahumma-qini": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5045",
        url: "https://sunnah.com/abudawud:5045",
        grade: "Sahih except the phrase three times (Al-Albani)",
      },
    ],
    occasion: "Before sleep",
    note: "The grading explicitly excludes the threefold repetition.",
  },
  "sleep-subhanallah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "5362",
        url: "https://sunnah.com/bukhari:5362",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
    count: "33",
    note: "Part of the 33 praises of glory, 33 praises of thanks and 34 declarations of greatness.",
  },
  "sleep-alhamdulillah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "5362",
        url: "https://sunnah.com/bukhari:5362",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
    count: "33",
    note: "Part of the 33 praises of glory, 33 praises of thanks and 34 declarations of greatness.",
  },
  "sleep-allahu-akbar": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "5362",
        url: "https://sunnah.com/bukhari:5362",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
    count: "34",
    note: "Part of the 33 praises of glory, 33 praises of thanks and 34 declarations of greatness.",
  },
  "sleep-ayat-kursi": {
    status: "Quran",
    links: [
      { source: "Quran", number: "2:255", url: "https://quran.com/2/255" },
      {
        source: "Sahih al-Bukhari",
        number: "2311",
        url: "https://sunnah.com/bukhari:2311",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
    note: "Ayat al-Kursi. The report mentions protection from Satan until morning.",
  },
  "sleep-three-quls": {
    status: "Quran",
    links: [
      { source: "Quran", number: "112:1-4", url: "https://quran.com/112/1-4" },
      { source: "Quran", number: "113:1-5", url: "https://quran.com/113/1-5" },
      { source: "Quran", number: "114:1-6", url: "https://quran.com/114/1-6" },
      {
        source: "Sahih al-Bukhari",
        number: "5017",
        url: "https://sunnah.com/bukhari:5017",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
    count: "3 rounds",
    note: "The report describes joining the hands, blowing, reciting the three chapters and wiping the body.",
  },
  "after-salah-astaghfirullah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "591",
        url: "https://sunnah.com/muslim:591",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After Salah",
    count: "3",
    note: "Wording explained by al-Awzaʿi.",
  },
  "after-salah-antas-salam": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "591",
        url: "https://sunnah.com/muslim:591",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After Salah",
  },
  "after-salah-subhanallah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "597a",
        url: "https://sunnah.com/muslim:597a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After Salah",
    count: "33",
    note: "Forgiveness is mentioned for the complete sequence of 33 glorifications, 33 praises, 33 declarations of greatness and the closing declaration of oneness.",
  },
  "after-salah-alhamdulillah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "597a",
        url: "https://sunnah.com/muslim:597a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After Salah",
    count: "33",
    note: "Forgiveness is mentioned for the complete sequence of 33 glorifications, 33 praises, 33 declarations of greatness and the closing declaration of oneness.",
  },
  "after-salah-allahu-akbar": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "597a",
        url: "https://sunnah.com/muslim:597a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After Salah",
    count: "33",
    note: "Forgiveness is mentioned for the complete sequence of 33 glorifications, 33 praises, 33 declarations of greatness and the closing declaration of oneness.",
  },
  "after-salah-la-ilaha-wahdahu": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "597a",
        url: "https://sunnah.com/muslim:597a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "Excerpt. The closing declaration in this report continues beyond these words.",
  },
  "after-salah-ayat-kursi": {
    status: "Quran",
    links: [{ source: "Quran", number: "2:255", url: "https://quran.com/2/255" }],
    note: "Ayat al-Kursi. The verse itself specifies no timing.",
  },
  "tawbah-astaghfirullah-al-azeem": { status: "Awaiting review", links: [] },
  "tawbah-rabbighfir-warham": {
    status: "Quran",
    links: [{ source: "Quran", number: "23:118", url: "https://quran.com/23/118" }],
  },
  "tawbah-rabbana-zalamna": {
    status: "Quran",
    links: [{ source: "Quran", number: "7:23", url: "https://quran.com/7/23" }],
  },
  "tawbah-la-ilaha-illa-anta": {
    status: "Quran",
    links: [{ source: "Quran", number: "21:87", url: "https://quran.com/21/87" }],
  },
  "tawbah-allahumma-innaka-afuww": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Ibn Majah",
        number: "3850",
        url: "https://sunnah.com/ibnmajah:3850",
        grade: "Sahih (Darussalam)",
      },
    ],
    occasion: "Laylatul Qadr",
  },
  "tawbah-rabbi-inni-zalamtu": {
    status: "Quran",
    links: [{ source: "Quran", number: "28:16", url: "https://quran.com/28/16" }],
  },
  "stress-hasbunallah": {
    status: "Quran",
    links: [
      { source: "Quran", number: "3:173", url: "https://quran.com/3/173" },
      {
        source: "Sahih al-Bukhari",
        number: "4563",
        url: "https://sunnah.com/bukhari:4563",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
  },
  "stress-la-hawla": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "4205",
        url: "https://sunnah.com/bukhari:4205",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Described as a treasure of Paradise.",
  },
  "stress-ya-hayyu": {
    status: "Hasan",
    links: [
      {
        source: "Jami at-Tirmidhi",
        number: "3524",
        url: "https://sunnah.com/tirmidhi:3524",
        grade: "Hasan (Darussalam)",
      },
    ],
    occasion: "Distress",
  },
  "stress-allahumma-rahmataka": {
    status: "Hasan",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5090",
        url: "https://sunnah.com/abudawud:5090",
        grade: "Hasan in chain (Al-Albani)",
      },
    ],
    occasion: "Distress",
    note: "Excerpt. Al-Albani grades the chain Hasan.",
  },
  "stress-la-ilaha-anta": {
    status: "Quran",
    links: [{ source: "Quran", number: "21:87", url: "https://quran.com/21/87" }],
  },
  "stress-hasbi-allahu": {
    status: "Quran",
    links: [{ source: "Quran", number: "9:129", url: "https://quran.com/9/129" }],
  },
  "stress-inna-lillah": {
    status: "Quran",
    links: [
      { source: "Quran", number: "2:156", url: "https://quran.com/2/156" },
      {
        source: "Sahih Muslim",
        number: "918a",
        url: "https://sunnah.com/muslim:918a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Calamity",
  },
  "study-rabbi-zidni-ilma": {
    status: "Quran",
    links: [{ source: "Quran", number: "20:114", url: "https://quran.com/20/114" }],
  },
  "study-rabbi-shrah-li-sadri": {
    status: "Quran",
    links: [{ source: "Quran", number: "20:25-26", url: "https://quran.com/20/25-26" }],
  },
  "study-allahumma-ilman-nafia": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Ibn Majah",
        number: "925",
        url: "https://sunnah.com/ibnmajah:925",
        grade: "Sahih (Darussalam)",
      },
    ],
    occasion: "After Fajr",
  },
  "study-rabbi-yassir": { status: "General Dhikr", links: [] },
  "study-rabbi-adkhilni": {
    status: "Quran",
    links: [{ source: "Quran", number: "17:80", url: "https://quran.com/17/80" }],
  },
  "study-allahumma-faqihni": { status: "General Dhikr", links: [] },
  "gratitude-alhamdulillah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "gratitude-alhamdulillah-kathiran": { status: "Awaiting review", links: [] },
  "gratitude-rabbi-awzini": {
    status: "Quran",
    links: [{ source: "Quran", number: "27:19", url: "https://quran.com/27/19" }],
  },
  "gratitude-rabbana-atina": {
    status: "Quran",
    links: [{ source: "Quran", number: "2:201", url: "https://quran.com/2/201" }],
    note: "Excerpt. The verse continues with a plea for protection from the Fire.",
  },
  "gratitude-allahumma-ma-asbaha": { status: "Awaiting review", links: [] },
  "gratitude-subhanallahi-wa-bihamdihi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6405",
        url: "https://sunnah.com/bukhari:6405",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Daily",
    count: "100",
    note: "The report describes forgiveness even for sins as plentiful as sea foam.",
  },
  "tawakkul-tawakkaltu-alallah": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5095",
        url: "https://sunnah.com/abudawud:5095",
        grade: "Sahih (Al-Albani)",
      },
    ],
    note: "Excerpt of the prayer when leaving home.",
  },
  "tawakkul-hasbunallah": {
    status: "Quran",
    links: [
      { source: "Quran", number: "3:173", url: "https://quran.com/3/173" },
      {
        source: "Sahih al-Bukhari",
        number: "4563",
        url: "https://sunnah.com/bukhari:4563",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
  },
  "tawakkul-bismillah-tawakkaltu": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5095",
        url: "https://sunnah.com/abudawud:5095",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "Leaving home",
    note: "The report mentions guidance, sufficiency and protection.",
  },
  "tawakkul-hasbi-allahu": {
    status: "Quran",
    links: [{ source: "Quran", number: "9:129", url: "https://quran.com/9/129" }],
  },
  "tawakkul-afawwidu-amri": {
    status: "Quran",
    links: [{ source: "Quran", number: "40:44", url: "https://quran.com/40/44" }],
  },
  "tawakkul-in-yansurkum": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:160", url: "https://quran.com/3/160" }],
  },
  "dhul-hijjah-takbir": { status: "Awaiting review", links: [] },
  "dhul-hijjah-tahleel": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "dhul-hijjah-tahmeed": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "dhul-hijjah-tasbeeh": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "dhul-hijjah-allahu-akbar": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2137a",
        url: "https://sunnah.com/muslim:2137a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "One of, or the full set of, four expressions beloved to Allah. Their order is flexible.",
  },
  "dhul-hijjah-talbiya": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "1184a",
        url: "https://sunnah.com/muslim:1184a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Talbiyah",
    note: "Opening excerpt.",
  },
  "tasbeeh-subhanallah-adada": { status: "Awaiting review", links: [] },
  "tasbeeh-bismillah": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "5376",
        url: "https://sunnah.com/bukhari:5376",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before eating",
    note: "The instruction is to mention Allah’s name.",
  },
  "tasbeeh-subhana-rabbi-azeem": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "772",
        url: "https://sunnah.com/muslim:772",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Bowing",
  },
  "tasbeeh-subhana-rabbi-ala": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "772",
        url: "https://sunnah.com/muslim:772",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Prostration",
  },
  "tasbeeh-allahumma-ainni": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "1522",
        url: "https://sunnah.com/abudawud:1522",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "At the end of Salah",
  },
  "istighfar-allahumma-anta-rabbi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6306",
        url: "https://sunnah.com/bukhari:6306",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Opening excerpt only.",
  },
  "istighfar-ghaffar": { status: "General Dhikr", links: [] },
  "istighfar-allahumma-tahhirni": { status: "Awaiting review", links: [] },
  "istighfar-naseer": { status: "General Dhikr", links: [] },
  "salawat-allahumma-salli-wa-baarik": { status: "General Dhikr", links: [] },
  "salawat-afdal": { status: "Awaiting review", links: [] },
  "salawat-noor": { status: "Awaiting review", links: [] },
  "morning-subhanallahi-wa-bihamdihi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2692",
        url: "https://sunnah.com/muslim:2692",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Morning and evening",
    count: "100",
  },
  "morning-la-ilaha-100": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6403",
        url: "https://sunnah.com/bukhari:6403",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Daily",
    count: "100",
    note: "For the full daily practice the report mentions a hundred good deeds and protection from Satan until night.",
  },
  "morning-allahumma-afini": {
    status: "Hasan",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5090",
        url: "https://sunnah.com/abudawud:5090",
        grade: "Hasan in chain (Al-Albani)",
      },
    ],
    note: "Opening excerpt. The repetition mentioned concerns a longer prayer. Al-Albani grades the chain Hasan.",
  },
  "evening-subhanallahi-wa-bihamdihi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2692",
        url: "https://sunnah.com/muslim:2692",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Morning and evening",
    count: "100",
  },
  "evening-la-ilaha-100": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6403",
        url: "https://sunnah.com/bukhari:6403",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Daily",
    count: "100",
    note: "For the full daily practice the report mentions a hundred good deeds and protection from Satan until night.",
  },
  "evening-hasbiyallah-7": {
    status: "Quran",
    links: [{ source: "Quran", number: "9:129", url: "https://quran.com/9/129" }],
  },
  "sleep-alhamdulillahilladhi": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2715",
        url: "https://sunnah.com/muslim:2715",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Before sleep",
    note: "Opening excerpt.",
  },
  "sleep-allahumma-aslamtu": { status: "Awaiting review", links: [] },
  "after-salah-la-hawla": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "4205",
        url: "https://sunnah.com/bukhari:4205",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Described as a treasure of Paradise.",
  },
  "after-salah-allahumma-ainni": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "1522",
        url: "https://sunnah.com/abudawud:1522",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "At the end of Salah",
  },
  "tawbah-rabbi-tubt": { status: "General Dhikr", links: [] },
  "tawbah-ya-tawwab": { status: "General Dhikr", links: [] },
  "tawbah-allahumma-inni-as-aluka-tawbatan": { status: "General Dhikr", links: [] },
  "stress-allahumma-inni-aoodhu": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6369",
        url: "https://sunnah.com/bukhari:6369",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    note: "Opening excerpt.",
  },
  "stress-la-ilaha-illallah-haleem": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6346",
        url: "https://sunnah.com/bukhari:6346",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Distress",
    note: "Opening excerpt.",
  },
  "study-allahumma-la-sahla": { status: "Awaiting review", links: [] },
  "study-allahumma-anfa-ni": {
    status: "Awaiting review",
    links: [
      {
        source: "Sunan Ibn Majah",
        number: "3833",
        url: "https://sunnah.com/ibnmajah:3833",
        grade: "Da'if (Darussalam)",
      },
    ],
    note: "Weak report. No recommendation inferred.",
  },
  "gratitude-alhamdulillah-hamdan": { status: "Awaiting review", links: [] },
  "gratitude-ya-shakur": { status: "General Dhikr", links: [] },
  "tawakkul-rabbi-hasbi": {
    status: "Quran",
    links: [{ source: "Quran", number: "9:129", url: "https://quran.com/9/129" }],
  },
  "tawakkul-wakil": {
    status: "Quran",
    links: [{ source: "Quran", number: "22:78", url: "https://quran.com/22/78" }],
  },
  "morning-muslim-2726a": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2726a",
        url: "https://sunnah.com/muslim:2726a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Morning",
    count: "3",
  },
  "istighfar-muslim-2696": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2696",
        url: "https://sunnah.com/muslim:2696",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "tawakkul-muslim-2721a": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2721a",
        url: "https://sunnah.com/muslim:2721a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "study-muslim-2725a": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2725a",
        url: "https://sunnah.com/muslim:2725a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "tawakkul-muslim-2720": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2720",
        url: "https://sunnah.com/muslim:2720",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "dua-morning-wake": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6314",
        url: "https://sunnah.com/bukhari:6314",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Waking up",
  },
  "dua-morning-dua": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "5068",
        url: "https://sunnah.com/abudawud:5068",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "Morning",
    note: "See the report for the full wording.",
  },
  "dua-evening-wake": {
    status: "Awaiting review",
    links: [
      {
        source: "Hisnul Muslim",
        number: "78",
        url: "https://sunnah.com/hisn:78",
        grade: "Grading pending",
      },
    ],
    note: "Collection wording located. Primary evidence pending review.",
  },
  "dua-protection-evil": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2708a",
        url: "https://sunnah.com/muslim:2708a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Stopping at a place",
    note: "The narration describes protection until departure.",
  },
  "dua-protection-anxiety": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "2893",
        url: "https://sunnah.com/bukhari:2893",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
  },
  "dua-forgiveness-master": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "1516",
        url: "https://sunnah.com/abudawud:1516",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "In a gathering",
    count: "100 observed",
  },
  "dua-gratitude": {
    status: "Sahih",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "1522",
        url: "https://sunnah.com/abudawud:1522",
        grade: "Sahih (Al-Albani)",
      },
    ],
    occasion: "At the end of Salah",
  },
  "dua-travel": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "1342",
        url: "https://sunnah.com/muslim:1342",
        grade: "Sahih (Imam Muslim)",
      },
      { source: "Quran", number: "43:13", url: "https://quran.com/43/13" },
      { source: "Quran", number: "43:14", url: "https://quran.com/43/14" },
    ],
    occasion: "Travel",
    count: "3 opening takbirs",
    note: "Opening excerpt. The report describes the three takbirs before the Quranic words.",
  },
  "dua-food-before": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "5376",
        url: "https://sunnah.com/bukhari:5376",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before eating",
    note: "The instruction is to mention Allah’s name.",
  },
  "dua-food-after": {
    status: "Awaiting review",
    links: [
      {
        source: "Sunan Abu Dawud",
        number: "3850",
        url: "https://sunnah.com/abudawud:3850",
        grade: "Da'if (Al-Albani)",
      },
    ],
    note: "Weak report. No recommendation inferred.",
  },
  "dua-protection-sleep": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6314",
        url: "https://sunnah.com/bukhari:6314",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Before sleep",
  },
  "dua-anxiety-relief": {
    status: "Quran",
    links: [
      { source: "Quran", number: "3:173", url: "https://quran.com/3/173" },
      {
        source: "Sahih al-Bukhari",
        number: "4563",
        url: "https://sunnah.com/bukhari:4563",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
  },
  "reading-q1-6-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "1:6", url: "https://quran.com/1/6" }],
  },
  "reading-q2-127-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "2:127", url: "https://quran.com/2/127" }],
  },
  "reading-q2-250-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "2:250", url: "https://quran.com/2/250" }],
  },
  "reading-q3-8-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:8", url: "https://quran.com/3/8" }],
  },
  "reading-q3-16-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:16", url: "https://quran.com/3/16" }],
  },
  "reading-q3-38-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:38", url: "https://quran.com/3/38" }],
  },
  "reading-q3-53-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:53", url: "https://quran.com/3/53" }],
  },
  "reading-q3-147-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:147", url: "https://quran.com/3/147" }],
  },
  "reading-q3-191-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:191", url: "https://quran.com/3/191" }],
  },
  "reading-q3-194-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "3:194", url: "https://quran.com/3/194" }],
  },
  "reading-q7-47-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "7:47", url: "https://quran.com/7/47" }],
  },
  "reading-q7-126-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "7:126", url: "https://quran.com/7/126" }],
  },
  "reading-q7-151-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "7:151", url: "https://quran.com/7/151" }],
  },
  "reading-q10-85-86-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "10:85-86", url: "https://quran.com/10/85-86" }],
  },
  "reading-q12-101-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "12:101", url: "https://quran.com/12/101" }],
  },
  "reading-q14-35-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "14:35", url: "https://quran.com/14/35" }],
  },
  "reading-q14-40-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "14:40", url: "https://quran.com/14/40" }],
  },
  "reading-q14-41-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "14:41", url: "https://quran.com/14/41" }],
  },
  "reading-q17-24-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "17:24", url: "https://quran.com/17/24" }],
  },
  "reading-q18-10-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "18:10", url: "https://quran.com/18/10" }],
  },
  "reading-q21-83-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "21:83", url: "https://quran.com/21/83" }],
  },
  "reading-q21-89-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "21:89", url: "https://quran.com/21/89" }],
  },
  "reading-q23-29-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "23:29", url: "https://quran.com/23/29" }],
  },
  "reading-q23-97-98-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "23:97-98", url: "https://quran.com/23/97-98" }],
  },
  "reading-q23-109-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "23:109", url: "https://quran.com/23/109" }],
  },
  "reading-q25-65-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "25:65", url: "https://quran.com/25/65" }],
  },
  "reading-q25-74-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "25:74", url: "https://quran.com/25/74" }],
  },
  "reading-q26-83-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "26:83", url: "https://quran.com/26/83" }],
  },
  "reading-q26-85-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "26:85", url: "https://quran.com/26/85" }],
  },
  "reading-q28-21-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "28:21", url: "https://quran.com/28/21" }],
  },
  "reading-q28-24-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "28:24", url: "https://quran.com/28/24" }],
  },
  "reading-q29-30-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "29:30", url: "https://quran.com/29/30" }],
  },
  "reading-q37-100-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "37:100", url: "https://quran.com/37/100" }],
  },
  "reading-q44-12-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "44:12", url: "https://quran.com/44/12" }],
  },
  "reading-q54-10-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "54:10", url: "https://quran.com/54/10" }],
  },
  "reading-q59-10-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "59:10", url: "https://quran.com/59/10" }],
  },
  "reading-q60-4-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "60:4", url: "https://quran.com/60/4" }],
  },
  "reading-q66-8-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "66:8", url: "https://quran.com/66/8" }],
  },
  "reading-q66-11-0": {
    status: "Quran",
    links: [{ source: "Quran", number: "66:11", url: "https://quran.com/66/11" }],
  },
  "reading-muslim-713a-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "713a",
        url: "https://sunnah.com/muslim:713a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Entering the masjid",
  },
  "reading-muslim-713a-1": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "713a",
        url: "https://sunnah.com/muslim:713a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Leaving the masjid",
  },
  "reading-bukhari-1032-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "1032",
        url: "https://sunnah.com/bukhari:1032",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Seeing rain",
  },
  "reading-muslim-234a-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "234a",
        url: "https://sunnah.com/muslim:234a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "After thorough wudu",
    note: "The report mentions the opening of the eight gates of Paradise.",
  },
  "reading-bukhari-614-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "614",
        url: "https://sunnah.com/bukhari:614",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "After hearing the adhan",
    note: "The Prophet’s intercession on the Day of Resurrection is mentioned.",
  },
  "reading-muslim-2191a-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2191a",
        url: "https://sunnah.com/muslim:2191a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Illness",
  },
  "reading-muslim-963a-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "963a",
        url: "https://sunnah.com/muslim:963a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    occasion: "Funeral prayer",
    note: "Opening excerpt, masculine singular.",
  },
  "reading-bukhari-3282-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "3282",
        url: "https://sunnah.com/bukhari:3282",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Anger",
  },
  "reading-muslim-918a-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "918a",
        url: "https://sunnah.com/muslim:918a",
        grade: "Sahih (Imam Muslim)",
      },
      { source: "Quran", number: "2:156", url: "https://quran.com/2/156" },
    ],
    occasion: "Calamity",
    note: "The opening words are from the Quran.",
  },
  "reading-muslim-2722-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2722",
        url: "https://sunnah.com/muslim:2722",
        grade: "Sahih (Imam Muslim)",
      },
    ],
    note: "Excerpt from a longer prayer.",
  },
  "reading-muslim-2739-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2739",
        url: "https://sunnah.com/muslim:2739",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "reading-muslim-2716-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih Muslim",
        number: "2716a",
        url: "https://sunnah.com/muslim:2716a",
        grade: "Sahih (Imam Muslim)",
      },
    ],
  },
  "reading-bukhari-6322-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "6322",
        url: "https://sunnah.com/bukhari:6322",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "Entering the toilet",
  },
  "reading-bukhari-834-0": {
    status: "Sahih",
    links: [
      {
        source: "Sahih al-Bukhari",
        number: "834",
        url: "https://sunnah.com/bukhari:834",
        grade: "Sahih (Imam al-Bukhari)",
      },
    ],
    occasion: "During prayer",
  },
};

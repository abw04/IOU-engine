// src/lib/courses/tauhid.ts

import type { Lesson, GlossaryEntry } from "../types";

export const courseMetadata = {
  id: "tauhid",
  title: "Belajar Tauhid",
  subtitle: "Silsilah 25 Halaqah bersama Ustadz Dr. Abdullah Roy",
  description: "Mempelajari dasar-dasar Tauhid dan menjauhi bahaya kesyirikan.",
  totalLessons: 25,
  sourceUrl: "https://ilmiyyah.com/halaqah-silsilah-ilmiyah/belajar-tauhid",
  arcs: [
    { label: "Fondasi", range: "01–08", description: "Dasar-dasar Tauhid dan bahaya syirik" },
    { label: "Jenis-jenis Syirik", range: "09–17", description: "Syirik dalam ibadah, ruqyah, dukun, dll." },
    { label: "Amalan Hati", range: "18–25", description: "Cinta, takut, harap, ridha kepada Allāh" },
  ],
};

export const lessons: Lesson[] = [
  {
    "id": 1,
    "lessonId": 531,
    "title": "Mengapa Kita Harus Belajar Tauhid",
    "slug": "halaqah-1",
    "url": "https://ilmiyyah.com/archives/531",
    "summary": "Mempelajari Tauhid adalah kewajiban mutlak bagi setiap Muslim. Tujuan utama Allāh ﷻ menciptakan manusia dan jin, serta mengutus para Rasul, adalah semata-mata untuk mengajak makhluk agar mengesakan Allāh dalam beribadah (Tauhid) dan menjauhi sesembahan selain-Nya (Thaghut).",
    "body": "Halaqah yang pertama dari silsilah ilmiyyah belajar Tauhid adalah tentang “Mengapa Harus Mempelajari Tauhid?”\n\nMempelajari Tauhid merupakan kewajiban setiap Muslim, baik laki-laki maupun wanita, karena Allāh ﷻ menciptakan manusia dan jin adalah hanya untuk bertauhid, yaitu mengesakan ibadah kepada Allāh ﷻ. Allāh ﷻ berfirman:\n\nOleh karena itu, Allāh ﷻ mengutus para Rasul kepada setiap umat dengan tujuan untuk mengajak mereka kepada Tauhid. Allāh ﷻ berfirman:\n\nMakna thāghūt adalah segala sesembahan selain Allāh ﷻ.\n\nOleh karena itu, seorang Muslim yang tidak memahami Tauhid yang merupakan inti ajaran Islam maka sebenarnya dia tidak memahami agamanya meskipun telah mengaku mempelajari ilmu-ilmu yang banyak.",
    "keywords": [
      "mengapa",
      "harus",
      "belajar",
      "tauhid"
    ],
    "dalils": [
      {
        "arabic": "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنْسَ إِلَّا لِيَعْبُدُونِ",
        "translation": "Dan tidaklah Aku ciptakan jin dan manusia kecuali untuk beribadah kepada-Ku.",
        "source": "Surah Adz-Dzāriyāt: 56",
        "type": "quran",
        "id": "h01-d1"
      },
      {
        "arabic": "وَلَقَدْ بَعَثْنَا فِي كُلِّ أُمَّةٍ رَسُولًا أَنِ اعْبُدُوا اللَّهَ وَاجْتَنِبُوا الطَّاغُوتَ ۖ",
        "translation": "Dan sungguh-sungguh, telah Kami utus kepada setiap umat seorang Rasul yang berkata kepada kaumnya “Sembahlah Allāh dan jauhilah thāghūt.”",
        "source": "Surah An-Naḥl: 36",
        "type": "quran",
        "id": "h01-d2"
      }
    ],
    "quiz": [
      {
        "id": "h01-q1",
        "question": "Mengapa mempelajari Tauhid diwajibkan bagi setiap Muslim?",
        "options": [
          "Karena ia adalah satu-satunya ilmu agama",
          "Karena Allāh menciptakan manusia dan jin khusus untuk bertauhid",
          "Agar dihormati oleh masyarakat",
          "Untuk mendapatkan gelar keilmuan"
        ],
        "correct": 1,
        "explanation": "Sesuai Surah Adz-Dzariyat ayat 56, tujuan penciptaan jin dan manusia adalah semata-mata untuk beribadah kepada Allah (bertauhid)."
      }
    ],
    "keyTakeaway": "Tauhid adalah alasan utama penciptaan manusia dan jin."
  },
  {
    "id": 2,
    "lessonId": 534,
    "title": "Syarat Mutlak Masuk Surga",
    "slug": "halaqah-2",
    "url": "https://ilmiyyah.com/archives/534",
    "summary": "Tauhid merupakan syarat mutlak dan modal utama untuk masuk Surga. Nabi ﷺ menegaskan bahwa siapa pun yang bersaksi dan meyakini kalimat Tauhid dengan ikhlas akan diharamkan dari Neraka yang kekal, meskipun mungkin ia diadzab terlebih dahulu atas dosa-dosanya.",
    "body": "Halaqah yang ke-2 dari silsilah ilmiyyah belajar Tauhid adalah tentang Tauhid Syarat Mutlak Masuk Surga\n\nSaudaraku, orang yang menginginkan kebahagiaan di Surga maka dia harus memiliki modal yang satu ini, yaitu Tauhid. Tidak akan masuk ke dalam Surga kecuali orang-orang yang bertauhid, orang yang bertauhid pasti akan masuk Surga meskipun mungkin sebelumnya dia diadzab terlebih dahulu di dalam Neraka karena dosa-dosa yang pernah dia lakukan di dunia. Nabi ﷺ bersabda:\n\nDalam hadits yang lain, Nabi ﷺ bersabda:\n\nOleh karena itu tidak heran jika prioritas dakwah para Rasul dan orang-orang yang mengikuti mereka adalah Tauhid. Ini menunjukkan kepada kita bahwasanya modal utama untuk mendapatkan Surga Allāh ﷻ adalah dengan bertauhid.",
    "keywords": [
      "syarat",
      "mutlak",
      "masuk",
      "surga"
    ],
    "dalils": [
      {
        "arabic": "مَنْ شَهِدَ أَنْ لَا إِلَهَ إِلَّا الله وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، وَأَنَّ عِيسَى عَبْدُ الله وَرَسُولُهُ، وَكَلِمَتُهُ أَلْقَاهَا إِلَى مَرْيَمَ وَرُوحٌ مِنْهُ وَالْجَنَّة حَقٌّ وَالنَّار حَقٌّ أَدْخَلَهُ اللهُ الجَنَّةَ عَلَى مَا كَانَ مِنَ الْعَمَلِ",
        "translation": "“Barang siapa yang bersaksi bahwa tidak ada sesembahan yang berhaq disembah kecuali Allāh, tidak ada sekutu bagi-Nya, dan bersaksi bahwa Muhammad adalah hamba-Nya dan Rasul-Nya, dan bahwasanya ʿĪsā adalah hamba Allāh dan Rasul-Nya, dan kalimat-Nya yang Dia tiupkan kepada Maryam dan ruh dari-Nya, dan dia bersaksi bahwa Surga benar adanya dan Neraka benar adanya, maka Allāh ﷻ akan memasukkan dia ke dalam Surga sesuai dengan apa yang telah diamalkan.”",
        "source": "HR. Bukhāri dan Muslim",
        "type": "hadith",
        "id": "h02-d1"
      },
      {
        "arabic": "فَإِنَّ الله قَدْ حَرَّمَ عَلَى النَّارِ مَنْ قَالَ لَا إِلَهَ إِلَّا الله يُبْتَغِي بِذَلِكَ وَجْهَ الله",
        "translation": "“Maka sesungguhnya Allāh ﷻ telah mengharamkan Neraka bagi orang-orang yang mengatakan ‘Lā ilāha illā Allāh’ (tidak ada sesembahan yang berhaq disembah kecuali Allāh), yang dia mengharap dengan kalimat tersebut Wajah Allāh ﷻ.”",
        "source": "HR. Bukhāri dan Muslim",
        "type": "hadith",
        "id": "h02-d2"
      }
    ],
    "quiz": [
      {
        "id": "h02-q1",
        "question": "Apa balasan mutlak bagi seseorang yang meninggal dalam keadaan bertauhid menurut sabda Nabi ﷺ?",
        "options": [
          "Pasti masuk Surga, meski mungkin diadzab lebih dahulu",
          "Terbebas dari adzab kubur sepenuhnya",
          "Akan dihidupkan kembali di dunia",
          "Hanya mendapatkan syafaat jika memiliki amal tambahan"
        ],
        "correct": 0,
        "explanation": "Nabi ﷺ bersabda bahwa orang yang bertauhid pasti akan masuk Surga, meskipun sebelumnya mungkin ia diadzab karena dosa-dosanya di dunia."
      }
    ],
    "keyTakeaway": "Hanya ahli Tauhid yang memiliki jaminan masuk Surga."
  },
  {
    "id": 3,
    "lessonId": 536,
    "title": "Bahaya Kesyirikan",
    "slug": "halaqah-3",
    "url": "https://ilmiyyah.com/archives/536",
    "summary": "Syirik adalah amalan yang paling dimurkai oleh Allāh ﷻ. Jika seseorang meninggal dalam keadaan membawa dosa syirik besar tanpa sempat bertaubat, maka Allāh ﷻ tidak akan mengampuni dosa tersebut, dan pelakunya akan kekal di dalam Neraka.",
    "body": "Halaqah yang ke-3 dari silsilah ilmiyyah belajar Tauhid adalah tentang Bahaya Kesyirikan\n\nAkhil karīm, Tauhid adalah amalan yang paling Allāh ﷻ cintai, sebaliknya syirik (menyekutukan Allāh ﷻ dalam beribadah) adalah amalan yang sangat Allāh ﷻ murkai. Allāh ﷻ memang Maha Pengampun, akan tetapi apabila seseorang meninggal dunia dalam keadaan berbuat syirik besar kepada Allāh ﷻ, maka Allāh ﷻ tidak akan mengampuni dosa syirik tersebut.\n\nAkibatnya dia kekal di dalam Neraka selama-lamanya dan tidak ada harapan baginya untuk masuk ke dalam Surga Allāh ﷻ. Sungguh, ini adalah kerugian yang tidak ada kerugian yang lebih besar daripada kerugian ini.\n\nAllāh ﷻ berfirman:\n\nAllāh ﷻ juga berfirman:\n\nOleh karena itu, hati-hatilah saudaraku terhadap dosa yang satu ini. Terkadang seseorang terjerumus ke dalamnya sedangkan dia tidak menyadarinya. Bentengilah dirimu dengan perisai ilmu agama. Belajarlah dan berdo’alah kepada Allāh ﷻ dengan sejujur-jujurnya. Semoga Allāh ﷻ melindungi kita dan keluarga kita dari perbuatan syirik.",
    "keywords": [
      "bahaya",
      "kesyirikan"
    ],
    "dalils": [
      {
        "arabic": "إِنَّ اللهَ لاَيَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَادُونَ ذَلِكَ لِمَن يَشَآءُ",
        "translation": "“Sesungguhnya Allāh tidak mengampuni dosa syirik, dan masih mengampuni dosa yang lain bagi siapa yang dikehendaki.”",
        "source": "Surah An-Nisā’: 48",
        "type": "quran",
        "id": "h03-d1"
      },
      {
        "arabic": "إِنَّهُ مَن يُشْرِكْ بِاللهِ فَقَدْ حَرَّمَ اللهُ عَلَيْهِ الْجَنَّةَ وَمَأْوَاهُ النَّارُ وَمَا لِلظَّالِمِينَ مِنْ أَنصَارٍ",
        "translation": "“Sesungguhnya, barang siapa yang menyekutukan Allāh, maka Allāh mengharamkan baginya Surga, dan tempat kembalinya adalah Neraka, dan tidak ada penolong bagi orang-orang yang zhalim.”",
        "source": "Surah Al-Mā’idah: 72",
        "type": "quran",
        "id": "h03-d2"
      }
    ],
    "quiz": [
      {
        "id": "h03-q1",
        "question": "Apa konsekuensi terbesar dari meninggal dunia dalam keadaan melakukan syirik besar?",
        "options": [
          "Diampuni setelah beberapa waktu di Neraka",
          "Dosanya akan dipertimbangkan dengan amal baiknya",
          "Tidak akan diampuni dan kekal di dalam Neraka",
          "Hanya dikurangi derajat Surganya"
        ],
        "correct": 2,
        "explanation": "Sesuai Surah An-Nisa ayat 48, Allah tidak mengampuni dosa syirik (besar) jika pelakunya tidak bertaubat sebelum meninggal, sehingga ia kekal di Neraka."
      }
    ],
    "keyTakeaway": "Syirik besar yang tidak ditaubati akan menyebabkan pelakunya kekal di Neraka."
  },
  {
    "id": 4,
    "lessonId": 538,
    "title": "Syirik Membatalkan Amal",
    "slug": "halaqah-4",
    "url": "https://ilmiyyah.com/archives/538",
    "summary": "Selain menyebabkan pelakunya kekal di Neraka, perbuatan syirik besar juga memiliki bahaya lain yang sangat fatal, yaitu membatalkan seluruh amalan shalih yang telah dikerjakan bertahun-tahun. Oleh karena itu, kita harus senantiasa menjaga amalan dengan menjauhi kesyirikan.",
    "body": "Halaqah yang ke-4 dari silsilah ilmiyyah belajar Tauhid adalah tentang Syirik Membatalkan Amal\n\nPernahkah Anda kehilangan file data berharga, hasil kerja keras Anda selama berhari-hari, berbulan-bulan, atau bahkan bertahun-tahun? Bagaimanakah perasaan Anda saat itu? Sedih bukan! Terkadang seseorang berani membayar jutaan rupiah asal file tersebut kembali.\n\nSaudaraku, syirik adalah dosa besar yang bisa membatalkan amalan seseorang. Allāh ﷻ berfirman:\n\nDi dalam ayat ini disebutkan, seorang Nabi pun akan batal amalannya apabila dia berbuat syirik. Oleh karena itu, jagalah amalan yang sudah Anda tabung bertahun-tahun. Jangan biarkan amalan tersebut hilang begitu saja hanya karena kejahilan Anda terhadap Tauhid dan juga syirik. Terkadang sebuah perbuatan yang kita anggap biasa bisa menghancurkan amalan sebesar gunung, dan belum tentu ada waktu lagi untuk menabung kembali.",
    "keywords": [
      "syirik",
      "membatalkan"
    ],
    "dalils": [
      {
        "arabic": "وَلَقَدْ أُوحِيَ إِلَيْكَ وَإِلَى الَّذِينَ مِنْ قَبْلِكَ لَئِنْ أَشْرَكْتَ لَيَحْبَطَنَّ عَمَلُكَ وَلَتَكُونَنَّ مِنَ الْخَاسِرِينَبَلِ اللَّهَ فَاعْبُدْ وَكُنْ مِنَ الشَّاكِرِينَ",
        "translation": "“Dan sungguh-sungguh telah diwahyukan kepadamu Wahai Muhammad dan orang-orang sebelummu bahwa ‘Apabila kamu berbuat syirik maka sungguh akan batal amalanmu dan jadilah kamu termasuk orang-orang yang merugi.’ Maka sembahlah Allāh saja dan jadilah kamu termasuk orang-orang yang bersyukur.”",
        "source": "QS. Az-Zumar: 65-66",
        "type": "quran",
        "id": "h04-d1"
      }
    ],
    "quiz": [
      {
        "id": "h04-q1",
        "question": "Bagaimana dampak syirik besar terhadap amalan shalih yang telah dikerjakan?",
        "options": [
          "Mengurangi separuh pahalanya",
          "Membatalkan seluruh amalan shalih",
          "Hanya membatalkan puasa dan zakat",
          "Tidak berpengaruh jika amalannya lebih banyak"
        ],
        "correct": 1,
        "explanation": "Syirik besar akan membatalkan semua amalan shalih, menjadikannya sia-sia seperti yang disebutkan dalam Surah Az-Zumar ayat 65."
      }
    ],
    "keyTakeaway": "Syirik besar membatalkan seluruh pahala amalan shalih yang telah berlalu."
  },
  {
    "id": 5,
    "lessonId": 540,
    "title": "Taubat Dari Kesyirikan",
    "slug": "halaqah-5",
    "url": "https://ilmiyyah.com/archives/540",
    "summary": "Meskipun dosa syirik sangat besar, Allāh ﷻ Maha Pengampun jika pelakunya bertaubat dengan sungguh-sungguh (Taubat Nasuha) sebelum maut menjemput. Taubat ini mengharuskan penyesalan, meninggalkan kesyirikan, dan bertekad untuk tidak mengulanginya lagi.",
    "body": "Halaqah yang ke-5 dari silsilah ilmiyyah belajar Tauhid adalah tentang Taubat Dari Kesyirikan\n\nOrang yang berbuat syirik dan dia meninggal dunia tanpa bertaubat kepada Allah ﷻ, maka dosa syiriknya tidak akan diampuni. Namun, apabila dia bertaubat sebelum meninggal, maka Allah ﷻ akan mengampuni dosanya bagaimanapun besar dosa tersebut. Taubat Nasuha adalah taubat yang terpenuhi di dalamnya tiga syarat:\n\n* Menyesal,\n\n* Meninggalkan perbuatan tersebut,\n\n* Bertekad kuat untuk tidak mengulangi lagi.\n\nAllah ﷻ berfirman:\n\nRasulullāh ﷺ bersabda:\n\nPara sahabat Nabi ﷺ tidak semua lahir dalam keadaan Islam, bahkan banyak di antara mereka yang masuk Islam ketika sudah besar dan sebelumnya bergelimang dengan kesyirikan. Supaya tidak terjerumus kembali ke dalam kesyirikan maka seseorang harus mempelajari Tauhid dan memahaminya dengan baik, serta mengetahui jenis-jenis kesyirikan sehingga bisa menjauhinya.",
    "keywords": [
      "taubat",
      "kesyirikan"
    ],
    "dalils": [
      {
        "arabic": "قُلْ يَاعِبَادِي الَّذِينَ أَسْرَفُوا عَلَى أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللهِ إِنَّ اللهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ",
        "translation": "“Katakanlah Wahai hamba-hamba-Ku yang telah melampaui batas terhadap diri sendiri (dengan berbuat dosa), janganlah berputus asa dari rahmat Allāh. Sesungguhnya Allāh mengampuni dosa semuanya. Sesungguhnya Dia Maha Pengampun lagi Maha Penyayang.”",
        "source": "QS. Az-Zumar: 53",
        "type": "quran",
        "id": "h05-d1"
      },
      {
        "arabic": "إِنَّ اللهَ يَقْبَلُ تَوْبَةَ الْعَبْدِ مَا لَمْ يُغَرْغِرْ",
        "translation": "“Sesungguhnya Allāh menerima taubat seorang hamba selama ruh belum sampai ke tenggorokan.”",
        "source": "HR. Tirmidzi dan Ibnu Mājah",
        "type": "hadith",
        "id": "h05-d2"
      }
    ],
    "quiz": [
      {
        "id": "h05-q1",
        "question": "Apakah dosa syirik besar dapat diampuni?",
        "options": [
          "Tidak, sama sekali tidak bisa",
          "Ya, asalkan bertaubat dengan sungguh-sungguh sebelum meninggal",
          "Ya, jika rajin bersedekah",
          "Tidak, kecuali bagi orang tertentu"
        ],
        "correct": 1,
        "explanation": "Dosa syirik besar dapat diampuni asalkan pelakunya bertaubat nasuha sebelum maut menjemputnya (Surah Az-Zumar ayat 53)."
      }
    ],
    "keyTakeaway": "Dosa syirik besar bisa diampuni asalkan pelakunya bertaubat sebelum meninggal."
  },
  {
    "id": 6,
    "lessonId": 542,
    "title": "Apa Itu Tauhid",
    "slug": "halaqah-6",
    "url": "https://ilmiyyah.com/archives/542",
    "summary": "Tauhid secara ringkas berarti mengesakan Allāh ﷻ dalam seluruh ibadah. Seseorang tidak disebut bertauhid sampai ia benar-benar memalingkan semua bentuk ibadah—seperti shalat, doa, niat, dan ketaatan—hanya kepada Allāh semata, tanpa menyekutukan-Nya dengan apa pun.",
    "body": "Halaqah yang ke-6 dari silsilah ilmiyyah belajar Tauhid adalah tentang Apa Itu Tauhid\n\nSaudara sekalian, semoga Allah ﷻ memberikan pemahaman kepada kita semua. Sebelum jauh melangkah dalam silsilah ini, tentunya kita harus benar-benar memahami apa makna Tauhid yang wajib kita pelajari dan kita amalkan.\n\nTauhid secara bahasa adalah mengesakan. Secara istilah, Tauhid adalah mengesakan Allah ﷻ dalam beribadah. Seseorang tidak dinamakan bertauhid sehingga dia meninggalkan peribadatan kepada selain Allah ﷻ, seperti:\n\n* Berdoa kepada selain Allah ﷻ\n\n* Bernadzar untuk selain Allah ﷻ\n\n* Menyembelih untuk selain Allah ﷻ, dan lain-lain.\n\nApabila seseorang beribadah kepada Allah ﷻ dan menyerahkan sebagian ibadah kepada selain Allah ﷻ, siapapun dia, baik kepada seorang Nabi, Malaikat, atau selainnya, maka inilah yang dinamakan dengan syirik (menyekutukan Allah ﷻ dalam beribadah). Allah ﷻ berfirman:\n\nRasulullāh ﷺ bersabda:\n\nOleh karena itu, rukun kalimat Tauhid ‘لا اله الا الله’ ada dua:\n\n* Nafi(pengingkaran) pada kalimat ‘لا اله’ artinya: tidak ada tuhan yang berhak disembah. Ini adalah kalimat pengingkaran yakni mengingkari tuhan-tuhan selain Allah ﷻ.\n\n* Itsbat(penetapan) pada kalimat ‘الا لله’ artinya (kecuali Allah ﷻ). Ini adalah kalimat penetapan yakni menetapkan Allah ﷻ sebagai satu-satunya sesembahan.\n\nWallahul muwaffiq",
    "keywords": [
      "tauhid"
    ],
    "dalils": [
      {
        "arabic": "وَإِذْ قَالَ إِبْرَاهِيمُ لأَبِيهِ وَقَوْمِهِ إِنَّنِى بَرَآءٌ مِّمَّأ تَعْبُدُونَ إِلاَّ الَّذِي فَطَرَنِي",
        "translation": "“Dan ingatlah ketika Ibrāhīm berkata kepada bapaknya dan kaumnya, ‘Sesungguhnya aku berlepas diri dari apa yang kalian sembah kecuali Dzat yang telah menciptakanku.’”",
        "source": "QS. Az-Zukhruf: 26-27",
        "type": "quran",
        "id": "h06-d1"
      },
      {
        "arabic": "ﻣَﻦْ ﻗَﺎﻝَ ﻻَ ﺇِﻟَﻪَ ﺇِﻻَّ ﺍﻟﻠﻪُ ﻭَﻛَﻔَﺮَ ﺑِﻤَﺎ ﻳُﻌْﺒَﺪُ ﻣِﻦْ ﺩُﻭْﻥِ ﺍﻟﻠﻪِ ﺣَﺮُﻡَ ﻣَﺎﻟُﻪُ ﻭَﺩَﻣُﻪُ ﻭَﺣِﺴَﺎﺑُﻪُ ﻋَﻠﻰَ ﺍﻟﻠﻪِ",
        "translation": "“Barang siapa yang mengatakan ‘لا اله الا الله’ dan mengingkari segala sesuatu yang disembah selain Allah ﷻ, maka haram harta dan darahnya (tidak boleh diganggu) dan perhitungannya (hisabnya) atas Allah ﷻ.”",
        "source": "HR. Muslim",
        "type": "hadith",
        "id": "h06-d2"
      }
    ],
    "quiz": [
      {
        "id": "h06-q1",
        "question": "Apa definisi ringkas dari Tauhid?",
        "options": [
          "Meyakini adanya Tuhan",
          "Mengesakan Allāh dalam seluruh ibadah kita",
          "Mengetahui sifat-sifat Tuhan",
          "Hanya mengagungkan kitab suci"
        ],
        "correct": 1,
        "explanation": "Tauhid berarti mengesakan Allāh dalam beribadah, yakni memalingkan segala jenis ibadah hanya kepada-Nya."
      }
    ],
    "keyTakeaway": "Inti dari Tauhid adalah memurnikan seluruh ibadah hanya untuk Allāh."
  },
  {
    "id": 7,
    "lessonId": 544,
    "title": "Termasuk Syirik Memakai Jimat",
    "slug": "halaqah-7",
    "url": "https://ilmiyyah.com/archives/544",
    "summary": "Memakai benda-benda seperti benang, cincin, atau jimat untuk menolak bala atau mendatangkan keberuntungan adalah bentuk kesyirikan. Hal ini karena pelakunya bergantung pada benda tersebut dan bukan kepada Allāh ﷻ yang Maha Kuasa.",
    "body": "Halaqah yang ke-7 dari silsilah ilmiyyah belajar Tauhid adalah tentang Termasuk Syirik Memakai Jimat\n\nSaudaraku, Allāh ﷻ adalah Dzat yang memberikan manfaat dan mudharat. Kalau Allāh ﷻ menghendaki untuk memberikan manfaat kepada seseorang, maka tidak akan ada yang bisa mencegahnya.\n\nDemikian pula sebaliknya, ketika Allāh ﷻ menghendaki untuk menimpakan musibah kepada seseorang, maka tidak akan ada yang bisa menolaknya.\n\nKeyakinan tersebut melazimkan kita sebagai seorang Muslim untuk hanya bergantung kepada Allāh ﷻ semata dan merasa cukup dengan Allāh ﷻ di dalam usaha mendapatkan manfaat dan menghindari mudharat. Seperti dalam mencari rezeki, mencari keselamatan, kesembuhan dari penyakit, dan lain-lain.\n\nSerta tidak bergantung sekali-kali kepada benda-benda yang dikeramatkan, seperti: jimat, wafaq, susuk, dan yang sejenisnya. Rasulullāh ﷺ bersabda:\n\nApabila seseorang meyakini bahwa barang tersebut adalah sebab saja, maka hal itu termasuk syirik kecil. Karena dia telah menjadikan sesuatu yang bukan sebab sebagai sebab, padahal yang berhak menentukan sesuatu sebagai sebab atau tidak adalah Dzat yang menciptakannya, yaitu Allāh ﷻ.\n\nPerlu diketahui bahwa dosa syirik kecil tidak bisa disepelekan karena dosa syirik kecil tetap lebih besar daripada dosa-dosa besar seperti dosa zina, dosa membunuh, dan lain-lain.\n\nKemudian apabila seseorang meyakini bahwa barang tersebut dengan sendirinya memberikan manfaat dan memberikan mudharat, maka hal itu termasuk syirik besar yang bisa mengeluarkan seseorang dari Islam.\n\nSemoga Allāh ﷻ memudahkan kita dan juga saudara-saudara kita untuk meninggalkan perbuatan syirik yang sudah tersebar ini dan menjadikan ketergantungan hati kita dan mereka hanya kepada Allāh ﷻ.",
    "keywords": [
      "termasuk",
      "syirik",
      "memakai",
      "jimat"
    ],
    "dalils": [
      {
        "arabic": "مَنْ عَلَّقَ تَمِيمَةً فَقَدْ أَشْرَكَ",
        "translation": "“Barang siapa yang menggantungkan tamimah (jimat dan semisalnya) maka sungguh dia telah berbuat syirik.”",
        "source": "HR. Ahmad",
        "type": "hadith",
        "id": "h07-d1"
      }
    ],
    "quiz": [
      {
        "id": "h07-q1",
        "question": "Mengapa memakai jimat (tamimah) termasuk kesyirikan?",
        "options": [
          "Karena terbuat dari benda najis",
          "Karena bergantung kepada selain Allāh untuk mendatangkan manfaat/menolak mudharat",
          "Karena harganya mahal",
          "Hanya karena ia tradisi kuno"
        ],
        "correct": 1,
        "explanation": "Memakai jimat adalah syirik karena pelakunya menaruh tawakkal (kepercayaan) kepada benda tersebut, bukan kepada Allāh."
      }
    ],
    "keyTakeaway": "Menggantungkan jimat atau benda penolak bala merupakan perbuatan syirik."
  },
  {
    "id": 8,
    "lessonId": 546,
    "title": "Bertabarruk (Mencari Barokah)",
    "slug": "halaqah-8",
    "url": "https://ilmiyyah.com/archives/546",
    "summary": "Bertabarruk atau mencari keberkahan hanya boleh dilakukan melalui hal-hal yang disyariatkan, seperti dengan Al-Qur'an atau air Zamzam. Mencari berkah pada pohon, batu, benda pusaka, atau kuburan adalah bentuk kesyirikan yang dilarang keras.",
    "body": "Halaqah yang ke-8 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang Bertabarruk (mencari barokah)\n\nBarokah adalah banyaknya kebaikan dan langgengnya. Allāh ﷻ adalah Dzat yang berbarokah artinya Dzat yang banyak kebaikan-Nya. Allāh ﷻ berfirman:\n\nAllāh ﷻ jugalah Dzat yang memberikan keberkahan atau kebaikan kepada sebagian makhluk-Nya sehingga makhluk tersebut menjadi makhluk yang berbarokah dan banyak kebaikannya.\n\nAllāh ﷻ berfirman:\n\nKa’bah diberikan barokah oleh Allāh ﷻ dan cara mendapatkan barokahnya adalah dengan melakukan ibadah di sana.\n\nAllāh ﷻ juga berfirman:\n\nMalam Lailatul Qadr adalah malam yang berbarokah, dan cara mendapatkan barokah dan kebaikannya adalah dengan melakukan ibadah di malam tersebut. Seorang ulama berbarokah dengan ilmunya dan dakwahnya, dan cara mendapatkan keberkahannya dan juga kebaikannya adalah dengan menimba ilmu darinya.\n\nDisana ada barokah yang sifatnya dzātiyah, yaitu dzatnya yang berbarokah, di mana barokah seperti ini bisa berpindah. Barokah jenis ini hanya Allāh ﷻ berikan kepada para Nabi dan Rasul. Oleh karena itu, dahulu para sahabat Nabi ﷺ bertabarruk dengan bekas air wudhu Beliau ﷺ, rambut Beliau ﷺ, keringat Beliau ﷺ, dan lain-lain.\n\nSepeninggal Beliau ﷺ, mereka tidak melakukan hal ini kepada Abu Bakar dan Umar serta para sahabat mulia yang lain, hal itu menunjukkan bahwa ini adalah kekhususan para Nabi dan Rasul.\n\nMeminta barokah hanya kepada Allāh ﷻ dengan cara yang disyariatkan, adapun meminta barokah dari Allāh ﷻ dengan sebab yang tidak disyariatkan, seperti mengusap dinding masjid tertentu, atau mengambil tanah kuburan tertentu, dan lain-lain, maka ini termasuk syirik kecil. Semoga Allāh ﷻ memberkahi kita dan keluarga kita.",
    "keywords": [
      "bertabarruk",
      "(mencari",
      "barokah)"
    ],
    "dalils": [
      {
        "arabic": "تَبَارَكَ اللهُ رَبُّ الْعَالَمِينَ",
        "translation": "”Dialah Allāh yang banyak barokahnya, Rabb semesta alam.”",
        "source": "Surah Al-A’raf: 54",
        "type": "quran",
        "id": "h08-d1"
      },
      {
        "arabic": "إِنَّ أَوَّلَ بَيْتٍ وُضِعَ لِلنَّاسِ لَلَّذِي بِبَكَّةَ مُبَارَكًا وَهُدًى لِلْعَالَمِينَ",
        "translation": "“Sesungguhnya rumah yang pertama yang diletakkan bagi manusia untuk beribadah adalah rumah yang ada di Makkah yang berbarokah dan petunjuk bagi seluruh alam.”",
        "source": "Surah Āli ʿImrān: 96",
        "type": "quran",
        "id": "h08-d2"
      },
      {
        "arabic": "إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةٍ مُبَارَكَةٍ إِنَّا كُنَّا مُنْذِرِينَ",
        "translation": "“Sesungguhnya Kami telah menurunkannya (Al-Qur’ān) pada malam yang berbarokah, sesungguhnya Kami memberi peringatan.”",
        "source": "Surah Ad-Dukhān: 3",
        "type": "quran",
        "id": "h08-d3"
      }
    ],
    "quiz": [
      {
        "id": "h08-q1",
        "question": "Apa yang membedakan tabarruk yang disyariatkan dan tabarruk yang dilarang?",
        "options": [
          "Tabarruk disyariatkan jika memakai bahasa Arab",
          "Tabarruk dilarang jika bendanya tidak disebutkan dalilnya",
          "Semua jenis tabarruk dilarang",
          "Tabarruk disyariatkan hanya di tempat sepi"
        ],
        "correct": 1,
        "explanation": "Mencari berkah hanya dibenarkan pada hal-hal yang dalilnya jelas (misal: Al-Qur'an, air zam-zam). Menggunakan pohon atau kuburan tanpa dalil adalah kesyirikan."
      }
    ],
    "keyTakeaway": "Mencari berkah pada benda-benda yang tidak disyariatkan adalah kesyirikan."
  },
  {
    "id": 9,
    "lessonId": 548,
    "title": "Termasuk Syirik Besar Menyembelih Untuk Selain Allâh ﷻ",
    "slug": "halaqah-9",
    "url": "https://ilmiyyah.com/archives/548",
    "summary": "Menyembelih hewan adalah salah satu bentuk ibadah yang agung. Mengalihkan ibadah sembelihan ini kepada selain Allāh ﷻ, seperti menyembelih hewan untuk jin, roh halus, atau penghuni kubur, merupakan syirik besar yang mengeluarkan dari Islam.",
    "body": "Halaqah yang ke-9 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang Menyembelih Untuk Selain Allāh ﷻ Termasuk Syirik Besar.\n\nMenyembelih termasuk ibadah yang agung di dalam agama Islam, di dalamnya ada pengagungan terhadap Allāh ﷻ Rabb semesta alam. Diantara wujud cinta kepada Allāh ﷻ adalah dengan mengorbankan sebagian harta kita untuk-Nya, seperti ibadah qurban di hari raya Idul Adha, aqiqah, dan hadyu bagi sebagian jama’ah haji.\n\nAllāh ﷻ telah memerintahkan kita menyerahkan ibadah yang mulia ini hanya untuk-Nya semata, sebagaimana Firman Allāh ﷻ:\n\nBarang siapa yang menyerahkan ibadah menyembelih ini untuk selain Allāh ﷻ dalam rangka mengagungkan dan mendekatkan diri kepada selain Allāh ﷻ baik kepada Nabi, wali, jin atau selainnya maka dia telah terjatuh di dalam syirik besar yang mengeluarkan seseorang dari Islam, membatalkan amalannya, dan terkena ancaman laknat dari Allāh ﷻ, sebagaimana sabda Nabi ﷺ\n\nMakna laknat adalah dijauhkan dari Rahmat Allāh ﷻ. Oleh karenanya, janganlah sekali-kali kita sebagai seorang Muslim berkorban dan menyembelih untuk selain Allāh ﷻ sedikitpun, meskipun dengan seekor lalat, dengan harapan untuk mendapatkan manfaat atau terhindar dari mudharat. Kita harus yakin sebagai seorang Muslim bahwa manfaat dan juga mudharat di tangan Allāh ﷻ semata. Dan hanya kepada-Nya lah seorang Muslim bertawakkal.",
    "keywords": [
      "termasuk",
      "syirik",
      "besar",
      "menyembelih",
      "untuk",
      "selain",
      "allâh"
    ],
    "dalils": [
      {
        "arabic": "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        "translation": "“Maka shalatlah dan menyembelihlah untuk Tuhanmu”",
        "source": "Surah Al-Kautsar: 2",
        "type": "quran",
        "id": "h09-d1"
      },
      {
        "arabic": "لَعَنَ اللَّهُ مَنْ ذَبَحَ لِغَيْرِ اللَّهِ",
        "translation": "“Allāh melaknat seseorang yang menyembelih untuk selain Allāh”",
        "source": "HR. Muslim",
        "type": "hadith",
        "id": "h09-d2"
      }
    ],
    "quiz": [
      {
        "id": "h09-q1",
        "question": "Apa hukum menyembelih hewan yang ditujukan untuk mengagungkan jin atau roh kuburan?",
        "options": [
          "Makruh jika dagingnya tidak dimakan",
          "Bid'ah namun bukan syirik",
          "Syirik besar yang mengeluarkan dari Islam",
          "Haram tapi hanya dosa kecil"
        ],
        "correct": 2,
        "explanation": "Menyembelih adalah ibadah. Jika ditujukan kepada selain Allāh (seperti jin atau roh), maka ia merupakan syirik besar."
      }
    ],
    "keyTakeaway": "Menyembelih hewan yang ditujukan untuk selain Allāh adalah syirik besar."
  },
  {
    "id": 10,
    "lessonId": 550,
    "title": "Termasuk Syirik Bernadzar Untuk Selain Allâh ﷻ",
    "slug": "halaqah-10",
    "url": "https://ilmiyyah.com/archives/550",
    "summary": "Nadzar adalah perjanjian atau janji untuk melakukan ibadah, dan ini hak murni Allāh ﷻ. Bernadzar kepada selain Allāh, misalnya berjanji kepada wali atau roh kuburan untuk menyembelih atau bersedekah, adalah kesyirikan yang dilarang.",
    "body": "Halaqah yang ke-10 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang Termasuk Syirik Bernadzar Untuk Selain Allāh ﷻ.\n\nBernadzar untuk Allāh ﷻ adalah seseorang mengatakan, wajib bagi saya melakukan ibadah ini dan itu untuk Allāh ﷻ, atau dengan mengatakan misalnya saya bernadzar untuk Allāh ﷻ bila terlaksana hajat saya.\n\nBernadzar adalah ibadah dan sebuah bentuk pengagungan, karenanya bernadzar tidak diperkenankan kecuali untuk Allāh ﷻ semata, seperti orang yang bernadzar untuk berpuasa satu hari jika lulus ujian, atau bernadzar untuk Allāh ﷻ akan mengadakan umrah jika sembuh dari penyakitnya dan lain-lain. Allāh ﷻ berfirman:\n\nDi dalam ayat ini Allāh ﷻ mengabarkan bahwa Allāh ﷻ mengetahui nadzar para hamba-Nya dan akan membalas dengan balasan yang baik. Ini menunjukkan bahwasanya nadzar adalah ibadah yang seorang Muslim akan diberikan pahala atas nadzar tersebut. Menunaikan nadzar apabila dalam ketaatan hukumnya adalah wajib. Berdasarkan firman Allāh ﷻ:\n\nDan sabda Nabi ﷺ:\n\nBernadzar untuk selain Allāh ﷻ termasuk syirik besar yang mengeluarkan seseorang dari Islam, seperti seseorang bernadzar apabila sembuh dari penyakit maka akan menyembelih untuk wali fulan, atau berpuasa untuk syeikh fulan dan lain-lain. Semoga Allāh ﷻ melindungi kita dan keturunan kita dari perbuatan syirik.",
    "keywords": [
      "termasuk",
      "syirik",
      "bernadzar",
      "untuk",
      "selain",
      "allâh"
    ],
    "dalils": [
      {
        "arabic": "ُوَمَآأَنفَقْتُم مِّن نَّفَقَةٍ أَوْ نَذَرْتُم مِّن نَّذْرٍ فَإِنَّ اللَّهَ يَعْلَمُهُ وَمَالِلظَّالِمِينَ مِنْ أَنصَارٍ",
        "translation": "“Dan apa yang kalian infaqkan atau yang kalian nadzarkan, maka sesungguhnya Allāh ﷻ mengetahuinya dan tidak ada penolong bagi orang-orang yang dzhalim”",
        "source": "Surah Al-Baqarah: 270",
        "type": "quran",
        "id": "h10-d1"
      },
      {
        "arabic": "وَلْيُوفُوا نُذُورَهُم",
        "translation": "“Dan supaya mereka menyempurnakan nadzar-nadzar mereka”.",
        "source": "Surah Al-Ḥajj: 29",
        "type": "quran",
        "id": "h10-d2"
      },
      {
        "arabic": "مَنْ نَذَرَ أَنْ يُطِيعَ اللهَ فَلْيُطِعْهُ وَمَنْ نَذَرَ أَنْ يَعْصِيَهُ فَلَا يَعْصِهِ",
        "translation": "“Barang siapa yang bernadzar untuk menaati Allāh maka hendaknya menaatinya, dan barang siapa yang bernadzar untuk memaksiati Allāh maka janganlah dia memaksiati-Nya.”",
        "source": "HR. Bukhari",
        "type": "hadith",
        "id": "h10-d3"
      }
    ],
    "quiz": [
      {
        "id": "h10-q1",
        "question": "Apakah bernadzar untuk selain Allāh diperbolehkan?",
        "options": [
          "Boleh jika niatnya baik",
          "Tidak boleh, ia adalah syirik besar",
          "Boleh khusus untuk nabi dan wali",
          "Hanya dilarang bagi wanita"
        ],
        "correct": 1,
        "explanation": "Nadzar adalah ibadah, sehingga menujukannya kepada selain Allāh adalah bentuk kesyirikan besar."
      }
    ],
    "keyTakeaway": "Bernadzar wajib ditujukan hanya kepada Allāh semata."
  },
  {
    "id": 11,
    "lessonId": 552,
    "title": "Ar-Ruqyah (Jampi-jampi)",
    "slug": "halaqah-11",
    "url": "https://ilmiyyah.com/archives/552",
    "summary": "Ar-Ruqyah atau jampi-jampi yang diperbolehkan hanyalah Ruqyah Syar'iyyah yang menggunakan firman Allāh ﷻ atau doa yang diajarkan Nabi ﷺ, dengan bahasa yang dipahami, dan keyakinan bahwa kesembuhan mutlak datangnya dari Allāh. Selain itu, ruqyah bisa menjadi syirik.",
    "body": "Halaqah yang ke-11 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang “Ar-Ruqyah (Jampi-jampi)”\n\nAr-Ruqyah yaitu bacaan yang dibacakan kepada orang yang sakit supaya sembuh. Bacaan ini diperbolehkan selama tidak ada kesyirikannya. Diriwayatkan dari ‘Auf bin Mālik raḍiyallāhu ʿanhu, beliau berkata\n\nRuqyah yang tidak ada kesyirikan adalah seperti ruqyah dari:\n\n* Ayat-ayat Al-Qur’an.\n\n* Do’a-do’a yang diajarkan Nabi ﷺ dan ini lebih utama.\n\n* Do’a-do’a yang lain yang diketahui kebenaran maknanya, baik dengan bahasa Arab maupun dengan selain bahasa Arab.\n\nKemudian hendaknya orang yang meruqyah ataupun yang diruqyah meyakini bahwasanya ruqyah hanyalahsebabsemata, tidak berpengaruh dengan sendirinya, dan tidak boleh seseorang bertawakal kepada sebab tersebut.\n\nSeorang Muslim mengambil sebab dan bertawakkal kepada Dzat yang menciptakan sebab tersebut yaitu Allāh ﷻ. Ruqyah yang mengandung kesyirikan adalah jampi-jampi atau bacaan yang mengandung permohonan kepada selain Allāh ﷻ, baik kepada jin, wali atau selainnya, biasanya disebutkan di situ nama-nama mereka.\n\nTidak jarang jampi-jampi seperti ini dicampur dengan ayat-ayat Al-Qur’ān atau dengan nama-nama Allāh ﷻ atau dengan kalimat yang berasal dari bahasa Arab dengan tujuan untuk mengelabui orang-orang yang jahil dan tidak tahu. Ruqyah yang mengandung kesyirikan telah dijelaskan oleh Rasūlullāh ﷺ di dalam sabda Beliau:",
    "keywords": [
      "ar-ruqyah",
      "(jampi-jampi)"
    ],
    "dalils": [
      {
        "arabic": "عَنْ عَوْفِ بْنِ مَالِكٍ قَالَ ﻛُﻨَّﺎ ﻧَﺮْﻗِﻲ ﻓِﻲ ﺍﻟْﺠَﺎﻫِﻠِﻴَّﺔِ ﻓَﻘُﻠْﻨَﺎ ﻳَﺎ ﺭَﺳُﻮﻝَ ﺍﻟﻠَّﻪِ ﻛَﻴْﻒَ ﺗَﺮَﻯ ﻓِﻲ ﺫَﻟِﻚَ ﻓَﻘَﺎﻝَ ﺍﻋْﺮِﺿُﻮﺍ ﻋَﻠَﻲَّ ﺭُﻗَﺎﻛُﻢْ ﻟَﺎ ﺑَﺄْﺱَ ﺑِﺎﻟﺮُّﻗَﻰ ﻣَﺎ ﻟَﻢْ ﻳَﻜُﻦْ ﻓِﻴﻪِ ﺷِﺮْﻙٌ",
        "translation": "Kami dahulu meruqyah di zaman Jahiliyyah, maka kami bertanya kepada Rasūlullāh ﷺ, “Yā Rasūlullāh, apa pendapatmu tentang ruqyah ini?” Rasūlullāh ﷺ bersabda: “Perlihatkanlah kepadaku ruqyah-ruqyah kalian, sesungguhnya ruqyah tidak mengapa selama tidak ada kesyirikan”.",
        "source": "HR. Muslim",
        "type": "hadith",
        "id": "h11-d1"
      },
      {
        "arabic": "ﺇِﻥَّ ﺍﻟﺮُّﻗَﻰ ﻭَﺍﻟﺘَّﻤَﺎﺋِﻢَ ﻭَﺍﻟﺘِّﻮَﻟَﺔَ ﺷِﺮْﻙٌ",
        "translation": "“Sesungguhnya jampi-jampi, jimat-jimat, dan pelet adalah syirik.”",
        "source": "HR. Abū Dāwūd dan Ibnu Mājah",
        "type": "hadith",
        "id": "h11-d2"
      }
    ],
    "quiz": [
      {
        "id": "h11-q1",
        "question": "Syarat ruqyah (jampi) yang diperbolehkan dalam Islam adalah?",
        "options": [
          "Menggunakan bahasa campuran yang tidak dipahami",
          "Meminta bantuan jin muslim",
          "Dengan Al-Qur'an/doa diajarkan Nabi, bahasa yang dipahami, dan meyakini ia hanya sebab",
          "Menggunakan nama-nama malaikat rahasia"
        ],
        "correct": 2,
        "explanation": "Ruqyah syar'iyyah harus menggunakan ayat Al-Qur'an atau doa shahih, bahasanya dipahami, dan tetap bergantung pada Allāh, bukan pada ruqyah itu sendiri."
      }
    ],
    "keyTakeaway": "Ruqyah yang mengandung unsur meminta bantuan jin atau mantra yang tidak dipahami adalah syirik."
  },
  {
    "id": 12,
    "lessonId": 554,
    "title": "Berdo’a Kepada selain Allāh ﷻ adalah Syirik Besar",
    "slug": "halaqah-12",
    "url": "https://ilmiyyah.com/archives/554",
    "summary": "Doa adalah inti dari ibadah. Meminta kebutuhan yang hanya bisa dikabulkan oleh Allāh kepada selain-Nya—seperti berdoa kepada orang yang sudah meninggal di kuburannya—adalah bentuk syirik besar yang mengalihkan hak ibadah Allāh.",
    "body": "Halaqah yang ke-12 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang “Berdo’a Kepada Selain Allāh ﷻ Adalah Syirik Besar”.\n\nBerdo’a kepada Allāh ﷻ adalah seseorang menghadap Allāh ﷻ dengan maksud supaya Allāh ﷻ mewujudkan keinginannya, baik dengan meminta atau dengan merendahkan diri, mengharap, dan takut kepada Allāh ﷻ. Berdo’a dengan makna di atas adalah ibadah.\n\nBerkata An-Nu’mān Ibnu Basyīrin raḍiyallāhu ʿanhu, “Aku mendengar Nabi ﷺ bersabda:\n\nKemudian Beliau ﷺ membaca ayat:\n\n(HR. Abū Dāwūd, Tirmidzi, Nasāi, Ibnu Majah dan dishahihkan oleh Syaikh Al-Albani raḥimahullāh).\n\nDan makna “beribadah kepada-Ku” pada ayat ini adalah “berdo’a kepada-Ku.”\n\nApabila do’a adalah ibadah yang merupakan hak Allāh ﷻ semata, maka berdo’a kepada selain Allāh ﷻ dengan merendahkan diri di hadapannya, mengharap, dan juga takut kepadanya, sebagaimana ketika dia mengharap dan takut kepada Allāh ﷻ, adalah termasuk syirik besar.\n\nDan termasuk jenis do’a adalah:\n\n* Istighātsah(meminta dilepaskan dari kesusahan)\n\n* Isti’ādzah(meminta perlindungan)\n\n* Isti’ānah(meminta pertolongan)\n\nApabila di dalamnya ada perendahan diri, pengharapan, dan takut, maka ini adalah ibadah yang hanya boleh diserahkan kepada Allāh ﷻ semata. Namun perlu kita ketahui bahwasanya boleh seseorang beristighātsah, beristi’ādzah, atau beristi’ānah kepada makhluk dengan 4 syarat berikut:\n\n* Makhluk tersebut masih hidup.\n\n* Dia berada di depan kita atau bisa mendengar ucapan kita.\n\n* Dia mampu sebagai makhluk untuk melakukannya.\n\n* Makhluk tersebut diyakini hanya sebagai sebab sehingga tidak boleh bertawakkal kepada sebab tersebut, akan tetapi bertawakkal kepada Allāh ﷻ yang menciptakan sebab tersebut.\n\nOrang yang beristighātsah, beristi’ādzah, atau beristi’ānah kepada orang yang sudah mati atau kepada orang yang masih hidup akan tetapi tidak berada di depan kita, atau tidak mendengar ucapan kita, atau meminta kepada makhluk perkara yang tidak mungkin bisa melakukannya kecuali oleh Allāh ﷻ, maka ini termasuk syirik besar.",
    "keywords": [
      "berdo’a",
      "kepada",
      "selain",
      "allāh",
      "adalah",
      "syirik",
      "besar"
    ],
    "dalils": [
      {
        "arabic": "الدعاء هو العبادة",
        "translation": "Berkata An-Nu’mān Ibnu Basyīrin raḍiyallāhu ʿanhu, “Aku mendengar Nabi ﷺ bersabda: “Do’a adalah ibadah”",
        "source": "HR. Abū Dāwūd, Tirmidzi, Nasāi, Ibnu Majah",
        "type": "hadith",
        "id": "h12-d1"
      },
      {
        "arabic": "وَﻗَﺎﻝَ ﺭَﺑُّﻜُﻢُ ﺍﺩْﻋُﻮﻧِﻲ ﺃَﺳْﺘَﺠِﺐْ ﻟَﻜُﻢْ ۚ ﺇِﻥَّ ﺍﻟَّﺬِﻳﻦَ ﻳَﺴْﺘَﻜْﺒِﺮُﻭﻥَ ﻋَﻦْ ﻋِﺒَﺎﺩَﺗِﻲ ﺳَﻴَﺪْﺧُﻠُﻮﻥَ ﺟَﻬَﻨَّﻢَ ﺩَﺍﺧِﺮِﻳﻦَ",
        "translation": "“Dan Rabb kalian telah berkata, ‘Berdo’alah kalian kepada-Ku, niscaya Aku akan mengabulkan kalian. Sesungguhnya orang-orang yang sombong dari beribadah kepada-Ku, mereka akan masuk ke dalam neraka jahanam dalam keadaan terhina’.”",
        "source": "Surah Ghāfir: 60",
        "type": "quran",
        "id": "h12-d2"
      }
    ],
    "quiz": [
      {
        "id": "h12-q1",
        "question": "Mengapa berdoa kepada orang yang sudah meninggal termasuk syirik besar?",
        "options": [
          "Karena mereka tidak bisa mendengar",
          "Karena doa adalah inti ibadah, dan ibadah hanya milik Allāh",
          "Karena mereka sedang tidur",
          "Karena hal itu mengganggu ketenangan kubur"
        ],
        "correct": 1,
        "explanation": "Doa adalah ibadah yang agung. Memintanya kepada orang mati berarti menyerahkan ibadah kepada selain Allāh."
      }
    ],
    "keyTakeaway": "Memanjatkan doa dan permintaan kepada orang mati adalah syirik besar."
  },
  {
    "id": 13,
    "lessonId": 556,
    "title": "Syafa’at",
    "slug": "halaqah-13",
    "url": "https://ilmiyyah.com/archives/556",
    "summary": "Syafa'at (pertolongan di Hari Kiamat) adalah milik Allāh ﷻ dan hanya diberikan atas izin-Nya kepada orang yang diridhai-Nya, yaitu orang yang bertauhid. Meminta syafa'at kepada selain Allāh di dunia adalah bentuk kesesatan dan kesyirikan.",
    "body": "Halaqah yang ke-13 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang Syafā’at.\n\nSyafā’at adalah meminta kebaikan bagi orang lain di dunia maupun di akhirat. Allāh ﷻ dan Rasul-Nya telah mengabarkan kepada kita tentang adanya syafā’at pada hari kiamat. Di antara bentuknya adalah bahwasanya Allāh ﷻ mengampuni seorang Muslim dengan perantara do’a orang yang telah Allāh ﷻ izinkan untuk memberikan syafā’at.\n\nSyafā’at akhirat ini harus kita imani dan kita berusaha untuk meraihnya. Dan modal utama untuk mendapatkan syafā’at akhirat adalah bertauhid dan bersihnya seseorang dari kesyirikan. Rasūlullāh ﷺ bersabda ketika beliau mengabarkan tentang bahwasanya beliau memiliki syafā’at pada hari kiamat, beliau mengatakan:\n\nMerekalah orang-orang yang Allāh ﷻ ridhai karena ketauhidan yang mereka miliki. Allâh ﷻ berfirman:\n\n…وَلَا يَشْفَعُونَ إِلَّا لِمَنِ ارْتَضَىٰ…\n\n“…Dan mereka (yaitu para nabi, para malaikat, dan juga yang lain) tidak memberikan syafā’at kecuali bagi orang-orang yang Allāh ridhai….”(QS. Al-Anbiyaa’: 28)\n\nSyafā’at di akhirat ini berbeda dengan syafā’at di dunia. Karena seseorang pada hari kiamat tidak bisa memberikan syafā’at bagi orang lain kecuali setelah diizinkan oleh Allāh ﷻ, sampai meskipun dia seorang nabi atau seorang malaikat sekalipun. Sebagaimana firman Allāh ﷻ:\n\nOleh karena itu, permintaan syafā’at hanya ditujukan kepada Allāh ﷻ, Dzat yang memilikinya. Seperti seseorang mengatakan dalam do’anya, “Yā Allāh, aku meminta syafa’at Nabi-Mu.” Ini adalah cara meminta syafā’at yang diperbolehkan.\n\nBukan dengan meminta langsung kepada Nabi Muhammad ﷺ seperti mengatakan, “Yā Rasūlullāh, berilah aku syafā’atmu.” Atau dengan cara menyerahkan sebagian ibadah kepada makhluk dengan maksud meraih syafā’atnya. Karena cara seperti ini adalah cara yang dilakukan oleh orang-orang musyrikin zaman dahulu.\n\nAllāh ﷻ berfirman:\n\nItulah yang bisa kami sampaikan pada halaqah kali ini dan sampai bertemu kembali pada halaqah selanjutnya.",
    "keywords": [
      "syafa’at"
    ],
    "dalils": [
      {
        "arabic": "فَهِيَ نَائِلَةٌ إِنْ شَاءَ الله مَنْ مَاتَ مِنْ أُمَّتِي لا يُشْرِكُ بِالله شَيْئًا",
        "translation": "“Syafa’at itu akan didapatkan insyā’ Allāh oleh setiap orang yang mati dari umatku yang tidak menyekutukan Allāh sedikitpun.”",
        "source": "HR. Muslim",
        "type": "hadith",
        "id": "h13-d1"
      },
      {
        "arabic": "…وَلَا يَشْفَعُونَ إِلَّا لِمَنِ ارْتَضَىٰ…",
        "translation": "“…Dan mereka (yaitu para nabi, para malaikat, dan juga yang lain) tidak memberikan syafā’at kecuali bagi orang-orang yang Allāh ridhai….”",
        "source": "QS. Al-Anbiyaa’: 28",
        "type": "quran",
        "id": "h13-d2"
      },
      {
        "arabic": "مَـن ذَا ٱلَّذِى يَشْفَعُ عِندَهُۥٓ إِلَّا بِإِذْنِهِۦٓ",
        "translation": "“Tidaklah ada yang memberikan syafa’at di sisi Allāh ﷻ kecuali dengan izin-Nya.”",
        "source": "QS. Al-Baqarah: 255",
        "type": "quran",
        "id": "h13-d3"
      },
      {
        "arabic": "وَيَعْبُدُونَ مِن دُونِ ٱللَّهِ مَا لَا يَضُرُّهُمْ وَلَا يَنفَعُهُمْ وَيَقُولُونَ هَـٰٓؤُلَآءِ شُفَعَـٰٓؤُنَا عِندَ ٱللَّهِ ۚ قُلْ أَتُنَبِّـُٔونَ ٱللَّهَ بِمَا لَا يَعْلَمُ فِى ٱلسَّمَـٰوَٰتِ وَلَا فِى ٱلْأَرْضِ ۚ سُبْحَـٰنَهُۥ وَتَعَـٰلَىٰ عَمَّا يُشْرِكُونَ",
        "translation": "“Dan mereka menyembah kepada selain Allāh, sesuatu yang tidak memudharati mereka dan tidak pula memberikan manfaat, & mereka berkata: ‘Mereka adalah pemberi syafā’at bagi kami di sisi Allāh.’ Katakanlah: ‘Apakah kalian akan mengabarkan kepada Allāh sesuatu yang Allāh tidak ketahui di langit maupun di bumi?’. Maha Suci Allāh dan Maha Tinggi dari apa yang mereka sekutukan.”",
        "source": "QS. Yūnus: 18",
        "type": "quran",
        "id": "h13-d4"
      }
    ],
    "quiz": [
      {
        "id": "h13-q1",
        "question": "Syarat utama agar seseorang mendapatkan syafa'at di hari kiamat adalah?",
        "options": [
          "Izin dari Allāh dan ridha-Nya kepada yang memberi dan menerima syafa'at (harus ahlu tauhid)",
          "Rajin ziarah kubur",
          "Sering menyebut nama Nabi saja",
          "Mempunyai kedudukan tinggi di dunia"
        ],
        "correct": 0,
        "explanation": "Syafa'at murni milik Allāh. Ia hanya diberikan dengan izin-Nya, dan ditujukan bagi ahli Tauhid (yang diridhai Allāh)."
      }
    ],
    "keyTakeaway": "Syafa'at mutlak milik Allāh dan hanya diberikan kepada orang yang mengesakan-Nya."
  },
  {
    "id": 14,
    "lessonId": 558,
    "title": "Berlebihan Terhadap Orang Shalih Pintu Kesyirikan",
    "slug": "halaqah-14",
    "url": "https://ilmiyyah.com/archives/558",
    "summary": "Berlebih-lebihan (Ghuluw) dalam memuliakan orang shalih—seperti memuji melampaui batas, mengkultuskan kuburannya, atau meyakini mereka mengetahui hal ghaib—adalah pintu utama yang menjerumuskan manusia dari generasi ke generasi ke dalam kesyirikan.",
    "body": "Orang yang sholih adalah orang yang baik karena mengikuti syariat Allâh ﷻ baik dalam hal Aqidah, Ibadah maupun Muamalah. Mereka memiliki derajat yang berbeda-beda di sisi Allâh ﷻ. Kita sebagai seorang muslim diperintahkan untuk mencintai mereka, kita juga diperintahkan untuk mengikuti jejak mereka dalam kebaikan.\n\nBerteman dan bermajelis dengan mereka adalah sebuah keberuntungan, membaca perjalanan hidup mereka bisa menambah keimanan dan meneguhkan hati kita, Menghormati mereka adalah diperintahkan selama masih dalam batas-batas yang diizinkan agama.\n\nNamun, berlebih-lebihan terhadap orang yang sholih seperti mendudukan mereka diatas kedudukannya sebagai manusia, atau menyifati mereka dengan sifat-sifat yg tidak pantas kecuali untuk Allâh ﷻ, maka ini hukumnya haram, tidak diperbolehkan menurut agama.\n\nKarena menjadi pintu terjadinya kesyirikan dan penyerahan sebagian ibadah kepada selain Allâh ﷻ. Mencintai Rasulullâh ﷺ melebihi cinta kita kepada orang tua, anak dan semua manusia adalah sebuah kewajiban agama.\n\nSebagaimana dalam hadits. Namun beliau melarang kita berlebih-lebihan terhadap beliau dengan mendudukkan beliau diatas kedudukan beliau sebenarnya yaitu sebagai seorang Hamba Allâh ﷻ dan Rasul. Beliau ﷺ bersabda:\n\nJanganlah kalian berlebih-lebihan terhadapku, sebagaimana orang-orang nasrani berlebih-lebihan terhadap ‘Isa ibnu Maryam. Sesungguhnya aku adalah hambaNya, maka katakanlah hamba Allâh dan RasulNya (HR. Al-Bukhori)\n\nBeliau adalah seorang hamba maka tidak boleh disembah dan Beliau adalah seorang Rasul maka tidak boleh dicela dan diselisihi, Apabila berlebih-lebihan terhadap sebaik-baik manusia yaitu Rasulullâh ﷺ tidak diperbolehkan, maka bagaimana dengan yang lain?\n\nDan diantara bentuk ghuluw (berlebih-lebihan) terhadap orang orang sholih adalah meyakini bahwasanya mereka mengetahui ilmu ghoib, atau membangun di atas kuburan mereka, atau beribadah kepada Allâh ﷻ disamping kuburan mereka dan lain-lain.\n\nDan yang paling parah adalah menyerahkan sebagian ibadah kepada mereka. Semoga Allâh ﷻ melapangkan hati kita untuk menerima kebenaran.",
    "keywords": [
      "berlebihan",
      "terhadap",
      "orang",
      "shalih",
      "pintu",
      "kesyirikan"
    ],
    "dalils": [
      {
        "arabic": "لا تُطْرُونِي كما أَطْرَتِ النَّصَارَى ابْنَ مَرْيَمَ، فإنَّما أَنَا عَبْدُهُ، فَقُولوا: عبدُ اللَّهِ وَرَسُولُهُ",
        "translation": "“Janganlah kalian berlebih-lebihan terhadapku, sebagaimana orang-orang nasrani berlebih-lebihan terhadap ‘Isa ibnu Maryam. Sesungguhnya aku adalah hambaNya, maka katakanlah hamba Allâh dan RasulNya”",
        "source": "HR. Al-Bukhori",
        "type": "hadith",
        "id": "h14-d1"
      }
    ],
    "quiz": [
      {
        "id": "h14-q1",
        "question": "Apa bahaya berlebihan (ghuluw) terhadap orang shalih?",
        "options": [
          "Membuat mereka sombong",
          "Akan mengantarkan pada penyembahan terhadap mereka (kesyirikan)",
          "Mengurangi pahala sedekah",
          "Menyebabkan kemiskinan"
        ],
        "correct": 1,
        "explanation": "Ghuluw (berlebih-lebihan) terhadap orang shalih adalah pintu awal mula terjadinya kesyirikan di kaum Nabi Nuh dan umat manusia lainnya."
      }
    ],
    "keyTakeaway": "Sikap ghuluw (berlebihan) terhadap orang shalih adalah awal mula terjadinya syirik."
  },
  {
    "id": 15,
    "lessonId": 560,
    "title": "Sihir",
    "slug": "halaqah-15",
    "url": "https://ilmiyyah.com/archives/560",
    "summary": "Sihir adalah praktik gaib yang melibatkan kerja sama dan ketundukan kepada setan. Mempelajari dan mempraktikkan sihir hukumnya kufur dan syirik besar, yang membatalkan keislaman seseorang secara mutlak.",
    "body": "Ayyuhal Ikhwah.. Sihir bermacam-macam jenisnya dan sihir yang merupakan kesyirikan adalah sihir yang terjadi dengan meminta pertolongan kepada syetan, dan syetan tidak akan menolong seseorang kecuali setelah melakukan perkara yg dia ridhoi yaitu:\n\n-Kufur kepada Allâh ﷻ,-Kafir kepada Allâh ﷻ\n\nDengan cara menyerahkan sebagaian ibadah kepada syetan tersebut atau dengan menghina Al-Qur’an atau dengan mencela agama dan lain-lain. Allâh ﷻ berfirman :\n\n“Dan bukanlah sulaiman yang kafir akan tetapi syetan-syetanlah yang kafir, mereka mengajarkan sihir kepada manusia” (QS. Al-Baqarah :102)\n\nRasulullâh ﷺ bersabda yang artinya:\n\n“Jauhilah 7 perkara yang membinasakan, para sahabat bertanya “Ya Rasulullâh apa 7 perkara tersebut? Maka beliau Shalallâhu ‘alaihi Wasallam mengatakan : “Syirik kepada Allâh,Sihir,dan seterusnya”.(Muttafaqun Alaih)\n\nHukuman bagi seorang tukang sihir jenis ini adalah hukuman mati, bila dia tidak bertobat sebagaimana telah dicontohkan oleh para sahabat Nabi ﷺ dan yang berhak melakukan hukuman tersebut adalah pemerintah yang sah dan bukan individu.\n\nMempelajari sihir termasuk perkara yang diharamkan bahkan sebagian ulama menghukumi pelakunya keluar dari islam. Demikian pula, meminta supaya disihirkan juga perbuatan yang haram. Karena Rasulullâh ﷺ mengabarkan bukan termasuk pengikut beliau orang yang menyihir dan orang minta disihirkan. Sebagaimana dalam sebuah riwayat yang diriwayatkan oleh Al-Bazzar dalam musnadnya dan dishohihkan oleh syeikh Albani rahimahullâh.\n\nSeorang muslim hendaknya mengambil sebab untuk membentengi diri dari sihir, diantaranya adalah dengan menjaga dzikir-dzikir yang disyariatkan seperti :\n\n-Dzikir pagi dan petang-Dzikir setelah sholat 5 waktu-Dzikir akan tidur-Dzikir mau makan-Dzikir masuk rumah dan keluar rumah-Dzikir masuk kamar kecil dan keluar kamar kecil dan lain-lain.\n\nDan membersihkan diri dan juga rumah dari perkara-perkara yang membuat ridho syetan, seperti :\n\n-Jimat- jimat,-Musik – musik,-Gambar-gambar makhluk bernyawa dan lain-lain.\n\nDan apabila qadarullâh terkena sihir maka hendaknya dia bersabar, merendahkan diri kepada Allâh ﷻ memohon dari-Nya kesembuhan, dan berpegang dengan ruqyah-ruqyah yang disyariatkan. Dan jangan sekali-kali dia berusaha untuk menghilangkan sihir dengan cara meminta bantuan jin, baik secara langsung, maupun lewat dukun, paranormal dan semisal mereka.\n\nSemoga Allâh ﷻ melindungi kita dan keluarga kita dari semua kejelekan di dunia dan juga di akhirat. Aamiin..",
    "keywords": [
      "sihir"
    ],
    "dalils": [
      {
        "arabic": "وَمَا كَفَرَ سُلَيْمَانُ وَلَٰكِنَّ الشَّيَاطِينَ كَفَرُوا يُعَلِّمُونَ النَّاسَ السِّحْرَ",
        "translation": "“Dan bukanlah sulaiman yang kafir akan tetapi syetan-syetanlah yang kafir, mereka mengajarkan sihir kepada manusia”",
        "source": "QS. Al-Baqarah :102",
        "type": "quran",
        "id": "h15-d1"
      },
      {
        "arabic": "اجْتَنِبُوا السَّبْعَ المُوبِقَاتِ، قالوا: يا رَسُولَ اللَّهِ، وَما هُنَّ؟ قالَ: الشِّرْكُ باللَّهِ، وَالسِّحْرُ...",
        "translation": "“Jauhilah 7 perkara yang membinasakan, para sahabat bertanya “Ya Rasulullâh apa 7 perkara tersebut? Maka beliau Shalallâhu ‘alaihi Wasallam mengatakan : “Syirik kepada Allâh,Sihir,dan seterusnya”.”",
        "source": "Muttafaqun Alaih",
        "type": "hadith",
        "id": "h15-d2"
      }
    ],
    "quiz": [
      {
        "id": "h15-q1",
        "question": "Apa hukum mempelajari dan mempraktikkan sihir dalam Islam?",
        "options": [
          "Boleh untuk hiburan",
          "Kufur dan syirik besar",
          "Makruh",
          "Sunnah jika untuk kebaikan"
        ],
        "correct": 1,
        "explanation": "Sihir melibatkan kerja sama dengan setan dan merupakan kekufuran/syirik besar yang membatalkan keislaman."
      }
    ],
    "keyTakeaway": "Praktik sihir melibatkan penyembahan setan dan merupakan kekufuran."
  },
  {
    "id": 16,
    "lessonId": 562,
    "title": "Perdukunan",
    "slug": "halaqah-16",
    "url": "https://ilmiyyah.com/archives/562",
    "summary": "Perdukunan dan ramalan nasib berkaitan dengan klaim mengetahui perkara ghaib yang hanya diketahui oleh Allāh. Mendatangi dukun dan membenarkan ucapannya mengenai hal ghaib merupakan bentuk kekufuran terhadap ajaran Nabi Muhammad ﷺ.",
    "body": "Dukun adalah orang yang mengaku mengetahui sesuatu yang ghoib. Yang tidak diketahui oleh kebanyakan manusia seperti:\n\n-Mengetahui barang yang hilang,-Pencurinya,-Mengetahui ramalan nasib dan lain-lain.\n\nDia mengaku mengetahui hal² tersebut dengan cara-cara tertentu seperti :\n\n-Melihat bintang,-Menggaris di tanah,-Melihat air di mangkuk dan lain-lain.\n\nDengan cara ini para dukun memakan harta manusia.\n\nSaudaraku sekalian.. Ketahuilah, perdukunan dengan namanya yang bermacam² adalah perkara yang diharamkan dalam agama islam. Ilmu ghoib yang mereka akui pada hakikatnya adalah kabar dari jin yang mereka mintai bantuan. sedangkan, cara-cara tersebut hanyalah untuk menutupi kedoknya sebagai seorang yang meminta bantuan jin dan juga syaithan.\n\nKita sudah mengetahui bersama bahwa iblis sudah berjanji akan menyesatkan manusia dan menyeret mereka bersamanya ke dalam neraka. Iblis dan juga keturunannya tidak akan membantu sang dukun kecuali apabila dukun tersebut kafir kepada Allâh ﷻ.\n\nPara ulama menghukumi dukun sebagai orang yang kafir dengan sebab ini, dan harta yang dia dapatkan dari pekerjaan ini adalah harta yang haram.\n\nBerkaitan dengan ramalan yang kadang benar, maka sebagai yang dikabarkan oleh Nabi ﷺ dalam hadits yang shohih bahwa para jin bekerjasama untuk mencuri kabar dari langit. Apabila mendengar sesuatu maka jin yang di atas akan mengabarkan kepada yang dibawahnya dan seterusnya sehingga sampai ke telinga dukun, terkadang dia terkena lemparan bintang sebelum menyampaikan kabar tersebut, dan terkadang pula sempat menyampaikan sebelum akhirnya terkena lemparan bintang.\n\nKabar sedikit ini atau kabar sedikit yang sampai ini akan ditambah²i oleh dukun tersebut dengan kedustaan yang banyak. Apa yang benar terjadi sesuai dengan yang dia kabarkan akan dijadikan alat mencari pembenaran dan kepercayaan dari manusia. Orang islam dilarang sekali-kali datang ke dukun dengan maksud meminta bantuan bagaimanapun susahnya keadaan dia. Rasulullâh ﷺ bersabda yang artinya :\n\nBarang siapa yang mendatangi seorang dukun kemudian membenarkan apa yang dia ucapkan, maka dia telah kufur terhadap apa yang diturunkan kepada Muhammad (HR.Abu Daud, Tirmidzi, Ibnu Majah dan dishohihkan oleh Syaikh Al-Albani Rahimahullâh )\n\nRasulullâh ﷺ bersabda :\n\nBarang siapa yang mendatangi dukun, kemudian bertanya kepadanya tentang sesuatu, maka tidak diterima darinya sholat selama 40 hari (HR. Muslim)\n\nMeskipun sebagian ulama berpendapat bahwa mendatangi dukun tidak sampai mengeluarkan seseorang dari islam. Namun kedua hadits diatas cukup menunjukkan besarnya dosa orang yang mendatangi dukun. Semoga Allâh ﷻ menjadikan kita merasa cukup dengan yang halal dan menjauhkan kita dari yang haram.",
    "keywords": [
      "perdukunan"
    ],
    "dalils": [
      {
        "arabic": "مَنْ أَتَى كَاهِنًا، أَوْ عَرَّافًا، فَصَدَّقَهُ بِمَا يَقُولُ، فَقَدْ كَفَرَ بِمَا أُنْزِلَ عَلَى مُحَمَّدٍ",
        "translation": "“Barang siapa yang mendatangi seorang dukun kemudian membenarkan apa yang dia ucapkan, maka dia telah kufur terhadap apa yang diturunkan kepada Muhammad”",
        "source": "HR. Abu Daud, Tirmidzi, Ibnu Majah",
        "type": "hadith",
        "id": "h16-d1"
      },
      {
        "arabic": "مَنْ أَتَى عَرَّافًا فَسَأَلَهُ عَنْ شَيْءٍ، لَمْ تُقْبَلْ لَهُ صَلَاةٌ أَرْبَعِينَ لَيْلَةً",
        "translation": "“Barang siapa yang mendatangi dukun, kemudian bertanya kepadanya tentang sesuatu, maka tidak diterima darinya sholat selama 40 hari”",
        "source": "HR. Muslim",
        "type": "hadith",
        "id": "h16-d2"
      }
    ],
    "quiz": [
      {
        "id": "h16-q1",
        "question": "Apa hukum membenarkan ucapan dukun tentang hal ghaib di masa depan?",
        "options": [
          "Kufur terhadap apa yang diturunkan kepada Nabi Muhammad ﷺ",
          "Boleh asal tidak dipraktikkan",
          "Hanya dosa kecil",
          "Boleh jika terbukti benar sekali"
        ],
        "correct": 0,
        "explanation": "Rasulullah ﷺ bersabda bahwa siapa yang mendatangi dukun dan membenarkan ucapannya, ia telah kufur."
      }
    ],
    "keyTakeaway": "Mendatangi dukun dan membenarkan ramalannya adalah bentuk kekufuran."
  },
  {
    "id": 17,
    "lessonId": 564,
    "title": "At-Tathayyur (Merasa Sial Dengan Sesuatu)",
    "slug": "halaqah-17",
    "url": "https://ilmiyyah.com/archives/564",
    "summary": "At-Tathayyur adalah merasa sial atau mengaitkan nasib buruk dengan sesuatu yang dilihat, didengar, atau pada waktu tertentu (seperti angka sial atau bulan tertentu). Ini termasuk syirik karena merusak tawakkal dan keyakinan terhadap takdir Allāh ﷻ.",
    "body": "Halaqah yang ke-17 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang “Tathayyur”, yaitu merasa sial dengan sesuatu.\n\nAt-Tathayyur adalah merasa akan mengalami nasib sial karena melihat atau mendengar kejadian tertentu, seperti melihat tabrakan, orang yang berkelahi, atau yang semisalnya kemudian hal tersebut menyebabkan dia tidak jadi melaksanakan hajatnya, seperti bepergian, berdagang dan lain-lain. At-Tathayyur termasuk syirik kecil apabila perasaan tersebut diikuti.\n\nRasūlullāh ﷺ bersabda:\n\nPerasaan ini sebenarnya tidak akan mempengaruhi takdir, sebagaimana hal ini dinafikan dan diingkari oleh Rasūlullāh ﷺ. Beliau bersabda:\n\nMaksudnya, thiyārah ini adalah hanya sebuah perasaan saja yang tidak akan berpengaruh terhadap takdir Allāh ﷻ. Oleh karena itu, seorang Muslim tidak boleh mengikuti was-was syaithān ini dan hendaknya dia memiliki keyakinan yang kuat bahwa semua yang terjadi di permukaan bumi, berupa kebaikan dan keburukan adalah dengan takdir Allāh ﷻ semata. Seorang Mukmin hendaknya yakin bahwa tidak ada yang mendatangkan kebaikan kecuali Allāh ﷻ, dan tidak ada yang melindungi dari keburukan kecuali Allāh ﷻ. Hanya bertawakkal kepada Allāh ﷻ semata dan berbaik sangka hanya kepada Allāh ﷻ.\n\nApabila datang perasaan was-was tersebut maka hendaknya segera dihilangkan dengan tawakkal kepada Allāh ﷻ dan tetap melaksanakan hajatnya. Apa yang terjadi setelah itu adalah takdir Allāh ﷻ semata.\n\nAdapun at-tafā’ul, yaitu berbaik sangka kepada Allāh ﷻ karena melihat atau mendengar sesuatu, diperbolehkan dalam agama kita. Dahulu Nabi ﷺ sering bertafā’ul, seperti ketika terjadi Perjanjian Hudaibiyah. Utusan Quraisy saat itu bernama Suhail, yang merupakan bentuk tashghir (pengecilan) dari kata “sahl,” yang artinya “mudah”. Maka Beliau ﷺ pun berbaik sangka kepada Allāh ﷻ bahwa perjanjian ini akan membawa kemudahan dan kebaikan bagi umat Islam. Maka benarlah persangkaan Beliau ﷺ, karena setelah perjanjian tersebut, Allāh ﷻ membuka pintu-pintu kemudahan bagi umat Islam.",
    "keywords": [
      "at-tathayyur",
      "(merasa",
      "dengan",
      "sesuatu)"
    ],
    "dalils": [
      {
        "arabic": "مَنْ رَدَّتْهُ الطِّيَرَةُ مِنْ حَاجَةٍ فَقَدْ أَشْرَكَ",
        "translation": "“Barangsiapa yang ath-thiyarah menyebabkan dia tidak jadi melaksanakan hajatnya maka dia telah berbuat syirik.”",
        "source": "HR. Ahmad",
        "type": "hadith",
        "id": "h17-d1"
      },
      {
        "arabic": "وَلاَ الطِّيَارَة",
        "translation": "“Dan tidak ada thiyārah.”",
        "source": "HR. Bukhari dan Muslim",
        "type": "hadith",
        "id": "h17-d2"
      }
    ],
    "quiz": [
      {
        "id": "h17-q1",
        "question": "Apa yang dimaksud dengan At-Tathayyur?",
        "options": [
          "Bersyukur atas burung",
          "Merasa sial karena melihat sesuatu, hewan, atau waktu tertentu",
          "Berdoa di pagi hari",
          "Sihir pengasihan"
        ],
        "correct": 1,
        "explanation": "Tathayyur adalah anggapan sial terhadap sesuatu yang dilihat/didengar (yang tidak ada kaitannya secara syar'i/qadari), dan ini membatalkan tawakkal (termasuk kesyirikan)."
      }
    ],
    "keyTakeaway": "Merasa sial karena suatu kejadian atau angka tertentu (Tathayyur) adalah kesyirikan yang merusak tawakkal."
  },
  {
    "id": 18,
    "lessonId": 566,
    "title": "Meramal Nasib Dengan Bintang",
    "slug": "halaqah-18",
    "url": "https://ilmiyyah.com/archives/566",
    "summary": "Ilmu perbintangan yang meyakini bahwa bintang-bintang memiliki pengaruh dalam mengatur cuaca, menurunkan hujan, atau menentukan nasib kehidupan manusia di bumi adalah bentuk syirik besar dalam Rububiyyah Allāh ﷻ.",
    "body": "Halaqah yang ke-18 dari Silsilah Belajar Tauhid adalah tentang “Meramal Nasib Dengan Bintang”.\n\nBintang adalah makhluq yang menunjukkan kebesaran Allāh dan kebesaran Penciptanya, Allāh ﷻ, telah mengabarkan di dalam Al-Qurān bahwa bintang ini memiliki 3 faidah:\n\n⑴ Sebagai perhiasan langit.⑵ Sebagai pelempar syaithān.⑶ Sebagai petunjuk manusia, seperti :\n\n-Mengetahui arah utara atau selatan-Mengetahui arah daerah, arah kiblat-Mengetahui kapan datangnya musim menanam, musim hujan dan lain-lain.\n\nAllāh ﷻ tidak menciptakan bintang untuk perkara yang lain selain 3 perkara di atas. Seorang salaf, Qatādah Ibn Di’āmah As-Sadūsi, seorang ulama yang meninggal kurang lebih pada tahun 110 H. Beliau menjelaskan bahwa,\n\n“Barangsiapa yg meyakini bahwasanya bintang memiliki faidah yang lain, selain 3 hal di atas maka dia telah bersalah dan berbicara tanpa ilmu.” (Ucapan ini dikeluarkan Al-Imām Al-Bukhāri di dalam Shahih beliau)\n\nContohnya adalah meyakini bahwasanya terbit dan tenggelamnya bintang atau berkumpul dan berpisahnya beberapa bintang berpengaruh kepada keberuntungan seseorang di masa yang akan datang, dalam masalah rejeki, jodoh dan lain-lain.\n\nSeperti kolom yang ditemukan di beberapa koran dan juga majalah. Membacanya dan mempercayainya adalah perbuatan yang haram dan termasuk dosa besar. Sebagian ulama mengatakan hukumnya seperti orang yang mendatangi dukun dan bertanya kepadanya. Ancamannya tidak diterima shalatnya selama 40 hari.\n\nHendaknya kita semua takut kepada Allāh ﷻ. Dan janganlah sekali-kali mencoba membaca kolom-kolom tersebut. Dan jangan juga memasukkannya ke dalam rumah kita. Kita tutup segala pintu yang bisa merusak ‘aqidah kita dan juga keluarga kita. Karena ‘aqidah merupakan modal kita memasuki surganya Allāh ﷻ, dengan selamat.",
    "keywords": [
      "meramal",
      "nasib",
      "dengan",
      "bintang"
    ],
    "dalils": [
      {
        "arabic": "فَمَنْ تَأَوَّلَ فِيهَا غَيْرَ ذَلِكَ أَخْطَأَ وَأَضَاعَ نَصِيبَهُ وَتَكَلَّفَ مَا لَا عِلْمَ لَهُ بِهِ",
        "translation": "“Barangsiapa yg meyakini bahwasanya bintang memiliki faidah yang lain, selain 3 hal di atas maka dia telah bersalah dan berbicara tanpa ilmu.”",
        "source": "Ucapan Qatādah Ibn Di’āmah As-Sadūsi (dikeluarkan Al-Imām Al-Bukhāri di dalam Shahih beliau)",
        "type": "hadith",
        "id": "h18-d1"
      }
    ],
    "quiz": [
      {
        "id": "h18-q1",
        "question": "Hukum meyakini bahwa bintang mengatur hujan adalah?",
        "options": [
          "Syirik besar",
          "Bid'ah",
          "Mubah",
          "Ilmu sains"
        ],
        "correct": 0,
        "explanation": "Meyakini bintang-bintang memiliki kekuatan mengatur cuaca atau hujan adalah syirik besar dalam Tauhid Rububiyyah."
      }
    ],
    "keyTakeaway": "Meyakini bintang-bintang bisa menurunkan hujan adalah syirik Rububiyyah."
  },
  {
    "id": 19,
    "lessonId": 568,
    "title": "Bersumpah Dengan Selain Nama Allâh ﷻ",
    "slug": "halaqah-19",
    "url": "https://ilmiyyah.com/archives/568",
    "summary": "Bersumpah harus selalu menggunakan nama Allāh atau sifat-Nya. Bersumpah atas nama makhluk—seperti demi Ka'bah, demi Nabi, atau demi leluhur—adalah bentuk pengagungan yang terlarang dan dikategorikan sebagai syirik oleh Rasulullah ﷺ.",
    "body": "Halaqah yang ke-19 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang “Bersumpah Dengan Selain Nama Allāh ﷻ”.\n\nSumpah adalah menguatkan perkataan dengan menyebutkan sesuatu yang diagungkan, baik oleh orang yang berbicara maupun yang diajak bicara. Dalam bahasa Arab maka menggunakan:\n\n* Huruf wawu (وَ)\n\n* Huruf ba (بَ)\n\n* Huruf ta (تَ)\n\nAdapun dalam Bahasa Indonesia, menggunakan kata “Demi.”\n\nBersumpah hanya diperbolehkan dengan nama Allāh semata, misalnya mengatakan:\n\n✓ Wallāhi✓ Demi Rabb yang menciptakan langit dan bumi✓ Demi Dzat yang jiwaku berada di tangan-Nya✓ Dan lain-lain.\n\nAdapun makhluk, bagaimanapun agungnya di mata manusia, maka tidak boleh kita bersumpah dengan namanya, misalnya dengan mengatakan:\n\n✘ Demi Rasūlullāh✘ Demi Ka’bah✘ Demi Jibrīl✘ Demi langit dan bumi✘ Demi bulan dan bintang✘ Dan lain-lain.\n\nIni semua termasuk jenis pengagungan terhadap makhluk yang terlarang. Rasūlullāh ﷺ bersabda:\n\nSyirik dalam hadits ini pada asalnya adalah syirik kecil yang tidak mengeluarkan seseorang dari Islam. Namun bisa sampai kepada syirik besar bila dia mengucapkan sumpah dengan makhluk disertai pengagungan seperti kalau dia mengagungkan Allāh ﷻ, seperti sumpah yang dilakukan oleh orang-orang musyrik dengan mengatakan, demi dewa fulan, demi lāta dan lain-lain.",
    "keywords": [
      "bersumpah",
      "dengan",
      "selain",
      "allâh"
    ],
    "dalils": [
      {
        "arabic": "مَنْ حَلَفَ بِغَيْرِ اللَّهِ فَقَدْ أَشْرَكَ",
        "translation": "“Barang siapa yang bersumpah dengan selain nama Allāh maka sungguh dia telah berbuat syirik.”",
        "source": "HR Abū Dāwūd, Tirmidzī",
        "type": "hadith",
        "id": "h19-d1"
      }
    ],
    "quiz": [
      {
        "id": "h19-q1",
        "question": "Apa hukum bersumpah dengan selain nama Allāh (misalnya: 'Demi Ka'bah' atau 'Demi Rasul')?",
        "options": [
          "Syirik (kecil) yang sangat dilarang",
          "Boleh untuk hal penting",
          "Hanya dimakruhkan",
          "Sunnah jika untuk memuliakan"
        ],
        "correct": 0,
        "explanation": "Nabi ﷺ melarang bersumpah selain atas nama Allāh dan mengategorikannya sebagai bentuk kesyirikan."
      }
    ],
    "keyTakeaway": "Bersumpah menggunakan selain nama Allāh adalah syirik kecil yang sangat dilarang."
  },
  {
    "id": 20,
    "lessonId": 570,
    "title": "Riya’",
    "slug": "halaqah-20",
    "url": "https://ilmiyyah.com/archives/570",
    "summary": "Riya' adalah syirik tersembunyi (Syirik Khafi) di mana seseorang melakukan amalan kebaikan atau ibadah akhirat bukan murni untuk Allāh, melainkan karena ingin dilihat, dipuji, atau diakui oleh manusia lainnya.",
    "body": "Halaqah yang ke 20, Riya’\n\nAyyuhal Ikhwah adalah seorang mengamalkan sebuah ibadah bukan karena ingin pahala dari Allâh ﷻ akan tetapi ingin di lihat manusia dan di puji. Riya’ hukumnya haram dan dia termasuk syirik kecil yang samar yang tidak mengeluarkan seseorang dari islam.\n\nRiya’ adalah diantara sebab tidak di terimanya amal ibadah seseorang bgaimanapun besar amalan tersebut. Rasulullâh ﷺ bersabda:\n\nAllah berfirman: “Aku adalah Dzat yang paling tidak butuh dengan syirik, barang siapa yang mengamalkan sebuah amalan, dia menyekutukan Aku bersama yang lain didalam amalan tersebut maka Aku akan meninggalkannya dan juga kesyrikannya” (HR Muslim No 2985)\n\nSebagian Ulama berpendapat bahwa syirik yang kecil tidak ada harapan untuk di ampuni oleh Allâh ﷻ. Artinya dia harus di adzab supaya bersih dari dosa riya’ tersebut. Berbeda dengan dosa besar yang ada di bawah kehendak Allâh ﷻ yang kalau Allâh ﷻ menghendaki maka akan di ampuni langsung dan kalau Allâh ﷻ menghendaki maka mereka akan di adzab.\n\nMereka berdalil dengan keumuman ayat\n\n“Sesungguhnya Allah tidak akan mengampuni dosa syirik dan mengampuni dosa yang lain bagi siapa yang dikehendaki” (An-Nisa :48)\n\nTahukah kita, siapa orang yang pertama kali nanti akan dinyalakan api neraka dengan mereka?, mereka bukanlah preman-preman di jalan atau pembunuh yang kejam, tapi mereka justru adalah orang orang yang beramal sholeh.\n\nMereka adalah orang yang mengajarkan al-Qur’an supaya dikatakan sebagai seorang qari’,seorang yang suka membaca,seorang yang mahir membaca, dan juga orang yang berinfaq supaya dikatakan dermawan, dan berjihad supaya dikatakan sebagai pemberani beramal bukan karena Allâh ﷻ, sebagaimana hal ini telah dikabarkan oleh Nabi ﷺ di dalam hadits yang shahih yang diriwayatkan oleh At-Tirmidzi.\n\nOleh karena itu saudara sekalian..\n\nIkhlaslah di dalam beramal dan ikhlas adalah barang yang sangat berharga, para salaf kita merekapun merasa atau merasakan beratnya memperbaiki hati mereka. Dan hanya kepada Allâh ﷻ kita meminta keikhlasan di dalam beramal. Menjauhkan kita dari riya’, sum’ah, ujub dan berbagai penyakit hati. Dan marilah kita biasakan untuk menyembunyikan amal kita kecuali kalau memang ada maslahat yang lebih kuat.\n\nItulah yang bisa kita sampaikan pada halaqah yang ke 20 ini. Dan sampai bertemu kembali pada halaqah selanjutnya.",
    "keywords": [
      "riya’"
    ],
    "dalils": [
      {
        "arabic": "أَنَا أَغْنَى الشُّرَكَاءِ عَنِ الشِّرْكِ، مَنْ عَمِلَ عَمَلًا أَشْرَكَ فِيهِ مَعِي غَيْرِي، تَرَكْتُهُ وَشِرْكَهُ",
        "translation": "Allah berfirman: “Aku adalah Dzat yang paling tidak butuh dengan syirik, barang siapa yang mengamalkan sebuah amalan, dia menyekutukan Aku bersama yang lain didalam amalan tersebut maka Aku akan meninggalkannya dan juga kesyrikannya”",
        "source": "HR Muslim No 2985",
        "type": "hadith",
        "id": "h20-d1"
      },
      {
        "arabic": "إِنَّ اللَّهَ لَا يَغْفِرُ أَنْ يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَلِكَ لِمَنْ يَشَاءُ",
        "translation": "“Sesungguhnya Allah tidak akan mengampuni dosa syirik dan mengampuni dosa yang lain bagi siapa yang dikehendaki”",
        "source": "QS An-Nisa :48",
        "type": "quran",
        "id": "h20-d2"
      }
    ],
    "quiz": [
      {
        "id": "h20-q1",
        "question": "Apa yang dimaksud dengan Riya'?",
        "options": [
          "Mencuri diam-diam",
          "Memperindah ibadah agar dilihat/dipuji manusia",
          "Beribadah di malam hari",
          "Menyombongkan harta"
        ],
        "correct": 1,
        "explanation": "Riya' adalah syirik khafi (tersembunyi) yaitu melakukan amalan akhirat demi mendapatkan pujian makhluk."
      }
    ],
    "keyTakeaway": "Riya' menghancurkan keikhlasan dan membatalkan pahala amalan tersebut."
  },
  {
    "id": 21,
    "lessonId": 572,
    "title": "Cinta Kepada Allāh ﷻ",
    "slug": "halaqah-21",
    "url": "https://ilmiyyah.com/archives/572",
    "summary": "Cinta (Mahabbah) dalam ibadah yang disertai ketundukan mutlak dan pengagungan tertinggi hanya berhak diberikan kepada Allāh ﷻ. Menyerahkan cinta semacam ini kepada selain Allāh merupakan bentuk syirik dalam amalan hati.",
    "body": "Halaqah yang ke-21 dari Silsilah Belajar Tauhid adalah tentang Cinta Kepada Allāh ﷻ”.\n\nMencintai Allāh ﷻ merupakan ibadah yang agung. Cinta yang merupakan ibadah ini mengharuskan seorang Muslim merendahkan dirinya di hadapan Allāh ﷻ, mengagungkan Allāh ﷻ, yang akhirnya akan membawa seseorang untuk melaksanakan perintah Allāh ﷻ dan juga menjauhi apa yang Allāh ﷻ larang, Inilah cinta yang merupakan ibadah. Barangsiapa yang menyerahkan cinta seperti ini kepada selain Allāh ﷻ maka dia telah berbuat syirik besar. Allāh ﷻ berfirman :\n\n“Dan diantara manusia ada orang-orang yang menjadikan selain Allāh sebagai sekutu-sekutu Allāh. Mereka mencintainya sebagaimana mereka mencintai Allāh. Adapun orang-orang yang beriman maka cinta mereka kepada Allāh jauh lebih besar”. (QS Al Baqarah: 165)\n\nAdapun cinta yang merupakan tabi’at manusia, seperti cinta keluarga, harta, pekerjaan dan lain-lain, maka hal ini diperbolehkan selama tidak melebihi cinta kita kepada Allah ﷻ. Apabila seseorang mencintai perkara-perkara tersebut melebihi cintanya kepada Allāh ﷻ maka dia telah melakukan dosa besar. Allāh ﷻ berfirman yang artinya:\n\n“Katakanlah; ‘Jika bapak-bapak, anak-anak, saudara-saudara, istri-istri, kaum keluarga kalian, harta kekayaan yang kalian usahakan, perniagaan yang kalian khawatiri kerugiannya, dan juga rumah-rumah tempat tinggal yang kalian sukai, itu semua lebih kalian cintai dari pada Allāh dan Rasul-Nya dan juga berjihad di jalan Allāh, maka tunggulah sampai Allāh سُبْحَانَهُ وَ تَعَالَى mendatangkan keputusan-Nya. Dan Allāh tidak akan memberi petunjuk kepada orang-orang fasik”. (QS At Taubah: 24)\n\nKetika terjadi pertentangan antara dua kecintaan maka disini akan nampak siapa yang lebih dia cintai. Dan akan nampak siapa yang cintanya benar dan siapa yang cintanya hanya sebatas ucapan saja.\n\nDiantara cara untuk memupuk rasa cinta kita kepada Allāh ﷻ adalah dengan:\n\n1. Mentadabburi (memperhatikan) ayat-ayat Al Qurān.2. Memikirkan tanda tanda kekuasaan Allāh ﷻ di alam semesta.3. Mengingat-ingat berbagai kenikmatan yang Allāh berikan.",
    "keywords": [
      "cinta",
      "kepada",
      "allāh"
    ],
    "dalils": [
      {
        "arabic": "وَمِنَ النَّاسِ مَنْ يَتَّخِذُ مِنْ دُونِ اللَّهِ أَنْدَادًا يُحِبُّونَهُمْ كَحُبِّ اللَّهِ ۖ وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ",
        "translation": "“Dan diantara manusia ada orang-orang yang menjadikan selain Allāh sebagai sekutu-sekutu Allāh. Mereka mencintainya sebagaimana mereka mencintai Allāh. Adapun orang-orang yang beriman maka cinta mereka kepada Allāh jauh lebih besar”.",
        "source": "QS Al Baqarah: 165",
        "type": "quran",
        "id": "h21-d1"
      },
      {
        "arabic": "قُلْ إِنْ كَانَ آبَاؤُكُمْ وَأَبْنَاؤُكُمْ وَإِخْوَانُكُمْ وَأَزْوَاجُكُمْ وَعَشِيرَتُكُمْ وَأَمْوَالٌ اقْتَرَفْتُمُوهَا وَتِجَارَةٌ تَخْشَوْنَ كَسَادَهَا وَمَسَاكِنُ تَرْضَوْنَهَا أَحَبَّ إِلَيْكُمْ مِنَ اللَّهِ وَرَسُولِهِ وَجِهَادٍ فِي سَبِيلِهِ فَتَرَبَّصُوا حَتَّىٰ يَأْتِيَ اللَّهُ بِأَمْرِهِ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الْفَاسِقِينَ",
        "translation": "“Katakanlah; ‘Jika bapak-bapak, anak-anak, saudara-saudara, istri-istri, kaum keluarga kalian, harta kekayaan yang kalian usahakan, perniagaan yang kalian khawatiri kerugiannya, dan juga rumah-rumah tempat tinggal yang kalian sukai, itu semua lebih kalian cintai dari pada Allāh dan Rasul-Nya dan juga berjihad di jalan Allāh, maka tunggulah sampai Allāh سُبْحَانَهُ وَ تَعَالَى mendatangkan keputusan-Nya. Dan Allāh tidak akan memberi petunjuk kepada orang-orang fasik”.",
        "source": "QS At Taubah: 24",
        "type": "quran",
        "id": "h21-d2"
      }
    ],
    "quiz": [
      {
        "id": "h21-q1",
        "question": "Cinta ibadah yang paling tinggi harus diserahkan kepada siapa?",
        "options": [
          "Rasulullah ﷺ",
          "Allāh ﷻ saja",
          "Kedua orang tua",
          "Keluarga"
        ],
        "correct": 1,
        "explanation": "Mahabbah (cinta) yang mengandung unsur ibadah, ketundukan mutlak, dan pengagungan hanya boleh diserahkan kepada Allāh."
      }
    ],
    "keyTakeaway": "Cinta ibadah yang disertai ketundukan mutlak harus dipersembahkan hanya kepada Allāh."
  },
  {
    "id": 22,
    "lessonId": 574,
    "title": "Takut kepada Allah ﷻ",
    "slug": "halaqah-22",
    "url": "https://ilmiyyah.com/archives/574",
    "summary": "Rasa takut ibadah (Takut Sirr), yaitu rasa takut akan tertimpa musibah ghaib atau kemudaratan dari suatu entitas tanpa sebab lahiriah yang nyata, hanya boleh ditujukan kepada Allāh ﷻ semata. Takut ghaib kepada selain Allāh adalah syirik.",
    "body": "Halaqah yang ke-22 dari Silsilah Belajar Tauhid adalah tentang “Takut Kepada Allāh ﷻ”.\n\nAyyuhal ikhwah, Di antara keyakinan seorang muslim adalah bahwasanya manfaat dan mudharat adalah di tangan Allāh ﷻ semata. Seorang Muslim tidak takut kecuali kepada Allāh ﷻ dan tidak bertawakal kecuali kepada Allāh ﷻ.\n\n✓ Takut kepada Allāh ﷻ yang dibenarkan adalah takut yang membawa pelakunya untuk:\n\n⑴ Merendahkan diri di hadapan Allāh ﷻ.⑵ MengagungkanNya.⑶ Membawanya untuk menjauhi larangan Allāh ﷻ⑷ Melaksanakan perintahNya.\n\n✘ Bukan takut :\n\n⑴ Yang berlebihan yang membawa kepada keputus-asaan terhadap rahmat Allāh ﷻ.⑵ Yang terlalu tipis yang tidak membawa pemiliknya kepada keta’atan kepada Allāh ﷻ.\n\nTakut seperti ini adalah ibadah. Tidak boleh sekali-kali seorang Muslim menyerahkan takut seperti ini kepada selain Allāh ﷻ.\n\nDan barangsiapa menyerahkannya kepada selain Allāh ﷻ, maka dia telah terjerumus ke dalam syirik besar, yang mengeluarkan seseorang dari Islam. Seperti orang yang takut (terkena) mudharat (dengan) wali fulan yang sudah meninggal kemudian takut tersebut menjadikan dia merendahkan diri di hadapan kuburannya dan juga mengagungkannya. Hendaknya seorang Muslim meneladani Nabi Ibrāhīm ‘Alaihissalām ketika beliau berkata yang artinya:\n\n“Dan aku tidak takut dengan sesembahan kalian, mereka tidak memudharati aku kecuali apabila Rabbku menghendakinya.” (QS Al An’ām: 80)\n\nDi antara takut yang diharamkan adalah takutnya seseorang kepada makhluq yang melebihi takutnya kepada Allāh ﷻ, sehingga takut tersebut membuat dia meninggalkan perintah Allāh ﷻ atau melanggar larangan Allāh ﷻ, Seperti Orang yang meninggalkan jihad yang wajib atasnya karena takut kepada orang-orang kafir Atau, tidak melarang kemungkaran karena takut celaan manusia padahal dia mampu.\n\nAllāh ﷻ berfirman yang artinya:\n\n“Sesungguhnya itu hanyalah syaithān yang menakut-nakuti kalian, wahai orang-orang yang beriman, dengan wali-walinya (penolong-penolongnya). Karena itu janganlah kalian takut kepada mereka tetapi takutlah kalian kepadaKu jika kalian benar-benar orang yang beriman” (QS Āli ‘Imrān: 175 )\n\nDi antara cara menghilangkan rasa takut kepada makhluq yang diharamkan adalah:\n\n⑴ Berlindung kepada Allāh ﷻ dari bisikan syaithan.⑵ Mengingat sabda Nabi ﷺ yang artinya:\n\n“Ketahuilah bahwa seandainya umat semuanya berkumpul untuk memberikan manfaat kepadamu, niscaya mereka tidak bisa memberikan manfaat kecuali dengan apa yang sudah Allāh tulis, dan seandainya mereka berkumpul untuk memberikan mudharat kepadamu niscaya mereka tidak bisa memberikan mudharat kecuali dengan apa yang sudah Allāh tulis.” (HR Tirmidzi dan dishahihkan Syaikh Al Albani Rahimahullāh)\n\nDiperbolehkan takut yang merupakan tabiat manusia, seperti:\n\n⑴ Takut kepada panasnya api.⑵ Takut kepada binatang buas.\n\nDan takut seperti ini bukanlah takut yang merupakan ibadah dan juga bukan takut yang membawa seseorang meninggalkan perintah atau melanggar larangan Allāh ﷻ. Ini adalah takut yang tabiat, yang para Nabi pun tidak terlepas darinya.",
    "keywords": [
      "takut",
      "kepada",
      "allah"
    ],
    "dalils": [
      {
        "arabic": "وَلَا أَخَافُ مَا تُشْرِكُونَ بِهِ إِلَّا أَنْ يَشَاءَ رَبِّي شَيْئًا",
        "translation": "“Dan aku tidak takut dengan sesembahan kalian, mereka tidak memudharati aku kecuali apabila Rabbku menghendakinya.”",
        "source": "QS Al An’ām: 80",
        "type": "quran",
        "id": "h22-d1"
      },
      {
        "arabic": "إِنَّمَا ذَٰلِكُمُ الشَّيْطَانُ يُخَوِّفُ أَوْلِيَاءَهُ فَلَا تَخَافُوهُمْ وَخَافُونِ إِنْ كُنْتُمْ مُؤْمِنِينَ",
        "translation": "“Sesungguhnya itu hanyalah syaithān yang menakut-nakuti kalian, wahai orang-orang yang beriman, dengan wali-walinya (penolong-penolongnya). Karena itu janganlah kalian takut kepada mereka tetapi takutlah kalian kepadaKu jika kalian benar-benar orang yang beriman”",
        "source": "QS Āli ‘Imrān: 175",
        "type": "quran",
        "id": "h22-d2"
      },
      {
        "arabic": "وَاعْلَمْ أَنَّ الْأُمَّةَ لَوْ اجْتَمَعَتْ عَلَى أَنْ يَنْفَعُوكَ بِشَيْءٍ لَمْ يَنْفَعُوكَ إِلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ لَكَ، وَلَوْ اجْتَمَعُوا عَلَى أَنْ يَضُرُّوكَ بِشَيْءٍ لَمْ يَضُرُّوكَ إِلَّا بِشَيْءٍ قَدْ كَتَبَهُ اللَّهُ عَلَيْكَ",
        "translation": "“Ketahuilah bahwa seandainya umat semuanya berkumpul untuk memberikan manfaat kepadamu, niscaya mereka tidak bisa memberikan manfaat kecuali dengan apa yang sudah Allāh tulis, dan seandainya mereka berkumpul untuk memberikan mudharat kepadamu niscaya mereka tidak bisa memberikan mudharat kecuali dengan apa yang sudah Allāh tulis.”",
        "source": "HR Tirmidzi",
        "type": "hadith",
        "id": "h22-d3"
      }
    ],
    "quiz": [
      {
        "id": "h22-q1",
        "question": "Khauf (rasa takut) ibadah, yakni takut tertimpa musibah ghaib, tidak boleh ditujukan kepada?",
        "options": [
          "Selain Allāh (misal: jin atau penghuni kubur)",
          "Binatang buas",
          "Api",
          "Penguasa yang dzalim"
        ],
        "correct": 0,
        "explanation": "Takut ibadah (takut sirr) yang disertai keyakinan ghaib harus ditujukan semata-mata kepada Allāh."
      }
    ],
    "keyTakeaway": "Takut berlebihan akan kualat atau tertimpa musibah ghaib dari selain Allāh adalah syirik."
  },
  {
    "id": 23,
    "lessonId": 576,
    "title": "Ta’at Ulama Dalam Kebenaran",
    "slug": "halaqah-23",
    "url": "https://ilmiyyah.com/archives/576",
    "summary": "Ketaatan mutlak tanpa syarat hanyalah hak Allāh dan Rasul-Nya. Mentaati makhluk—baik itu ulama, umara (pemimpin), atau orang tua—jika mereka memerintahkan kemaksiatan dan mengubah hukum Allāh, merupakan bentuk peribadahan kepada selain Allāh.",
    "body": "Halaqah yang ke-23 dari Silsilah kita adalah tentang “Ta’at Ulama Dalam Kebenaran”.\n\nUlama adalah orang-orang yang memiliki ilmu tentang Allāh ﷻ dan juga agamanya, Ilmu yang membawa dirinya untuk bertaqwa kepada Allāh ﷻ, Mereka adalah pewaris para nabi dan kedudukan mereka di dalam agama Islam adalah sangat tinggi, Allāh ﷻ telah mengangkat derajat para ulama dan memerintahkan kita untuk ta’at kepada mereka selama mereka menyeru dan mengajak kepada kebenaran dan juga kebaikan. Allāh ﷻ berfirman :\n\n“Wahai orang-orang yang beriman, ta’atlah kepada Allāh dan ta’atlah kepada Rasul dan ulil amri kalian.” (QS An Nisā: 59)\n\nDan ulil amri disini mencakup ulama dan juga umarā (pemerintah), menghormati mereka (yaitu para ulama) bukan berarti menta’ati mereka dalam segala hal sampai kepada kemaksiatan,\n\n‘ulama, ayyuhal ikhwah, seperti manusia yang lain. Ijtihad mereka terkadang salah dan terkadang benar.\n\n* Kalau benar, mereka mendapatkan 2 pahala.* Kalau salah, mereka mendapatkan 1 pahala.\n\nApabila jika telah jelas kebenaran bagi seorang Muslim dan jelas bahwasanya seorang ulama menyelisihi tersebut dalam sebuah permasalahan, maka tidak boleh seseorang mena’ati ulama tersebut kemudian dia meninggalkan kebenaran, Rasūlullāh ﷺ bersabda:\n\n“Tidak ada keta’atan dalam kemaksiatan. Sesungguhnya keta’atan hanya didalam kebenaran” (Muttafaqun ‘alaih)\n\nApabila seseorang menta’ati ulama dalam kemaksiatan kepada Allāh ﷻ, maka dia telah menjadikan ulama tersebut sebagai pembuat syariat dan bukan penyampai syariat, seperti yang dilakukan oleh orang-orang Yahudi dan Nashrani. Allāh ﷻ berfirman :\n\n“Mereka (orang-orang Yahudi dan Nasrani) menjadikan ulama dan ahli ibadah mereka sebagai sesembahan selain Allāh.” (QS At Taubat: 31)\n\nRasūlullāh ﷺ menjelaskan ayat ini, Beliau mengatakan:\n\n“Ketahuilah bahwa mereka bukan beribadah kepada para ulama dan ahli ibadah tersebut, akan tetapi mereka, apabila menghalalkan apa yang Allāh haramkan, maka mereka ikut menghalalkan. Dan apabila ulama dan ahli ibadah tersebut mengharamkan apa yang Allāh halalkan maka mereka pun ikut mengharamkan.” (Hadits riwayat At-Tirmidzi dari Adi bin Hatim dan dihasankan oleh Syaikh Al-Albani rahimahullah)",
    "keywords": [
      "ta’at",
      "ulama",
      "dalam",
      "kebenaran"
    ],
    "dalils": [
      {
        "arabic": "يَا أَيُّهَا الَّذِينَ آمَنُوا أَطِيعُوا اللَّهَ وَأَطِيعُوا الرَّسُولَ وَأُولِي الْأَمْرِ مِنْكُمْ",
        "translation": "“Wahai orang-orang yang beriman, ta’atlah kepada Allāh dan ta’atlah kepada Rasul dan ulil amri kalian.”",
        "source": "QS An Nisā: 59",
        "type": "quran",
        "id": "h23-d1"
      },
      {
        "arabic": "لَا طَاعَةَ فِي مَعْصِيَةٍ، إِنَّمَا الطَّاعَةُ فِي الْمَعْرُوفِ",
        "translation": "“Tidak ada keta’atan dalam kemaksiatan. Sesungguhnya keta’atan hanya didalam kebenaran”",
        "source": "Muttafaqun ‘alaih",
        "type": "hadith",
        "id": "h23-d2"
      },
      {
        "arabic": "اتَّخَذُوا أَحْبَارَهُمْ وَرُهْبَانَهُمْ أَرْبَابًا مِنْ دُونِ اللَّهِ",
        "translation": "“Mereka (orang-orang Yahudi dan Nasrani) menjadikan ulama dan ahli ibadah mereka sebagai sesembahan selain Allāh.”",
        "source": "QS At Taubat: 31",
        "type": "quran",
        "id": "h23-d3"
      },
      {
        "arabic": "أَمَا إِنَّهُمْ لَمْ يَكُونُوا يَعْبُدُونَهُمْ، وَلَكِنَّهُمْ كَانُوا إِذَا أَحَلُّوا لَهُمْ شَيْئًا اسْتَحَلُّوهُ، وَإِذَا حَرَّمُوا عَلَيْهِمْ شَيْئًا حَرَّمُوهُ",
        "translation": "“Ketahuilah bahwa mereka bukan beribadah kepada para ulama dan ahli ibadah tersebut, akan tetapi mereka, apabila menghalalkan apa yang Allāh haramkan, maka mereka ikut menghalalkan. Dan apabila ulama dan ahli ibadah tersebut mengharamkan apa yang Allāh halalkan maka mereka pun ikut mengharamkan.”",
        "source": "HR. Tirmidzi dari Adi bin Hatim",
        "type": "hadith",
        "id": "h23-d4"
      }
    ],
    "quiz": [
      {
        "id": "h23-q1",
        "question": "Ketaatan mutlak tanpa syarat hanya diberikan kepada?",
        "options": [
          "Ulama",
          "Pemimpin",
          "Allāh dan Rasul-Nya",
          "Orang tua"
        ],
        "correct": 2,
        "explanation": "Ketaatan kepada makhluk (ulama/pemimpin) harus terikat dengan ketaatan kepada Allāh; ketaatan mutlak hanya untuk Allāh dan Rasul-Nya."
      }
    ],
    "keyTakeaway": "Mentaati manusia dalam rangka menghalalkan yang haram dan sebaliknya adalah kesyirikan."
  },
  {
    "id": 24,
    "lessonId": 578,
    "title": "Menyandarkan Nikmat Kepada Allāh ﷻ",
    "slug": "halaqah-24",
    "url": "https://ilmiyyah.com/archives/578",
    "summary": "Seorang yang bertauhid wajib meyakini bahwa seluruh nikmat—baik harta, jabatan, kesehatan, maupun kepandaian—berasal murni dari Allāh ﷻ. Menyandarkan kenikmatan murni pada kemampuan diri sendiri atau orang lain dapat merusak nilai Tauhid.",
    "body": "Halaqah yang ke-24 dari Silsilah Ilmiyyah Belajar Tauhid adalah tentang “Menyandarkan Nikmat Kepada Allāh ﷻ”.\n\nTermasuk keyakinan yang harus diyakini dan diingat oleh setiap Muslim bahwa kenikmatan dengan segala jenisnya adalah dari Allāh ﷻ. Allāh ﷻ berfirman:\n\nAdalah termasuk syirik kecil apabila seseorang mendapatkan sebuah kenikmatan dari Allāh ﷻ kemudian menyandarkan kenikmatan tersebut kepada selain Allāh ﷻ. Misalnya seperti ungkapan\n\n• “Kalau pilot tidak mahir, niscaya kita sudah celaka.”• “Kalau tidak ada angsa, niscaya uang kita sudah dicuri.”• “Kalau bukan karena dokter, niscaya saya tidak sembuh.”\n\nIni semua adalah contoh bentuk menyandarkan kenikmatan kepada sebab. Allāh ﷻ berfirman\n\nSeharusnya, kenikmatan tersebut disandarkan kepada Allāh ﷻ, Dzat yang menciptakan sebab-sebab tersebut. Misalnya dengan mengatakan:\n\n• “Kalau bukan karena Allāh ﷻ, niscaya kita sudah celaka.”• “Kalau bukan karena Allāh ﷻ, niscaya uang kita sudah hilang.”• “Kalau bukan karena Allāh ﷻ, niscaya saya tidak akan sembuh.”\n\nYang demikian karena Allāh ﷻ lah yang sebenarnya memberikan nikmat keselamatan, keamanan, kesembuhan dan sebagainya. Sedangkan makhluk hanyalah sebagai alat sampainya kenikmatan tersebut kepada kita.\n\nKalau Allāh ﷻ menghendaki niscaya Allāh ﷻ tidak akan menggerakkan makhluk-makhluk tersebut untuk menolong kita. Ini semua, bukan berarti seorang Muslim tidak boleh berterima kasih kepada orang lain.\n\nSeorang Muslim diperintah untuk mengucapkan syukur dan terima kasih kepada seseorang yang berbuat baik kepadanya karena mereka telah menjadi sebab kenikmatan tersebut. Bahkan diperintahkan pula untuk membalas kebaikan tersebut dengan kebaikan atau dengan do’a yang baik.\n\nNamun pujian dan penyandaran kenikmatan tetap hanya kepada Allāh ﷻ semata. والله تعالى أعلم",
    "keywords": [
      "menyandarkan",
      "nikmat",
      "kepada",
      "allāh"
    ],
    "dalils": [
      {
        "arabic": "وَمَا بِكُمْ مِنْ نِعْمَةٍ فَمِنَ اللَّهِ",
        "translation": "“Kenikmatan apa saja yang kalian dapatkan maka asalnya dari Allāh.”",
        "source": "QS. An-Nahl: 53",
        "type": "quran",
        "id": "h24-d1"
      },
      {
        "arabic": "يَعْرِفُونَ نِعْمَتَ اللّهِ ثُمَّ يُنكِرُونَهَا",
        "translation": "“Mereka mengenal nikmat Allāh kemudian mereka mengingkarinya.”",
        "source": "QS. An-Nahl: 83",
        "type": "quran",
        "id": "h24-d2"
      }
    ],
    "quiz": [
      {
        "id": "h24-q1",
        "question": "Apa yang wajib dilakukan ketika mendapatkan kenikmatan dunia?",
        "options": [
          "Meyakininya semata-mata dari kemampuan diri",
          "Meyakininya berasal dari Allāh semata, lalu bersyukur",
          "Memamerkannya kepada orang miskin",
          "Menyembunyikannya sepenuhnya"
        ],
        "correct": 1,
        "explanation": "Menyandarkan seluruh kenikmatan hanya kepada Allāh adalah kewajiban tauhid. Kesombongan Qarun terjadi karena ia menyandarkannya pada ilmunya."
      }
    ],
    "keyTakeaway": "Seluruh nikmat murni berasal dari karunia Allāh, bukan semata-mata hasil usaha manusia."
  },
  {
    "id": 25,
    "lessonId": 580,
    "title": "Ridha Dengan Hukum Allāh ﷻ",
    "slug": "halaqah-25",
    "url": "https://ilmiyyah.com/archives/580",
    "summary": "Berhukum dengan selain hukum Allāh ﷻ yang disertai keyakinan bahwa hukum buatan manusia tersebut lebih baik, lebih sempurna, atau setara dengan syariat Islam, merupakan kekufuran besar yang mengeluarkan seseorang dari agama.",
    "body": "Halaqah yang ke-25 dari Silsilah Belajar Tauhid kali ini adalah tentang “Ridha Dengan Hukum Allāh ﷻ”.\n\nAllāh ﷻ sebagai pencipta manusia sangat menyayangi mereka, Dialah Ar-Rahmān Ar-Rahīm. Dan di antara bentuk kasih sayangNya adalah menurunkan syari’at supaya manusia mendapatkan kebahagiaan dan terhindar kesusahan didunia maupun akhirat.\n\nDia-lah Yang Maha Mengetahui dan Dia-lah Yang Maha Bijaksana, hukumnya penuh dengan keadilan, hikmah dan juga kebaikan, meskipun hal ini terkadang samar atas sebagian manusia.\n\nOleh karena itu, menjadi keharusan bagi seorang Muslim dan juga Muslimah untuk, Ridha dengan hukum Allāh ﷻ, dan yakin bahwasanya kebaikan semuanya di dalam hukum Allāh ﷻ.\n\nDi dalam segala bidang kehidupan (meliputi) :\n\n• ‘Aqidah• Akhlaq• Adab• Mu’āmalah• Ekonomi• Kenegaraan• Dan lain-lain.\n\nMeng-Esakan Allāh ﷻ di dalam hukum-hukum-Nya adalah termasuk konsekuensi tauhid, Allāh ﷻ berfirman:\n\n“Dan tidaklah pantas bagi seorang laki-laki yang mu’min dan wanita yang mu’minah apabila Allāh dan Rasul-Nya telah menetapkan sesuatu ketetapan, akan ada bagi mereka pilihan yang lain di dalam urusan mereka.Dan barangsiapa yang mendurhakai Allāh dan Rasul-Nya maka sungguh dia telah sesat dengan kesesatan yang nyata.” (QS Al-Ahzab: 36)\n\nSaudaraku, Alhamdulillāh dengan izin dan karunia-Nya sampailah kita pada bagian yang terakhir dari Silsilah Tauhid, yaitu bagian ke-25.\n\nDan dengan ini saya akhiri silsilah ini. Dan bukan berarti kita sudah merasa cukup. Apa yang disampaikan hanyalah sebagian kecil dari ilmu tauhid itu sendiri. Belajar tauhid dan mengamalkannya tidak akan berhenti sampai ajal menjemput kita.\n\nIkutilah majelis-majelis ilmu yang membahas tentang tauhid ini.\n\nBacalah buku-buku yang berkaitan dengan tauhid yang telah ditulis oleh para ulama yang terpercaya. Semoga Allāh ﷻ merahmati kita semua, menghidupkan dan juga mematikan kita di atas tauhid.",
    "keywords": [
      "ridha",
      "dengan",
      "hukum",
      "allāh"
    ],
    "dalils": [
      {
        "arabic": "وَمَا كَانَ لِمُؤْمِنٍ وَلَا مُؤْمِنَةٍ إِذَا قَضَى اللَّهُ وَرَسُولُهُ أَمْرًا أَنْ يَكُونَ لَهُمُ الْخِيَرَةُ مِنْ أَمْرِهِمْ ۗ وَمَنْ يَعْصِ اللَّهَ وَرَسُولَهُ فَقَدْ ضَلَّ ضَلَالًا مُبِينًا",
        "translation": "“Dan tidaklah pantas bagi seorang laki-laki yang mu’min dan wanita yang mu’minah apabila Allāh dan Rasul-Nya telah menetapkan sesuatu ketetapan, akan ada bagi mereka pilihan yang lain di dalam urusan mereka.Dan barangsiapa yang mendurhakai Allāh dan Rasul-Nya maka sungguh dia telah sesat dengan kesesatan yang nyata.”",
        "source": "QS Al-Ahzab: 36",
        "type": "quran",
        "id": "h25-d1"
      }
    ],
    "quiz": [
      {
        "id": "h25-q1",
        "question": "Hukum berhukum dengan selain hukum Allāh dengan meyakini hukum manusia lebih baik adalah?",
        "options": [
          "Dosa kecil",
          "Bid'ah",
          "Syirik besar/Kekufuran yang mengeluarkan dari Islam",
          "Makruh"
        ],
        "correct": 2,
        "explanation": "Barangsiapa meyakini hukum selain Allāh lebih baik atau setara dengan hukum Allāh, maka ia telah terjatuh dalam kufur besar."
      }
    ],
    "keyTakeaway": "Meyakini hukum buatan manusia lebih baik dari hukum Allāh adalah kufur besar."
  }
];

export const glossary: GlossaryEntry[] = [
  {
    "term": "Tauhid",
    "arabic": "تَوْحِيد",
    "definition": "Mengesakan Allāh ﷻ dalam seluruh ibadah kita.",
    "relatedLessons": [
      1,
      2,
      6
    ]
  },
  {
    "term": "Syirik",
    "arabic": "شِرْك",
    "definition": "Menyekutukan Allāh ﷻ dalam beribadah.",
    "relatedLessons": [
      3,
      4,
      5
    ]
  },
  {
    "term": "Thaghut",
    "arabic": "طَاغُوت",
    "definition": "Segala sesembahan selain Allāh ﷻ.",
    "relatedLessons": [
      1,
      2
    ]
  },
  {
    "term": "Nafi'",
    "arabic": "نَفْي",
    "definition": "Pengingkaran (mengingkari tuhan-tuhan selain Allāh ﷻ).",
    "relatedLessons": [
      6
    ]
  },
  {
    "term": "Itsbat",
    "arabic": "إِثْبَات",
    "definition": "Penetapan (menetapkan Allāh ﷻ sebagai satu-satunya sesembahan).",
    "relatedLessons": [
      6
    ]
  },
  {
    "term": "Tamimah",
    "arabic": "تَمِيمَة",
    "definition": "Jimat dan benda keramat semisalnya yang dipakai dengan keyakinan menolak bala.",
    "relatedLessons": [
      7
    ]
  },
  {
    "term": "Barokah",
    "arabic": "بَرَكَة",
    "definition": "Banyaknya kebaikan dan kelanggengannya.",
    "relatedLessons": [
      8
    ]
  },
  {
    "term": "Tabarruk",
    "arabic": "تَبَرُّك",
    "definition": "Mencari barokah atau kebaikan dari sesuatu.",
    "relatedLessons": [
      8
    ]
  },
  {
    "term": "Nadzar",
    "arabic": "نَذْر",
    "definition": "Mewajibkan atas diri sendiri untuk melakukan suatu ibadah yang asalnya tidak wajib.",
    "relatedLessons": [
      10
    ]
  },
  {
    "term": "Ruqyah",
    "arabic": "رُقْيَة",
    "definition": "Jampi atau doa-doa yang dibacakan untuk orang yang sakit supaya sembuh.",
    "relatedLessons": [
      11
    ]
  },
  {
    "term": "Istighatsah",
    "arabic": "إِسْتِغَاثَة",
    "definition": "Meminta dilepaskan dari kesusahan atau bencana.",
    "relatedLessons": [
      12
    ]
  },
  {
    "term": "Isti'adzah",
    "arabic": "إِسْتِعَاذَة",
    "definition": "Meminta perlindungan dari keburukan.",
    "relatedLessons": [
      12
    ]
  },
  {
    "term": "Isti'anah",
    "arabic": "إِسْتِعَانَة",
    "definition": "Meminta pertolongan dalam suatu urusan.",
    "relatedLessons": [
      12
    ]
  },
  {
    "term": "Syafa'at",
    "arabic": "شَفَاعَة",
    "definition": "Meminta kebaikan bagi orang lain di dunia maupun di akhirat.",
    "relatedLessons": [
      13
    ]
  },
  {
    "term": "Ghuluw",
    "arabic": "غُلُوّ",
    "definition": "Sikap berlebih-lebihan, seperti mendudukkan makhluk di atas kedudukannya sebagai manusia.",
    "relatedLessons": [
      14
    ]
  },
  {
    "term": "Sihir",
    "arabic": "سِحْر",
    "definition": "Praktik gaib yang terjadi dengan meminta pertolongan kepada setan.",
    "relatedLessons": [
      15
    ]
  },
  {
    "term": "Dukun",
    "arabic": "كَاهِن",
    "definition": "Orang yang mengaku mengetahui sesuatu yang ghaib (misal: ramalan nasib, barang hilang).",
    "relatedLessons": [
      16
    ]
  },
  {
    "term": "Tathayyur",
    "arabic": "تَطَيُّر",
    "definition": "Merasa akan mengalami nasib sial karena melihat atau mendengar kejadian tertentu.",
    "relatedLessons": [
      17
    ]
  },
  {
    "term": "Tafa'ul",
    "arabic": "تَفَاؤُل",
    "definition": "Berbaik sangka kepada Allāh ﷻ karena melihat atau mendengar sesuatu yang baik.",
    "relatedLessons": [
      17
    ]
  },
  {
    "term": "Sumpah",
    "arabic": "حَلِف",
    "definition": "Menguatkan perkataan dengan menyebutkan sesuatu yang diagungkan.",
    "relatedLessons": [
      19
    ]
  },
  {
    "term": "Riya'",
    "arabic": "رِيَاء",
    "definition": "Mengamalkan ibadah bukan karena Allāh ﷻ, akan tetapi ingin dilihat dan dipuji manusia.",
    "relatedLessons": [
      20
    ]
  },
  {
    "term": "Mahabbah",
    "arabic": "مَحَبَّة",
    "definition": "Kecintaan. Cinta ibadah mengharuskan ketundukan dan pengagungan mutlak hanya kepada Allāh ﷻ.",
    "relatedLessons": [
      21
    ]
  },
  {
    "term": "Khauf",
    "arabic": "خَوْف",
    "definition": "Rasa takut. Takut ibadah (takut ghaib) hanya boleh ditujukan kepada Allāh ﷻ semata.",
    "relatedLessons": [
      22
    ]
  }
];

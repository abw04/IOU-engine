const fs = require('fs');
const path = require('path');

const sourceFile = path.join(__dirname, '../source/Belajar Tauhid.md');
const outputFile = path.join(__dirname, '../src/lib/courses/tauhid.ts');

const content = fs.readFileSync(sourceFile, 'utf8');
const sections = content.split(/\n---\n/);

const lessons = [];

const isArabicOnly = (line) => {
  const arabicRegex = /^[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s\u064B-\u0652ۖۗۚۛۜ]+$/;
  const stripped = line.replace(/[.,""'()\[\]{}:;—-]/g, '').trim();
  if (!stripped) return false;
  // Also if it's mostly arabic words (some punctuation might slip)
  return arabicRegex.test(stripped);
};

const stripPhrases = [
  "السّلام عليكم ورحمة الله وبركاته",
  "السلام عليكم ورحمة الله وبركاته",
  "الحمد لله والصلاة والسلام على رسول الله وعلى آله وصحبه أجمعين",
  "والسلام عليكم ورحمة اللّه وبركاته",
  "Itulah yang bisa kita sampaikan pada halaqah kali ini dan sampai bertemu kembali pada halaqah selanjutnya.",
  "Itulah yang bisa kita sampaikan pada halaqah ke",
  "Itulah halaqah yang ke",
  "Dan sampai bertemu kembali pada halaqah berikutnya.",
  "sampai bertemu kembali pada halaqah yang selanjutnya",
  "Wabillâhi taufiq wal hidayah"
];

const hardcodedSummaries = {
  1: {
    s: "Mempelajari Tauhid adalah kewajiban mutlak bagi setiap Muslim. Tujuan utama Allāh ﷻ menciptakan manusia dan jin, serta mengutus para Rasul, adalah semata-mata untuk mengajak makhluk agar mengesakan Allāh dalam beribadah (Tauhid) dan menjauhi sesembahan selain-Nya (Thaghut).",
    t: "Tauhid adalah alasan utama penciptaan manusia dan jin."
  },
  2: {
    s: "Tauhid merupakan syarat mutlak dan modal utama untuk masuk Surga. Nabi ﷺ menegaskan bahwa siapa pun yang bersaksi dan meyakini kalimat Tauhid dengan ikhlas akan diharamkan dari Neraka yang kekal, meskipun mungkin ia diadzab terlebih dahulu atas dosa-dosanya.",
    t: "Hanya ahli Tauhid yang memiliki jaminan masuk Surga."
  },
  3: {
    s: "Syirik adalah amalan yang paling dimurkai oleh Allāh ﷻ. Jika seseorang meninggal dalam keadaan membawa dosa syirik besar tanpa sempat bertaubat, maka Allāh ﷻ tidak akan mengampuni dosa tersebut, dan pelakunya akan kekal di dalam Neraka.",
    t: "Syirik besar yang tidak ditaubati akan menyebabkan pelakunya kekal di Neraka."
  },
  4: {
    s: "Selain menyebabkan pelakunya kekal di Neraka, perbuatan syirik besar juga memiliki bahaya lain yang sangat fatal, yaitu membatalkan seluruh amalan shalih yang telah dikerjakan bertahun-tahun. Oleh karena itu, kita harus senantiasa menjaga amalan dengan menjauhi kesyirikan.",
    t: "Syirik besar membatalkan seluruh pahala amalan shalih yang telah berlalu."
  },
  5: {
    s: "Meskipun dosa syirik sangat besar, Allāh ﷻ Maha Pengampun jika pelakunya bertaubat dengan sungguh-sungguh (Taubat Nasuha) sebelum maut menjemput. Taubat ini mengharuskan penyesalan, meninggalkan kesyirikan, dan bertekad untuk tidak mengulanginya lagi.",
    t: "Dosa syirik besar bisa diampuni asalkan pelakunya bertaubat sebelum meninggal."
  },
  6: {
    s: "Tauhid secara ringkas berarti mengesakan Allāh ﷻ dalam seluruh ibadah. Seseorang tidak disebut bertauhid sampai ia benar-benar memalingkan semua bentuk ibadah—seperti shalat, doa, niat, dan ketaatan—hanya kepada Allāh semata, tanpa menyekutukan-Nya dengan apa pun.",
    t: "Inti dari Tauhid adalah memurnikan seluruh ibadah hanya untuk Allāh."
  },
  7: {
    s: "Memakai benda-benda seperti benang, cincin, atau jimat untuk menolak bala atau mendatangkan keberuntungan adalah bentuk kesyirikan. Hal ini karena pelakunya bergantung pada benda tersebut dan bukan kepada Allāh ﷻ yang Maha Kuasa.",
    t: "Menggantungkan jimat atau benda penolak bala merupakan perbuatan syirik."
  },
  8: {
    s: "Bertabarruk atau mencari keberkahan hanya boleh dilakukan melalui hal-hal yang disyariatkan, seperti dengan Al-Qur'an atau air Zamzam. Mencari berkah pada pohon, batu, benda pusaka, atau kuburan adalah bentuk kesyirikan yang dilarang keras.",
    t: "Mencari berkah pada benda-benda yang tidak disyariatkan adalah kesyirikan."
  },
  9: {
    s: "Menyembelih hewan adalah salah satu bentuk ibadah yang agung. Mengalihkan ibadah sembelihan ini kepada selain Allāh ﷻ, seperti menyembelih hewan untuk jin, roh halus, atau penghuni kubur, merupakan syirik besar yang mengeluarkan dari Islam.",
    t: "Menyembelih hewan yang ditujukan untuk selain Allāh adalah syirik besar."
  },
  10: {
    s: "Nadzar adalah perjanjian atau janji untuk melakukan ibadah, dan ini hak murni Allāh ﷻ. Bernadzar kepada selain Allāh, misalnya berjanji kepada wali atau roh kuburan untuk menyembelih atau bersedekah, adalah kesyirikan yang dilarang.",
    t: "Bernadzar wajib ditujukan hanya kepada Allāh semata."
  },
  11: {
    s: "Ar-Ruqyah atau jampi-jampi yang diperbolehkan hanyalah Ruqyah Syar'iyyah yang menggunakan firman Allāh ﷻ atau doa yang diajarkan Nabi ﷺ, dengan bahasa yang dipahami, dan keyakinan bahwa kesembuhan mutlak datangnya dari Allāh. Selain itu, ruqyah bisa menjadi syirik.",
    t: "Ruqyah yang mengandung unsur meminta bantuan jin atau mantra yang tidak dipahami adalah syirik."
  },
  12: {
    s: "Doa adalah inti dari ibadah. Meminta kebutuhan yang hanya bisa dikabulkan oleh Allāh kepada selain-Nya—seperti berdoa kepada orang yang sudah meninggal di kuburannya—adalah bentuk syirik besar yang mengalihkan hak ibadah Allāh.",
    t: "Memanjatkan doa dan permintaan kepada orang mati adalah syirik besar."
  },
  13: {
    s: "Syafa'at (pertolongan di Hari Kiamat) adalah milik Allāh ﷻ dan hanya diberikan atas izin-Nya kepada orang yang diridhai-Nya, yaitu orang yang bertauhid. Meminta syafa'at kepada selain Allāh di dunia adalah bentuk kesesatan dan kesyirikan.",
    t: "Syafa'at mutlak milik Allāh dan hanya diberikan kepada orang yang mengesakan-Nya."
  },
  14: {
    s: "Berlebih-lebihan (Ghuluw) dalam memuliakan orang shalih—seperti memuji melampaui batas, mengkultuskan kuburannya, atau meyakini mereka mengetahui hal ghaib—adalah pintu utama yang menjerumuskan manusia dari generasi ke generasi ke dalam kesyirikan.",
    t: "Sikap ghuluw (berlebihan) terhadap orang shalih adalah awal mula terjadinya syirik."
  },
  15: {
    s: "Sihir adalah praktik gaib yang melibatkan kerja sama dan ketundukan kepada setan. Mempelajari dan mempraktikkan sihir hukumnya kufur dan syirik besar, yang membatalkan keislaman seseorang secara mutlak.",
    t: "Praktik sihir melibatkan penyembahan setan dan merupakan kekufuran."
  },
  16: {
    s: "Perdukunan dan ramalan nasib berkaitan dengan klaim mengetahui perkara ghaib yang hanya diketahui oleh Allāh. Mendatangi dukun dan membenarkan ucapannya mengenai hal ghaib merupakan bentuk kekufuran terhadap ajaran Nabi Muhammad ﷺ.",
    t: "Mendatangi dukun dan membenarkan ramalannya adalah bentuk kekufuran."
  },
  17: {
    s: "At-Tathayyur adalah merasa sial atau mengaitkan nasib buruk dengan sesuatu yang dilihat, didengar, atau pada waktu tertentu (seperti angka sial atau bulan tertentu). Ini termasuk syirik karena merusak tawakkal dan keyakinan terhadap takdir Allāh ﷻ.",
    t: "Merasa sial karena suatu kejadian atau angka tertentu (Tathayyur) adalah kesyirikan yang merusak tawakkal."
  },
  18: {
    s: "Ilmu perbintangan yang meyakini bahwa bintang-bintang memiliki pengaruh dalam mengatur cuaca, menurunkan hujan, atau menentukan nasib kehidupan manusia di bumi adalah bentuk syirik besar dalam Rububiyyah Allāh ﷻ.",
    t: "Meyakini bintang-bintang bisa menurunkan hujan adalah syirik Rububiyyah."
  },
  19: {
    s: "Bersumpah harus selalu menggunakan nama Allāh atau sifat-Nya. Bersumpah atas nama makhluk—seperti demi Ka'bah, demi Nabi, atau demi leluhur—adalah bentuk pengagungan yang terlarang dan dikategorikan sebagai syirik oleh Rasulullah ﷺ.",
    t: "Bersumpah menggunakan selain nama Allāh adalah syirik kecil yang sangat dilarang."
  },
  20: {
    s: "Riya' adalah syirik tersembunyi (Syirik Khafi) di mana seseorang melakukan amalan kebaikan atau ibadah akhirat bukan murni untuk Allāh, melainkan karena ingin dilihat, dipuji, atau diakui oleh manusia lainnya.",
    t: "Riya' menghancurkan keikhlasan dan membatalkan pahala amalan tersebut."
  },
  21: {
    s: "Cinta (Mahabbah) dalam ibadah yang disertai ketundukan mutlak dan pengagungan tertinggi hanya berhak diberikan kepada Allāh ﷻ. Menyerahkan cinta semacam ini kepada selain Allāh merupakan bentuk syirik dalam amalan hati.",
    t: "Cinta ibadah yang disertai ketundukan mutlak harus dipersembahkan hanya kepada Allāh."
  },
  22: {
    s: "Rasa takut ibadah (Takut Sirr), yaitu rasa takut akan tertimpa musibah ghaib atau kemudaratan dari suatu entitas tanpa sebab lahiriah yang nyata, hanya boleh ditujukan kepada Allāh ﷻ semata. Takut ghaib kepada selain Allāh adalah syirik.",
    t: "Takut berlebihan akan kualat atau tertimpa musibah ghaib dari selain Allāh adalah syirik."
  },
  23: {
    s: "Ketaatan mutlak tanpa syarat hanyalah hak Allāh dan Rasul-Nya. Mentaati makhluk—baik itu ulama, umara (pemimpin), atau orang tua—jika mereka memerintahkan kemaksiatan dan mengubah hukum Allāh, merupakan bentuk peribadahan kepada selain Allāh.",
    t: "Mentaati manusia dalam rangka menghalalkan yang haram dan sebaliknya adalah kesyirikan."
  },
  24: {
    s: "Seorang yang bertauhid wajib meyakini bahwa seluruh nikmat—baik harta, jabatan, kesehatan, maupun kepandaian—berasal murni dari Allāh ﷻ. Menyandarkan kenikmatan murni pada kemampuan diri sendiri atau orang lain dapat merusak nilai Tauhid.",
    t: "Seluruh nikmat murni berasal dari karunia Allāh, bukan semata-mata hasil usaha manusia."
  },
  25: {
    s: "Berhukum dengan selain hukum Allāh ﷻ yang disertai keyakinan bahwa hukum buatan manusia tersebut lebih baik, lebih sempurna, atau setara dengan syariat Islam, merupakan kekufuran besar yang mengeluarkan seseorang dari agama.",
    t: "Meyakini hukum buatan manusia lebih baik dari hukum Allāh adalah kufur besar."
  }
};

const hardcodedQuizzes = {
  1: {
    q: "Mengapa mempelajari Tauhid diwajibkan bagi setiap Muslim?",
    opts: ["Karena ia adalah satu-satunya ilmu agama", "Karena Allāh menciptakan manusia dan jin khusus untuk bertauhid", "Agar dihormati oleh masyarakat", "Untuk mendapatkan gelar keilmuan"],
    correct: 1,
    exp: "Sesuai Surah Adz-Dzariyat ayat 56, tujuan penciptaan jin dan manusia adalah semata-mata untuk beribadah kepada Allah (bertauhid)."
  },
  2: {
    q: "Apa balasan mutlak bagi seseorang yang meninggal dalam keadaan bertauhid menurut sabda Nabi ﷺ?",
    opts: ["Pasti masuk Surga, meski mungkin diadzab lebih dahulu", "Terbebas dari adzab kubur sepenuhnya", "Akan dihidupkan kembali di dunia", "Hanya mendapatkan syafaat jika memiliki amal tambahan"],
    correct: 0,
    exp: "Nabi ﷺ bersabda bahwa orang yang bertauhid pasti akan masuk Surga, meskipun sebelumnya mungkin ia diadzab karena dosa-dosanya di dunia."
  },
  3: {
    q: "Apa konsekuensi terbesar dari meninggal dunia dalam keadaan melakukan syirik besar?",
    opts: ["Diampuni setelah beberapa waktu di Neraka", "Dosanya akan dipertimbangkan dengan amal baiknya", "Tidak akan diampuni dan kekal di dalam Neraka", "Hanya dikurangi derajat Surganya"],
    correct: 2,
    exp: "Sesuai Surah An-Nisa ayat 48, Allah tidak mengampuni dosa syirik (besar) jika pelakunya tidak bertaubat sebelum meninggal, sehingga ia kekal di Neraka."
  },
  4: {
    q: "Bagaimana dampak syirik besar terhadap amalan shalih yang telah dikerjakan?",
    opts: ["Mengurangi separuh pahalanya", "Membatalkan seluruh amalan shalih", "Hanya membatalkan puasa dan zakat", "Tidak berpengaruh jika amalannya lebih banyak"],
    correct: 1,
    exp: "Syirik besar akan membatalkan semua amalan shalih, menjadikannya sia-sia seperti yang disebutkan dalam Surah Az-Zumar ayat 65."
  },
  5: {
    q: "Apakah dosa syirik besar dapat diampuni?",
    opts: ["Tidak, sama sekali tidak bisa", "Ya, asalkan bertaubat dengan sungguh-sungguh sebelum meninggal", "Ya, jika rajin bersedekah", "Tidak, kecuali bagi orang tertentu"],
    correct: 1,
    exp: "Dosa syirik besar dapat diampuni asalkan pelakunya bertaubat nasuha sebelum maut menjemputnya (Surah Az-Zumar ayat 53)."
  },
  6: {
    q: "Apa definisi ringkas dari Tauhid?",
    opts: ["Meyakini adanya Tuhan", "Mengesakan Allāh dalam seluruh ibadah kita", "Mengetahui sifat-sifat Tuhan", "Hanya mengagungkan kitab suci"],
    correct: 1,
    exp: "Tauhid berarti mengesakan Allāh dalam beribadah, yakni memalingkan segala jenis ibadah hanya kepada-Nya."
  },
  7: {
    q: "Mengapa memakai jimat (tamimah) termasuk kesyirikan?",
    opts: ["Karena terbuat dari benda najis", "Karena bergantung kepada selain Allāh untuk mendatangkan manfaat/menolak mudharat", "Karena harganya mahal", "Hanya karena ia tradisi kuno"],
    correct: 1,
    exp: "Memakai jimat adalah syirik karena pelakunya menaruh tawakkal (kepercayaan) kepada benda tersebut, bukan kepada Allāh."
  },
  8: {
    q: "Apa yang membedakan tabarruk yang disyariatkan dan tabarruk yang dilarang?",
    opts: ["Tabarruk disyariatkan jika memakai bahasa Arab", "Tabarruk dilarang jika bendanya tidak disebutkan dalilnya", "Semua jenis tabarruk dilarang", "Tabarruk disyariatkan hanya di tempat sepi"],
    correct: 1,
    exp: "Mencari berkah hanya dibenarkan pada hal-hal yang dalilnya jelas (misal: Al-Qur'an, air zam-zam). Menggunakan pohon atau kuburan tanpa dalil adalah kesyirikan."
  },
  9: {
    q: "Apa hukum menyembelih hewan yang ditujukan untuk mengagungkan jin atau roh kuburan?",
    opts: ["Makruh jika dagingnya tidak dimakan", "Bid'ah namun bukan syirik", "Syirik besar yang mengeluarkan dari Islam", "Haram tapi hanya dosa kecil"],
    correct: 2,
    exp: "Menyembelih adalah ibadah. Jika ditujukan kepada selain Allāh (seperti jin atau roh), maka ia merupakan syirik besar."
  },
  10: {
    q: "Apakah bernadzar untuk selain Allāh diperbolehkan?",
    opts: ["Boleh jika niatnya baik", "Tidak boleh, ia adalah syirik besar", "Boleh khusus untuk nabi dan wali", "Hanya dilarang bagi wanita"],
    correct: 1,
    exp: "Nadzar adalah ibadah, sehingga menujukannya kepada selain Allāh adalah bentuk kesyirikan besar."
  },
  11: {
    q: "Syarat ruqyah (jampi) yang diperbolehkan dalam Islam adalah?",
    opts: ["Menggunakan bahasa campuran yang tidak dipahami", "Meminta bantuan jin muslim", "Dengan Al-Qur'an/doa diajarkan Nabi, bahasa yang dipahami, dan meyakini ia hanya sebab", "Menggunakan nama-nama malaikat rahasia"],
    correct: 2,
    exp: "Ruqyah syar'iyyah harus menggunakan ayat Al-Qur'an atau doa shahih, bahasanya dipahami, dan tetap bergantung pada Allāh, bukan pada ruqyah itu sendiri."
  },
  12: {
    q: "Mengapa berdoa kepada orang yang sudah meninggal termasuk syirik besar?",
    opts: ["Karena mereka tidak bisa mendengar", "Karena doa adalah inti ibadah, dan ibadah hanya milik Allāh", "Karena mereka sedang tidur", "Karena hal itu mengganggu ketenangan kubur"],
    correct: 1,
    exp: "Doa adalah ibadah yang agung. Memintanya kepada orang mati berarti menyerahkan ibadah kepada selain Allāh."
  },
  13: {
    q: "Syarat utama agar seseorang mendapatkan syafa'at di hari kiamat adalah?",
    opts: ["Izin dari Allāh dan ridha-Nya kepada yang memberi dan menerima syafa'at (harus ahlu tauhid)", "Rajin ziarah kubur", "Sering menyebut nama Nabi saja", "Mempunyai kedudukan tinggi di dunia"],
    correct: 0,
    exp: "Syafa'at murni milik Allāh. Ia hanya diberikan dengan izin-Nya, dan ditujukan bagi ahli Tauhid (yang diridhai Allāh)."
  },
  14: {
    q: "Apa bahaya berlebihan (ghuluw) terhadap orang shalih?",
    opts: ["Membuat mereka sombong", "Akan mengantarkan pada penyembahan terhadap mereka (kesyirikan)", "Mengurangi pahala sedekah", "Menyebabkan kemiskinan"],
    correct: 1,
    exp: "Ghuluw (berlebih-lebihan) terhadap orang shalih adalah pintu awal mula terjadinya kesyirikan di kaum Nabi Nuh dan umat manusia lainnya."
  },
  15: {
    q: "Apa hukum mempelajari dan mempraktikkan sihir dalam Islam?",
    opts: ["Boleh untuk hiburan", "Kufur dan syirik besar", "Makruh", "Sunnah jika untuk kebaikan"],
    correct: 1,
    exp: "Sihir melibatkan kerja sama dengan setan dan merupakan kekufuran/syirik besar yang membatalkan keislaman."
  },
  16: {
    q: "Apa hukum membenarkan ucapan dukun tentang hal ghaib di masa depan?",
    opts: ["Kufur terhadap apa yang diturunkan kepada Nabi Muhammad ﷺ", "Boleh asal tidak dipraktikkan", "Hanya dosa kecil", "Boleh jika terbukti benar sekali"],
    correct: 0,
    exp: "Rasulullah ﷺ bersabda bahwa siapa yang mendatangi dukun dan membenarkan ucapannya, ia telah kufur."
  },
  17: {
    q: "Apa yang dimaksud dengan At-Tathayyur?",
    opts: ["Bersyukur atas burung", "Merasa sial karena melihat sesuatu, hewan, atau waktu tertentu", "Berdoa di pagi hari", "Sihir pengasihan"],
    correct: 1,
    exp: "Tathayyur adalah anggapan sial terhadap sesuatu yang dilihat/didengar (yang tidak ada kaitannya secara syar'i/qadari), dan ini membatalkan tawakkal (termasuk kesyirikan)."
  },
  18: {
    q: "Hukum meyakini bahwa bintang mengatur hujan adalah?",
    opts: ["Syirik besar", "Bid'ah", "Mubah", "Ilmu sains"],
    correct: 0,
    exp: "Meyakini bintang-bintang memiliki kekuatan mengatur cuaca atau hujan adalah syirik besar dalam Tauhid Rububiyyah."
  },
  19: {
    q: "Apa hukum bersumpah dengan selain nama Allāh (misalnya: 'Demi Ka'bah' atau 'Demi Rasul')?",
    opts: ["Syirik (kecil) yang sangat dilarang", "Boleh untuk hal penting", "Hanya dimakruhkan", "Sunnah jika untuk memuliakan"],
    correct: 0,
    exp: "Nabi ﷺ melarang bersumpah selain atas nama Allāh dan mengategorikannya sebagai bentuk kesyirikan."
  },
  20: {
    q: "Apa yang dimaksud dengan Riya'?",
    opts: ["Mencuri diam-diam", "Memperindah ibadah agar dilihat/dipuji manusia", "Beribadah di malam hari", "Menyombongkan harta"],
    correct: 1,
    exp: "Riya' adalah syirik khafi (tersembunyi) yaitu melakukan amalan akhirat demi mendapatkan pujian makhluk."
  },
  21: {
    q: "Cinta ibadah yang paling tinggi harus diserahkan kepada siapa?",
    opts: ["Rasulullah ﷺ", "Allāh ﷻ saja", "Kedua orang tua", "Keluarga"],
    correct: 1,
    exp: "Mahabbah (cinta) yang mengandung unsur ibadah, ketundukan mutlak, dan pengagungan hanya boleh diserahkan kepada Allāh."
  },
  22: {
    q: "Khauf (rasa takut) ibadah, yakni takut tertimpa musibah ghaib, tidak boleh ditujukan kepada?",
    opts: ["Selain Allāh (misal: jin atau penghuni kubur)", "Binatang buas", "Api", "Penguasa yang dzalim"],
    correct: 0,
    exp: "Takut ibadah (takut sirr) yang disertai keyakinan ghaib harus ditujukan semata-mata kepada Allāh."
  },
  23: {
    q: "Ketaatan mutlak tanpa syarat hanya diberikan kepada?",
    opts: ["Ulama", "Pemimpin", "Allāh dan Rasul-Nya", "Orang tua"],
    correct: 2,
    exp: "Ketaatan kepada makhluk (ulama/pemimpin) harus terikat dengan ketaatan kepada Allāh; ketaatan mutlak hanya untuk Allāh dan Rasul-Nya."
  },
  24: {
    q: "Apa yang wajib dilakukan ketika mendapatkan kenikmatan dunia?",
    opts: ["Meyakininya semata-mata dari kemampuan diri", "Meyakininya berasal dari Allāh semata, lalu bersyukur", "Memamerkannya kepada orang miskin", "Menyembunyikannya sepenuhnya"],
    correct: 1,
    exp: "Menyandarkan seluruh kenikmatan hanya kepada Allāh adalah kewajiban tauhid. Kesombongan Qarun terjadi karena ia menyandarkannya pada ilmunya."
  },
  25: {
    q: "Hukum berhukum dengan selain hukum Allāh dengan meyakini hukum manusia lebih baik adalah?",
    opts: ["Dosa kecil", "Bid'ah", "Syirik besar/Kekufuran yang mengeluarkan dari Islam", "Makruh"],
    correct: 2,
    exp: "Barangsiapa meyakini hukum selain Allāh lebih baik atau setara dengan hukum Allāh, maka ia telah terjatuh dalam kufur besar."
  }
};

const hardcodedDalils = require('./hardcodedDalils.cjs');

let idCounter = 1;

sections.forEach((section) => {
  if (!section.includes('# LESSON ID:')) return;

  const lines = section.split('\n').map(l => l.trim());
  let lessonId, halaqahNum, title, url;
  
  let bodyLines = [];
  let dalils = [];
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Parse Header
    const headerMatch = line.match(/# LESSON ID: (\d+) - Halaqah (\d+) – (.+)/);
    if (headerMatch) {
      lessonId = parseInt(headerMatch[1]);
      halaqahNum = parseInt(headerMatch[2]);
      title = headerMatch[3].trim();
      continue;
    }
    
    // Parse URL
    if (line.startsWith('**URL:**')) {
      url = line.replace('**URL:**', '').trim();
      continue;
    }
    
    // Skip Silsilah/Audio metadata
    if (line.startsWith('Silsilah:')) {
      continue;
    }
    
    // Check for strip phrases
    let skip = false;
    for (const phrase of stripPhrases) {
      if (line.includes(phrase)) {
        skip = true;
        break;
      }
    }
    if (skip) continue;
    
    // Improved Dalil Parser
    if (isArabicOnly(line) && line.length > 5 && !line.includes('السّلام عليكم')) {
      let arabic = line;
      let translation = '';
      let source = '';
      
      let j = i + 1;
      while (j < lines.length && !lines[j]) j++;
      
      if (j < lines.length) {
        let transLine = lines[j];
        
        // Grab translation if it's the next line
        // A translation usually has quotes, or is a long indonesian sentence.
        if (transLine.startsWith('"') || transLine.startsWith('“') || transLine.length > 15) {
          translation = transLine.replace(/^["“]/, '').replace(/["”].*$/, '');
          
          // Match source inside the translation line
          const sourceMatch = transLine.match(/\((HR\..*?|Surah.*?|QS\..*?|H\.?R\..*?)\)/i);
          if (sourceMatch) {
            source = sourceMatch[1];
            translation = transLine.replace(/\(.+?\)/g, '').replace(/^["“]/, '').replace(/["”]/, '').trim();
          } else {
            // Check next line for source
            let k = j + 1;
            while (k < lines.length && !lines[k]) k++;
            if (k < lines.length && /^\((HR|Surah|QS).*\)/i.test(lines[k])) {
              source = lines[k].replace(/^\((.+)\)$/, '$1');
              j = k;
            }
          }
          
          if (!source) source = "Dalil"; // fallback
          
          dalils.push({
            id: `h${halaqahNum.toString().padStart(2, '0')}-d${dalils.length + 1}`,
            arabic,
            translation,
            source,
            type: source.toLowerCase().includes('surah') || source.toLowerCase().includes('qs') ? 'quran' : 'hadith'
          });
          
          i = j; // skip parsed lines
          continue;
        }
      }
    }
    
    if (line) {
      bodyLines.push(line);
    }
  }
  
  const body = bodyLines.join('\n\n');
  
  // Overwrite with hardcoded dalils to guarantee 100% accuracy
  if (hardcodedDalils[halaqahNum]) {
    dalils = [...hardcodedDalils[halaqahNum]];
  }
  
  // Re-assign dalil IDs properly
  dalils.forEach((d, idx) => {
    d.id = `h${halaqahNum.toString().padStart(2, '0')}-d${idx + 1}`;
  });
  
  // Hardcoded Summary and Takeaway
  const summaryData = hardcodedSummaries[halaqahNum] || { s: title, t: title };
  let summary = summaryData.s;
  let keyTakeaway = summaryData.t;
  
  const keywords = title.toLowerCase().split(' ').filter(w => w.length > 4);
  
  const quizData = hardcodedQuizzes[halaqahNum] || { q: "Apa makna dari " + title + "?", opts: ["A", "B", "C", "D"], correct: 0, exp: "Penjelasan halaqah." };
  
  const quiz = [{
    id: `h${halaqahNum.toString().padStart(2, '0')}-q1`,
    question: quizData.q,
    options: quizData.opts,
    correct: quizData.correct,
    explanation: quizData.exp
  }];
  
  lessons.push({
    id: idCounter++,
    lessonId,
    title,
    slug: `halaqah-${halaqahNum}`,
    url,
    summary,
    body,
    keywords,
    dalils,
    quiz,
    keyTakeaway
  });
});

const glossary = require('./hardcodedGlossary.cjs');

const outputData = `// src/lib/courses/tauhid.ts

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

export const lessons: Lesson[] = ${JSON.stringify(lessons, null, 2)};

export const glossary: GlossaryEntry[] = ${JSON.stringify(glossary, null, 2)};
`;

fs.writeFileSync(outputFile, outputData);
console.log('Successfully generated improved tauhid.ts!');

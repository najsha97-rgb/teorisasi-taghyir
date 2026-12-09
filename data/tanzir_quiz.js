(function () {
  'use strict';

  window.TANZIR_QUIZ_GROUPS = [
    { id: 'g1', chIds: [1, 2], short: 'Kulit & Mukadimah', title: 'Kulit Buku (Fajar Kebebasan) & Mukadimah: 9 Faktor Revolusi' },
    { id: 'g2', chIds: [3], short: 'Bab 1: Al-Silmiyyah', title: 'Bab 1: Logik Fikh Perubahan & Pendekatan Damai (Al-Silmiyyah)' },
    { id: 'g3', chIds: [4], short: 'Bab 2: Pemuda Penekan', title: 'Bab 2: Fenomena Pemuda Penekan (Revolusi Rakyat, Bukan Kudeta)' },
    { id: 'g4', chIds: [5], short: 'Bab 3: Syarat Empirikal', title: 'Bab 3: Syarat Empirikal, Super Inteligensi & Kuantum Kepimpinan' },
    { id: 'g5', chIds: [6], short: 'Bab 4: Gerak Perubahan', title: 'Bab 4: Pergerakan Kehidupan Adalah Perubahan' },
    { id: 'g6', chIds: [7], short: 'Bab 5: Generasi Muda', title: 'Bab 5: Mukjizat Generasi Muda & Pengalaman Gerakan Turki' },
    { id: 'g7', chIds: [8, 9], short: 'Bab 6 & Khatimah', title: 'Bab 6 (Rumusan & 13 Rukun) serta Khatimah' },
    { id: 'g8', chIds: [10, 11], short: 'Epilog & Peradaban', title: 'Epilog Penterjemah (2012 vs 2026) & Sumbangan PBI' }
  ];

  window.TANZIR_QUIZ = [
    // ===================== G1: KULIT & MUKADIMAH (14: 5s, 3m, 2mt, 2tf, 2f) =====================
    {
      groupId: 'g1', type: 'single', topic: 'Asal Usul Kitab Tanẓīr al-Taghyīr',
      q: 'Bagaimanakah lahirnya gagasan dan catatan asal kitab Tanẓīr al-Taghyīr oleh Syeikh Muhammad Ahmad al-Rasyid?',
      opts: [
        'Sebagai tesis akademik universiti Barat tentang sekularisme',
        'Daripada intipati syarahan panjang berjam-jam kepada puluhan pimpinan dakwah sejurus tumbangnya diktator Mesir demi memandu angkatan pemuda perubahan',
        'Sebagai manual pentadbiran tentera rasmi kerajaan',
        'Sebagai koleksi cerita fiksyen tanpa asas realiti lapangan'
      ],
      ans: 1,
      exp: 'Mukadimah menjelaskan karya ini lahir daripada syarahan strategik selepas kejatuhan diktator Mesir bagi membimbing pemuda dan pimpinan perubahan.'
    },
    {
      groupId: 'g1', type: 'single', topic: 'Fiqh Sunnatullah & Menolak Utopia',
      q: 'Mengapakah Mukadimah Tanẓīr al-Taghyīr menolak sikap "Utopia Kesempurnaan" dalam melihat perubahan sosial?',
      opts: [
        'Kerana umat Islam dilarang bercita-cita tinggi',
        'Kerana perubahan sosial berjalan mengikut sunnatullah yang bertahap; menuntut masyarakat sempurna seratus peratus sebelum bergerak hanya membekukan dakwah',
        'Kerana kesempurnaan akhlak tidak lagi dituntut dalam Islam',
        'Kerana golongan oportunis wajar dibiarkan menguasai gerakan'
      ],
      ans: 1,
      exp: 'Menunggu keadaan ideal tanpa kecacatan sebelum bertindak bercanggah dengan sunnatullah perubahan sosial yang berperingkat.'
    },
    {
      groupId: 'g1', type: 'single', topic: 'Retaknya Tembok Ketakutan & Mitos Kestabilan Palsu',
      q: 'Apakah fenomena yang diumpamakan oleh pengarang sebagai "Bibir Merdeka Berbisik: Runtuhnya Mitos Kestabilan Palsu" dalam Mukadimah?',
      opts: [
        'Keamanan sejati di bawah pemerintahan diktator tentera',
        'Keretakan tembok ketakutan dan pembohongan agensi perisikan apabila rakyat mula berani membisikkan penolakan terhadap kezaliman sehingga rejim terasing',
        'Keberhasilan propaganda media rasmi memadamkan fikrah Islam',
        'Kepuasan masyarakat terhadap rasuah dan kezaliman'
      ],
      ans: 1,
      exp: 'Kestabilan yang dibina atas ketakutan agensi perisikan hakikatnya rapuh dan runtuh apabila kesedaran merdeka lahir di jiwa umat.'
    },
    {
      groupId: 'g1', type: 'single', topic: 'Faktor 1: Akumulasi Maknawi & Modal Tarbiah',
      q: 'Mengapakah Syeikh al-Rasyid menepis mitos kononnya "gerakan dakwah sedang tidur" sebelum kebangkitan rakyat?',
      opts: [
        'Kerana rakyat sebenarnya dibentuk oleh kuasa asing secara mendadak',
        'Kerana kebangkitan itu lahir hasil akumulasi maknawi dan suntikan modal tarbiah usrah, risalah ilmu serta pembinaan murabbi selama berdekad-dekad menghadapi thaghut',
        'Kerana gerakan tidak pernah mengedar risalah tarbiah sebelumnya',
        'Kerana tarbiah tidak memberi kesan langsung kepada keberanian menolak kehinaan'
      ],
      ans: 1,
      exp: 'Faktor Pertama menegaskan kebangkitan bukanlah letusan kosong tanpa punca, melainkan buah tuaian modal tarbiah jangka panjang.'
    },
    {
      groupId: 'g1', type: 'single', topic: 'Menolak Takdir Keburukan dengan Takdir Kebaikan',
      q: 'Bagaimanakah tafsiran haraki terhadap prinsip "Menolak Takdir Keburukan dengan Takdir Kebaikan Rabbani" dalam Mukadimah?',
      opts: [
        'Pasrah menerima penindasan sebagai takdir kekal tanpa usaha islah',
        'Menggunakan ikhtiar amal dakwah, keimanan, dan perancangan sebagai sebab-sebab syar‘i yang diizinkan Allah untuk menolak takdir kezaliman dan kehinaan',
        'Menganggap takdir Allah tidak berkaitan dengan sejarah manusia',
        'Bertindak membuta tuli tanpa tawakal'
      ],
      ans: 1,
      exp: 'Sebagaimana kaedah Saidina Umar RA menghadapi wabak, kita beralih daripada takdir mudarat kepada takdir ikhtiar kebaikan Rabbani.'
    },
    {
      groupId: 'g1', type: 'multi', topic: 'Sembilan Faktor & Kematangan Syarat Objektif',
      q: 'Pilih prinsip-prinsip sahih yang dikemukakan dalam Kulit Epigraf dan Mukadimah Tanẓīr al-Taghyīr:',
      opts: [
        'Simbolisme Fajar Kebebasan menggandingkan keutuhan iman dengan patahnya belenggu ketakutan rejim diktator',
        'Menolak penguasaan golongan oportunis ketika peluang perubahan terbuka dengan mematangkan syarat objektif rakyat',
        'Peranan risalah tarbiah, siri usrah dan pembinaan murabbi menjadi modal maknawi berdekad-dekad di balik kebangkitan',
        'Gerakan perubahan digesa mengejar jalan pintas dengan menyerahkan kepimpinan kepada anasir perisikan rejim'
      ],
      ans: [0, 1, 2],
      exp: 'Epigraf dan Mukadimah menegaskan kematangan syarat objektif, modal tarbiah berdekad-dekad, dan kewaspadaan terhadap oportunis.'
    },
    {
      groupId: 'g1', type: 'multi', topic: 'Anatomi Keterasingan Rejim Diktator',
      q: 'Tandakan kenyataan yang BETUL mengenai keruntuhan kestabilan palsu dalam Mukadimah:',
      opts: [
        'Tembok ketakutan dan pembohongan agensi perisikan akhirnya retak oleh keberanian rakyat yang ikhlas',
        'Modal rohani keimanan menjadi benteng utama menghadapi penyesatan propaganda thaghut',
        'Pembinaan perubahan mesti memelihara fiqh sunnatullah tanpa terjebak khayalan utopia',
        'Kestabilan yang dibina di atas penindasan bersifat abadi dan tidak pernah goyah'
      ],
      ans: [0, 1, 2],
      exp: 'Sejarah membuktikan kestabilan paksaan thaghut retak apabila modal rohani dan keberanian umat bersatu.'
    },
    {
      groupId: 'g1', type: 'multi', topic: 'Asas Gerak Kerja Tarbiah Pembebasan',
      q: 'Pilih peranan sebenar rangkaian tarbiah sebagaimana dirakamkan dalam Mukadimah:',
      opts: [
        'Menghasilkan kader yang berani menolak kehinaan dan kebatilan',
        'Menyuntik modal maknawi melalui pengisian usrah serta pembacaan kitab fikrah haraki',
        'Menggembleng kepimpinan murabbi di segenap peringkat masyarakat',
        'Mendidik ahli agar selesa dengan kezaliman penguasa'
      ],
      ans: [0, 1, 2],
      exp: 'Pendidikan tarbiah menyemai maruah merdeka, kekuatan ilmu dan daya juang menghadapi thaghut.'
    },
    {
      groupId: 'g1', type: 'match', topic: 'Padanan Tema Epigraf & Mukadimah',
      q: 'Padankan konsep dalam Kulit & Mukadimah (Kolum A) dengan penjelasannya (Kolum B):',
      pairs: [
        { a: 'Fajar Kebebasan (Epigraf)', b: 'Simbolisme terbitnya harapan Islam mengakhiri malam panjang kezaliman' },
        { a: 'Akumulasi Maknawi', b: 'Modal tarbiah berdekad-dekad yang mematangkan keberanian umat' },
        { a: 'Menolak Utopia', b: 'Mengakui perubahan sosial berlaku bertahap menurut sunnatullah' },
        { a: 'Keterasingan Diktator', b: 'Runtuhnya mitos kestabilan palsu rejim apabila rakyat sedar' }
      ],
      exp: 'Mukadimah meletakkan diagnosis tajam mengapa sesuatu kebangkitan berlaku secara alami mengikut hukum sunnatullah.'
    },
    {
      groupId: 'g1', type: 'match', topic: 'Padanan Prinsip Ikhtiar & Syarat Objektif',
      q: 'Padankan istilah Mukadimah (Kolum A) dengan pendirian harakinya (Kolum B):',
      pairs: [
        { a: 'Fiqh Sunnatullah', b: 'Ijtihad memahami hukum sebab-akibat sejarah dan perubahan sosial' },
        { a: 'Modal Rohani', b: 'Kekuatan iman menangkis tipu daya dan ugutan rejim thaghut' },
        { a: 'Menolak Oportunis', b: 'Menjaga revolusi daripada dirampas oleh penunggang tanpa prinsip' },
        { a: 'Bibir Merdeka Berbisik', b: 'Detik awal pecahnya tembok ketakutan di tengah masyarakat' }
      ],
      exp: 'Gabungan analisis sejarah dan keteguhan rohani memandu pemuda perubahan di medan realiti.'
    },
    {
      groupId: 'g1', type: 'tf', topic: 'Peranan Usrah Dalam Kebangkitan Ummah',
      q: 'Mukadimah Tanẓīr al-Taghyīr menjelaskan bahawa kejayaan kebangkitan rakyat turut dipacu oleh suntikan modal tarbiah melalui siri usrah, risalah ilmu, dan pembinaan murabbi sepanjang dekad sebelumnya.',
      ans: true,
      exp: 'Benar! Tarbiah jangka panjang membina akar maknawi keberanian yang tidak mudah dipatahkan.'
    },
    {
      groupId: 'g1', type: 'tf', topic: 'Kestabilan Palsu Agensi Perisikan',
      q: 'Pengarang berpendapat bahawa propaganda dan kawalan agensi perisikan diktator berjaya menundukkan hati rakyat buat selama-lamanya tanpa pernah mengalami keretakan.',
      ans: false,
      exp: 'Salah! Mitos kestabilan palsu thaghut terbukti retak dan runtuh sebaik sahaja kesedaran serta keberanian massa memuncak.'
    },
    {
      groupId: 'g1', type: 'fill', topic: 'Lengkapkan Asal-Usul & Sunnatullah Mukadimah',
      q: 'Lengkapkan fakta asas Mukadimah Tanẓīr al-Taghyīr:',
      parts: [
        'Isi kitab ini berpunca daripada syarahan kepada puluhan pimpinan dakwah sejurus tumbangnya [0] Mesir; sambil mengingatkan bahawa perubahan sosial mengikut [1] sejarah dan menolak khayalan utopia kesempurnaan.'
      ],
      blanks: [
        { opts: ['diktator', 'mufti', 'ulama'], ans: 0 },
        { opts: ['sunnatullah', 'kehendak tentera asing', 'nasib rambang'], ans: 0 }
      ],
      exp: 'Kitab ini merumus sunnatullah perubahan politik berpandukan pengalaman kejatuhan diktator.'
    },
    {
      groupId: 'g1', type: 'fill', topic: 'Lengkapkan Modal Tarbiah Mukadimah',
      q: 'Isikan tempat kosong bagi faktor pencetus kebangkitan:',
      parts: [
        'Untuk menolak takdir kehinaan dengan takdir kebaikan Rabbani, gerakan membina [0] maknawi melalui pengisian risalah tarbiah dan pembinaan [1] ummah berdekad-dekad lamanya.'
      ],
      blanks: [
        { opts: ['akumulasi', 'penghapusan', 'perpecahan'], ans: 0 },
        { opts: ['murabbi', 'diktator', 'oportunis'], ans: 0 }
      ],
      exp: 'Akumulasi maknawi tarbiah dan barisan murabbi menjadi pasak perubahan.'
    },

    // ===================== G2: BAB 1 LOGIK FIKH PERUBAHAN (12: 5s, 2m, 2mt, 1tf, 2f) =====================
    {
      groupId: 'g2', type: 'single', topic: 'Konsep "Tawanan Syariat" (Asrā al-Syar‘)',
      q: 'Apakah ciri pertama paling penting yang membezakan teori perubahan Islam menurut pembukaan Bab 1 ("Asrā al-Syar‘")?',
      opts: [
        'Tindakan politik bebas melakukan apa sahaja demi menjatuhkan lawan tanpa batas syarak',
        'Pendakwah ialah "tawanan syariat" yang segala langkah politik dan revolusinya dikawal rapi oleh kriteria halal-haram, kaedah iman, dan tuntutan tauhid',
        'Ijtihad hukum fiqh ditutup terus dalam urusan siasah',
        'Pendekatan ganas diutamakan sebelum sebarang seruan damai'
      ],
      ans: 1,
      exp: 'Gelaran "Tawanan Syariat" (Asrā al-Syar‘) menegaskan disiplin halal-haram sebagai paksi mutlak kepada segala tindakan perubahan politik.'
    },
    {
      groupId: 'g2', type: 'single', topic: 'Keutamaan Perubahan Damai (Al-Silmiyyah)',
      q: 'Apakah pendirian Bab 1 serta ketetapan al-Mursyid Umar al-Tilmisani mengenai pendekatan perubahan damai (al-Silmiyyah)?',
      opts: [
        'Pendekatan damai hanyalah tanda kelemahan iman yang hina',
        'Perubahan damai (al-Silmiyyah) dengan akal berwasatiah, kekuatan media dan tekanan massa aman merupakan pilihan utama untuk memelihara darah umat serta kestabilan dakwah',
        'Revolusi tidak sah tanpa pertempuran senjata berdarah',
        'Umar al-Tilmisani melarang sebarang teguran terhadap kezaliman'
      ],
      ans: 1,
      exp: 'Bab 1 menghuraikan hikmah al-Silmiyyah (Revolusi Putih): memaksimakan tekanan kesedaran massa dan media tanpa mengheret rakyat ke kancah pertumpahan darah sia-sia.'
    },
    {
      groupId: 'g2', type: 'single', topic: 'Tiga Tangga Kekuatan Imam Hasan al-Banna',
      q: 'Apakah urutan "Tiga Tangga Kekuatan" yang digariskan Imam Hasan al-Banna dan dibahaskan dalam Bab 1?',
      opts: [
        'Wang, senjata dan media asing',
        'Kekuatan Aqidah & Iman → Kekuatan Ukhuwah & Kesatuan → Kekuatan Kesiapsiagaan Tangan & Jasmani (Quwwat al-Silāḥ / al-‘Amal)',
        'Parti, demonstrasi dan kudeta',
        'Retorik pidato semata-mata'
      ],
      ans: 1,
      exp: 'Hasan al-Banna meletakkan aqidah dan ukhuwah mendahului kekuatan fizikal agar tindakan tidak tersasar daripada jalan dakwah.'
    },
    {
      groupId: 'g2', type: 'single', topic: 'Dua Syarat Penentuan Kuasa (Al-Ḥasm) & Tragedi Abu Salim',
      q: 'Mengapakah Bab 1 menyebut "Tragedi Penjara Abu Salim" dan "Dua Syarat Penentuan Kuasa (al-Ḥasm)"?',
      opts: [
        'Untuk menyarankan pemberontakan tanpa pertimbangan nisbah kekuatan dan akibatnya',
        'Sebagai peringatan agar gerakan tidak terperangkap dalam pertempuran bersenjata tanpa syarat syarak dan kesediaan imbangan kuasa yang terjamin demi mengelakkan pembantaian umat',
        'Untuk memuji pengawal penjara yang zalim',
        'Kerana peristiwa itu tidak memberi sebarang ibrah fiqh'
      ],
      ans: 1,
      exp: 'Penggunaan kekerasan tanpa neraca syarat syar‘i al-ḥasm mendedahkan umat kepada tragedi berdarah.'
    },
    {
      groupId: 'g2', type: 'single', topic: 'Kuasa Revolusi Putih: Media Satelit & Siber',
      q: 'Apakah kekuatan baharu yang menjadikan pendekatan damai (Revolusi Putih) sangat berbisa pada zaman moden mengikut Bab 1?',
      opts: [
        'Penutupan semua rangkaian maklumat',
        'Media satelit, dunia siber, kekuatan bahasa balaghah dakwah dan himpunan tekanan massa aman yang melumpuhkan propaganda thaghut',
        'Monopoli surat khabar oleh rejim',
        'Penolakan terhadap semua saluran komunikasi moden'
      ],
      ans: 1,
      exp: 'Tekanan awam secara aman diperkasakan oleh siaran satelit, rangkaian digital dan kefasihan hujah dakwah.'
    },
    {
      groupId: 'g2', type: 'multi', topic: 'Disiplin Syarak & Tokoh Pemikiran Bab 1',
      q: 'Pilih maklumat yang BETUL daripada perbincangan Bab 1 Tanẓīr al-Taghyīr:',
      opts: [
        'Menjelaskan pegangan mazhab salaf dalam menghadapi diktator berserta wasilah hikmah',
        'Membahas ketetapan Imam Hasan al-Banna, Sayyid Qutb, analisis Prof. Ja‘far Sheikh Idris, dan kearifan Umar al-Tilmisani',
        'Menghuraikan hakikat senjata El Alamein, Pegawai Bebas dan tamsil "Kuku Singa di Jambatan Qasr al-Nil"',
        'Mengkafirkan seluruh pemimpin gerakan Islam yang memilih jalan damai'
      ],
      ans: [0, 1, 2],
      exp: 'Bab 1 menimbang pandangan kesemua tokoh haraki dan sejarah Mesir secara jujur dan matang demi menetapkan wasatiah syarak.'
    },
    {
      groupId: 'g2', type: 'multi', topic: 'Ciri Revolusi Damai Berdisiplin (Al-Silmiyyah)',
      q: 'Tandakan asas-asas Logik Fikh Perubahan dalam Bab 1:',
      opts: [
        'Menjadikan kriteria halal dan haram sebagai pengawal mutlak politik',
        'Menggunakan akal merdeka berwasatiah serta kesabaran dakwah yang panjang',
        'Menggembleng kuasa bahasa dakwah yang fasih dan tekanan massa aman',
        'Melakukan keganasan semberono sebelum hujah disampaikan kepada umat'
      ],
      ans: [0, 1, 2],
      exp: 'Perubahan berwibawa bergerak atas kawalan syarak, kejelikatan hujah, dan kesatuan aman rakyat.'
    },
    {
      groupId: 'g2', type: 'match', topic: 'Padanan Istilah Fikh Perubahan Bab 1',
      q: 'Padankan istilah dalam Bab 1 (Kolum A) dengan penjelasannya (Kolum B):',
      pairs: [
        { a: 'Asrā al-Syar‘ (Tawanan Syariat)', b: 'Disiplin gerakan politik yang terikat ketat kepada halal dan haram' },
        { a: 'Al-Silmiyyah / Revolusi Putih', b: 'Perubahan melalui tekanan massa aman, siber dan kekuatan bahasa' },
        { a: 'Tangga Kekuatan Al-Banna', b: 'Susunan Aqidah → Ukhuwah → Kesiapsiagaan amal' },
        { a: 'Tamsil Kuku Singa (Qasr al-Nil)', b: 'Kekuatan siap siaga berdisiplin sebagai benteng wibawa dakwah' }
      ],
      exp: 'Fikh perubahan menyatukan kawalan syarak dengan kecerdikan memahami neraca kuasa.'
    },
    {
      groupId: 'g2', type: 'match', topic: 'Padanan Iktibar Tokoh & Sejarah Bab 1',
      q: 'Padankan rujukan sejarah dan tokoh Bab 1 (Kolum A) dengan pengajarannya (Kolum B):',
      pairs: [
        { a: 'Umar al-Tilmisani', b: 'Mengutamakan pendekatan damai dan kesabaran panjang tarbiah' },
        { a: 'Tragedi Penjara Abu Salim', b: 'Peringatan bahaya langkah tanpa memenuhi syarat al-ḥasm syar‘i' },
        { a: 'Momokan Ketakutan Firaun', b: 'Penolakan hujah syaitan yang melemahkan keberanian menentang kezaliman' },
        { a: 'Prof. Ja‘far Sheikh Idris', b: 'Analisis kritis memperhalus kaedah ijtihad politik Islam' }
      ],
      exp: 'Analisis sejarah menolong gerakan memilih kaedah yang menjaga nyawa dan maslahah umat.'
    },
    {
      groupId: 'g2', type: 'tf', topic: 'Kedudukan Kekuatan Fizikal Menurut Hasan al-Banna',
      q: 'Dalam susunan Tiga Tangga Kekuatan Imam Hasan al-Banna (Bab 1), kekuatan kesiapsiagaan fizikal ditempatkan di tangga paling atas terlebih dahulu sebelum membina kekuatan akidah dan ukhuwah.',
      ans: false,
      exp: 'Salah! Akidah & iman serta ukhuwah & kesatuan wajib dibina terlebih dahulu sebelum melangkah ke tangga kesiapsiagaan fizikal.'
    },
    {
      groupId: 'g2', type: 'fill', topic: 'Lengkapkan Asrā al-Syar‘ & Silmiyyah Bab 1',
      q: 'Lengkapkan asas Bab 1 Logik Fikh Perubahan:',
      parts: [
        'Ciri utama teori perubahan Islam ialah pendakwah menjadi [0] syariat yang patuh kepada neraca halal-haram; dan mengutamakan jalan perubahan [1] (al-Silmiyyah) dengan tekanan massa aman serta media moden.'
      ],
      blanks: [
        { opts: ['tawanan (asrā)', 'penentang', 'pelanggar'], ans: 0 },
        { opts: ['damai', 'berdarah', 'terburu-buru'], ans: 0 }
      ],
      exp: 'Asrā al-Syar‘ dan keutamaan pendekatan damai al-Silmiyyah adalah tunjang Bab 1.'
    },
    {
      groupId: 'g2', type: 'fill', topic: 'Lengkapkan Tiga Tangga & Syarat Al-Ḥasm',
      q: 'Isikan tempat kosong bagi Bab 1:',
      parts: [
        'Dalam tangga kekuatan Hasan al-Banna, asas pertama ialah kekuatan [0] dan diikuti kekuatan ukhuwah; manakala sebarang tindakan penentuan kuasa ([1]) mesti memenuhi syarat syarak serta perhitungan kesan ke atas nyawa umat.'
      ],
      blanks: [
        { opts: ['akidah dan iman', 'wang ringgit', 'senjata api'], ans: 0 },
        { opts: ['al-ḥasm', 'al-futūr', 'talfīq'], ans: 0 }
      ],
      exp: 'Kekuatan akidah menjadi asas tangga pertama dan syarat al-ḥasm mengawal ketepatan keputusan politik.'
    },

    // ===================== G3: BAB 2 FENOMENA PEMUDA PENEKAN (10: 4s, 2m, 1mt, 1tf, 2f) =====================
    {
      groupId: 'g3', type: 'single', topic: 'Revolusi Rakyat vs Kudeta Tentera',
      q: 'Apakah tesis utama Bab 2 ("Fenomena Pemuda Penekan: Revolusi Rakyat, Bukan Kudeta Tentera")?',
      opts: [
        'Kudeta tentera adalah satu-satunya jalan perubahan yang diiktiraf',
        'Perubahan tulen terhasil apabila fenomena pemuda bertindak selaku penekan yang menggerakkan kebangkitan kesedaran massa rakyat ("Jisim Kritikal") sehingga menumbangkan keangkuhan kereta kebal tanpa kudeta',
        'Pemuda tidak patut berinteraksi dengan masyarakat luar organisasi',
        'Organisasi dakwah mesti menunggu parti asing menggerakkan rakyat'
      ],
      ans: 1,
      exp: 'Jisim kritikal tekanan massa rakyat jauh lebih kuat daripada kudeta ketenteraan kerana ia berteraskan kesedaran seluruh masyarakat.'
    },
    {
      groupId: 'g3', type: 'single', topic: 'Al-Walā’ vs Bai‘ah Kaku (Gagasan Ṣinā‘at al-Ḥayāh)',
      q: 'Mengapakah Bab 2 membawakan semula gagasan Ṣinā‘at al-Ḥayāh tentang "Al-Walā’ vs Ketaatan & Bai‘ah Kaku"?',
      opts: [
        'Untuk memansuhkan komitmen kader teras',
        'Untuk mengkritik "bidaah organisasi" yang hanya menutup ruang pada ahli berbaiah sempit dan melumpuhkan keupayaan memimpin puluhan juta kesetiaan (al-walā’) rakyat terbanyak',
        'Agar tiada peraturan langsung dalam persatuan',
        'Supaya masyarakat awam dipaksa mengambil baiah kader penuh'
      ],
      ans: 1,
      exp: 'Al-Walā’ massa membuka dada gerakan merangkul berjuta-juta rakyat menyokong kebenaran melampaui sempadan struktur sempit.'
    },
    {
      groupId: 'g3', type: 'single', topic: 'Fiqh Martabat Syahid Pelaku Dosa di Medan Rakyat',
      q: 'Bagaimanakah Bab 2 menangani persoalan kedudukan syarak bagi rakyat biasa atau pemuda belum sempurna amalannya yang terkorban membela keadilan dalam kebangkitan massa ("Fiqh Martabat Syahid Pelaku Dosa")?',
      opts: [
        'Menghukum mereka sebagai ahli neraka tanpa rahmat',
        'Memandang dengan fiqh rahmat bahawa pengorbanan membela kebenaran menolak kezaliman mempunyai martabat mulia di sisi Allah tanpa menuntut kesempurnaan mutlak sebelum berjihad',
        'Menganggap kezaliman penguasa tidak boleh dibantah selagi belum hafal al-Quran',
        'Melarang golongan awam daripada menyertai tuntutan keadilan'
      ],
      ans: 1,
      exp: 'Rahmat fiqh dakwah membezakan dosa peribadi dengan keikhlasan membela kebenaran dan membantah kezaliman demi umat.'
    },
    {
      groupId: 'g3', type: 'single', topic: 'Kewaspadaan Helah CIA & Dua Sebab Pemuda Mendahului Organisasi',
      q: 'Dalam analisis Bab 2 mengenai "Dua Sebab Pemuda Mendahului Organisasi & Kewaspadaan Helah CIA", apakah tugas kepimpinan dan organisasi di belakang tabir?',
      opts: [
        'Berlepas tangan apabila pemuda bangkit menuntut perubahan',
        'Menyedari keghairahan suci pemuda serta kelincahan media mereka mendahului birokrasi organisasi, lalu segera memandu strategi dan menjaga keselamatan umat daripada helah perisikan asing (CIA)',
        'Memusuhi anak muda supaya mereka kembali pasif',
        'Membiarkan demonstrasi tanpa pengawasan bijaksana'
      ],
      ans: 1,
      exp: 'Organisasi bertindak membimbing, membekal fikrah dan mengawal arah di belakang tabir agar tenaga pemuda tidak dimanipulasi kuasa asing.'
    },
    {
      groupId: 'g3', type: 'multi', topic: 'Mutiara & Belerang Merah (Fiqh Al-Walā’) serta Jisim Kritikal',
      q: 'Pilih konsep-konsep penting yang dihuraikan dalam Bab 2 Tanẓīr al-Taghyīr:',
      opts: [
        'Konsep "Jisim Kritikal Fizik" diaplikasikan kepada tekanan pemuda dan massa rakyat untuk melumpuhkan kereta kebal diktator',
        'Menentang "bidaah organisasi" sempit yang gagal memimpin tenaga massa terbuka',
        'Syair Fiqh al-Walā’ ("Mutiara & Belerang Merah") menzahirkan nilai langka para penggerak kesetiaan umat',
        'Menyeru pihak tentera melaksanakan rampasan kuasa rahsia menggantikan suara rakyat'
      ],
      ans: [0, 1, 2],
      exp: 'Bab 2 jelas menolak kudeta tentera dan membangunkan konsep jisim kritikal rakyat serta keluasan fiqh al-walā’.'
    },
    {
      groupId: 'g3', type: 'multi', topic: 'Peranan Organisasi di Belakang Tabir',
      q: 'Tandakan peranan organisasi dakwah tatkala gelombang pemuda perubahan bergerak di medan:',
      opts: [
        'Membuat keputusan berani mendampingi dan memimpin aspirasi perubahan rakyat',
        'Menyediakan bekalan fikrah, media berkesan dan perlindungan strategi di belakang tabir',
        'Berwaspada terhadap cubaan rampasan kuasa atau manipulasi perisikan asing seperti CIA',
        'Membekukan seluruh struktur tarbiah semata-mata kerana pemuda cepat bertindak'
      ],
      ans: [0, 1, 2],
      exp: 'Organisasi menyatukan kecergasan pemuda di hadapan dengan kebijaksanaan pengurusan di belakang tabir.'
    },
    {
      groupId: 'g3', type: 'match', topic: 'Padanan Konsep Bab 2 (Pemuda Penekan)',
      q: 'Padankan konsep Bab 2 (Kolum A) dengan penjelasannya (Kolum B):',
      pairs: [
        { a: 'Jisim Kritikal Fizik', b: 'Titik ambang kesedaran massa cukup padat untuk mencetuskan perubahan' },
        { a: 'Bidaah Organisasi', b: 'Sikap sempit menutup gerakan daripada meraih kesetiaan (al-walā’) awam' },
        { a: 'Belerang Merah (al-Kibrīt al-Aḥmar)', b: 'Kader berkualiti tinggi yang langka nilai keikhlasan serta kepimpinannya' },
        { a: 'Revolusi Rakyat', b: 'Gerakan massa aman rakyat menewaskan keangkuhan kuasa bersenjata' }
      ],
      exp: 'Konsep-konsep Bab 2 mengimbangi realiti gerakan rakyat terbanyak dengan kualiti kader pelopor.'
    },
    {
      groupId: 'g3', type: 'tf', topic: 'Kudeta Tentera vs Kuasa Massa Rakyat',
      q: 'Menurut Bab 2 Tanẓīr al-Taghyīr, merampas kuasa melalui kudeta tentera yang terpisah daripada rakyat merupakan model perubahan yang dianjurkan oleh teori politik Islam.',
      ans: false,
      exp: 'Salah! Bab 2 secara terang berjudul "Revolusi Rakyat, Bukan Kudeta Tentera", kerana perubahan melalui kudeta tidak membina asas kesedaran ummah.'
    },
    {
      groupId: 'g3', type: 'fill', topic: 'Lengkapkan Jisim Kritikal & Al-Walā’ Bab 2',
      q: 'Lengkapkan konsep utama Bab 2:',
      parts: [
        'Mengambil tamsil fizik, perubahan berlaku apabila fenomena pemuda mencapai tahap [0] untuk menggerakkan kebangkitan rakyat (bukan [1] tentera), sambil membebaskan dakwah daripada bai‘ah kaku menuju al-walā’ massa.'
      ],
      blanks: [
        { opts: ['jisim kritikal', 'kekosongan vakum', 'kemalasan'], ans: 0 },
        { opts: ['kudeta', 'pemilihan', 'musyawarah'], ans: 0 }
      ],
      exp: 'Jisim kritikal tekanan rakyat dan penolakan kudeta tentera ialah teras Bab 2.'
    },
    {
      groupId: 'g3', type: 'fill', topic: 'Lengkapkan Kepimpinan Massa & Kewaspadaan Bab 2',
      q: 'Isikan tempat kosong bagi peranan organisasi dalam Bab 2:',
      parts: [
        'Apabila gelombang pemuda mendahului birokrasi rasmi, organisasi mesti berani membuat keputusan memimpin dari [0] dan sentiasa berwaspada menangkis helah campur tangan perisikan asing seperti [1].'
      ],
      blanks: [
        { opts: ['belakang tabir', 'luar negara tanpa usaha', 'bilik terkunci'], ans: 0 },
        { opts: ['CIA', 'perpustakaan awam', 'kesatuan pelajar'], ans: 0 }
      ],
      exp: 'Kebijaksanaan memimpin dari belakang tabir melindungi pergerakan pemuda daripada manipulasi.'
    },

    // ===================== G4: BAB 3 SYARAT EMPIRIKAL & POSITIF (12: 5s, 2m, 2mt, 1tf, 2f) =====================
    {
      groupId: 'g4', type: 'single', topic: 'Menumpaskan Mitos Majoriti & Al-Tawthīq wal-Ta‘dīl',
      q: 'Apakah yang dimaksudkan dengan "Formula Matematik Perubahan" dan penapisan "Al-Tawthīq wal-Ta‘dīl" pada pembukaan Bab 3?',
      opts: [
        'Menunggu semua penduduk mencapai 100% ahli berdaftar sebelum berjuang',
        'Menumpaskan mitos keperluan majoriti penuh kerana bancian 1/10 rakyat berkualiti (ditapis rapi al-tawthīq wal-ta‘dīl serta kedalaman ma‘rifah rohani) sudah cukup menggerakkan gelombang perubahan',
        'Menerima semua penyusup perisikan tanpa pemeriksaan amanah',
        'Mengharamkan ilmu matematik dan perangkaan'
      ],
      ans: 1,
      exp: 'Kemenangan tidak menunggu 100% rakyat menjadi ahli; kelompok teras bermutu tinggi yang melepasi tapisan akhlak amanah menjadi pencetus utama.'
    },
    {
      groupId: 'g4', type: 'single', topic: 'Sinergi Media Berkembar & Kisah Fatima Muhajiri',
      q: 'Mengapakah Bab 3 memaparkan "Sinergi Media Berkembar" (Satelit + Telefon Pintar) serta kisah inspirasi Fatima Muhajiri?',
      opts: [
        'Untuk menyuruh wanita berhenti menyertai dunia sains moden',
        'Untuk menggesa pemerkasaan peranan wanita Muslimah dalam ilmu sains canggih termasuk fizik kuantum dan industri mikrocip demi memacu media dan teknologi dakwah',
        'Untuk melarang penggunaan telefon pintar dalam kalangan belia',
        'Kerana media satelit sudah tidak lagi berpengaruh'
      ],
      ans: 1,
      exp: 'Wanita beriman berilmu tinggi dalam bidang kuantum dan media digital menyumbang kekuatan strategik yang besar kepada tamadun.'
    },
    {
      groupId: 'g4', type: 'single', topic: 'Analogi Supercomputer, Max Planck & Lebah Madu',
      q: 'Apakah maksud "Super Inteligensi Jamaah" melalui analogi Supercomputer dan Etika Koloni Lebah Madu dalam Bab 3?',
      opts: [
        'Setiap kader bekerja secara individu berlagak pintar seperti ego pemilik komputer riba di dataran',
        'Menyatukan kecerdasan ramai pakar yang rendah hati bekerjasama dalam rangkaian kolektif (umpama pemprosesan selari Supercomputer dan lebah madu), bukan ego kepintaran individu',
        'Menggantikan al-Quran dengan algoritma mesin sepenuhnya',
        'Menggalakkan perseteruan antara cabang kepakaran'
      ],
      ans: 1,
      exp: 'Sebagaimana koloni lebah madu menghasilkan madu dengan kerjasama berdisiplin tanpa menonjolkan diri, pakatan akal jamaah melahirkan super inteligensi.'
    },
    {
      groupId: 'g4', type: 'single', topic: 'Kuasa Rakyat Marhaen (Al-Ghawghā’) & Disiplin Industri',
      q: 'Bagaimana Bab 3 menilai potensi "Kuasa Rakyat Marhaen" (al-Ghawghā’) di samping sektor industri moden?',
      opts: [
        'Menghina pekerja buruh biasa sebagai golongan tidak berguna',
        'Menyedari ombak tekanan massa kaum marhaen boleh membantu menumbangkan kezaliman apabila disantuni, sementara sektor industri melatih kader dengan disiplin ketepatan',
        'Menyerahkan kepimpinan fikrah kepada rusuhan liar tanpa bimbingan',
        'Menjauhkan pendakwah daripada kilang dan kawasan buruh'
      ],
      ans: 1,
      exp: 'Ombak suara rakyat biasa yang disantuni berhikmah berserta disiplin industri membekalkan kekuatan nyata perubahan.'
    },
    {
      groupId: 'g4', type: 'single', topic: 'Tiga Pilar Fiqh Haraki (Uṣūl al-Iftā’) & Al-Qaradawi',
      q: 'Siapakah tokoh ulama terkemuka yang disebut payung keilmuannya sebagai Pilar Ketiga (Fuqaha Haraki di Medan) pada Bab 3?',
      opts: [
        'Aristotle',
        'Al-‘Allāmah Dr. Yusuf al-Qaradawi bersama pengaruh manhaj Uṣūl al-Iftā’ dalam membekali fuqaha menghadapi krisis perubahan',
        'Niccolò Machiavelli',
        'Karl Marx'
      ],
      ans: 1,
      exp: 'Bab 3 mengangkat wibawa Dr. Yusuf al-Qaradawi dan manhaj Uṣūl al-Iftā’ dalam memandu hukum fiqh perubahan realiti.'
    },
    {
      groupId: 'g4', type: 'multi', topic: 'Formula Max Planck, Media & Lebah Madu (Bab 3)',
      q: 'Pilih gabungan pengajaran daripada Bab 3 (Syarat Empirikal & Fenomena Positif):',
      opts: [
        'Mengaplikasikan pakatan akal (Super Inteligensi) dan menepis ego individu "komputer riba"',
        'Mengambil ibrah formula Max Planck serta peralihan fikrah daripada geometri ringkas kepada fizik kuantum',
        'Mengamalkan etika kerja kolektif koloni lebah madu mengatasi kepartian sempit',
        'Mempertahankan kejumudan menolak pemerkasaan wanita dalam sains dan teknologi'
      ],
      ans: [0, 1, 2],
      exp: 'Bab 3 menyatukan sains kuantum, media satelit-telefon pintar, pemerkasaan wanita berilmu dan budaya syura kolektif.'
    },
    {
      groupId: 'g4', type: 'multi', topic: 'Peluasan Seni Gerak Kerja Dakwah (Petikan Bab 3)',
      q: 'Berdasarkan kata pembuka Bab 3 oleh Syeikh al-Rasyid, gerak kerja dakwah tidak terhad kepada mengumpul ahli baharu sahaja tetapi merangkumi:',
      opts: [
        'Seni kepelbagaian kaedah, pintu masuk, jalan keluar dan manuver',
        'Strategi menjalinkan pakatan dengan sekutu serta mengasingkan lawan',
        'Menyedari kemenangan turut tertegak dengan sumbangan sekutu dan keberkesanan meneutralkan penentang',
        'Memusuhi seluruh masyarakat luar yang belum berbaiah penuh'
      ],
      ans: [0, 1, 2],
      exp: 'Dakwah yang matang pandai berunding, bersekutu dan meneutralkan ancaman lawan.'
    },
    {
      groupId: 'g4', type: 'match', topic: 'Padanan Konsep Bab 3 (Empirikal & Kuantum)',
      q: 'Padankan konsep dalam Bab 3 (Kolum A) dengan maksudnya (Kolum B):',
      pairs: [
        { a: 'Al-Tawthīq wal-Ta‘dīl', b: 'Penapisan ketat integriti amanah pimpinan di belakang tabir' },
        { a: 'Analogi Supercomputer', b: 'Pakatan kolektif akal pakar yang menewaskan ego pintar individu' },
        { a: 'Koloni Lebah Madu', b: 'Etika kerja berdisiplin menghasil manfaat tanpa kepartian sempit' },
        { a: 'Al-Ghawghā’ (Rakyat Marhaen)', b: 'Ombak tekanan massa kaum buruh/rakyat dalam menentang kezaliman' }
      ],
      exp: 'Konsep-konsep ini memadukan ketelitian penapisan dalaman dengan ketangkasan menggembleng sokongan luar.'
    },
    {
      groupId: 'g4', type: 'match', topic: 'Padanan Pilar Teknologi & Fiqh Bab 3',
      q: 'Padankan simbol Bab 3 (Kolum A) dengan perinciannya (Kolum B):',
      pairs: [
        { a: 'Media Berkembar', b: 'Gabungan siaran satelit dan telefon pintar mencetus kesedaran' },
        { a: 'Fatima Muhajiri', b: 'Inspirasi penglibatan cemerlang wanita dalam fizik kuantum & mikrocip' },
        { a: 'Disiplin Sektor Industri', b: 'Latihan ketepatan masa dan sistem pengeluaran moden buat kader' },
        { a: 'Pilar Fuqaha Haraki', b: 'Panduan Uṣūl al-Iftā’ dan Dr. Yusuf al-Qaradawi merungkai hukum krisis' }
      ],
      exp: 'Sinergi media, sains wanita, industri dan fiqh maqasid memperkukuh kelengkapan umat.'
    },
    {
      groupId: 'g4', type: 'tf', topic: 'Sumbangan Sekutu & Meneutralkan Lawan',
      q: 'Petikan pembuka Bab 3 menegaskan bahawa pencapaian matlamat Islam turut dibantu oleh kebijaksanaan menjalin pakatan bersama sekutu dan keupayaan meneutralkan pihak lawan — bukan semata-mata kerja anggota organisasi.',
      ans: true,
      exp: 'Benar! Seni manuver dan pakatan strategik mengurangkan jumlah musuh dan meluaskan sokongan kepada Islam.'
    },
    {
      groupId: 'g4', type: 'fill', topic: 'Lengkapkan Penapisan & Super Inteligensi Bab 3',
      q: 'Lengkapkan gagasan teras Bab 3:',
      parts: [
        'Di samping menapis pimpinan belakang tabir secara ketat melalui kaedah [0] (al-tawthīq wal-ta‘dīl), jemaah membina [1] kolektif umpama Supercomputer dan koloni lebah madu.'
      ],
      blanks: [
        { opts: ['penilaian amanah', 'undi populariti kosong', 'kuasa wang'], ans: 0 },
        { opts: ['super inteligensi', 'ego peribadi', 'perseteruan dalaman'], ans: 0 }
      ],
      exp: 'Al-Tawthīq wal-Ta‘dīl dan Super Inteligensi memastikan keutuhan amanah serta keunggulan strategi.'
    },
    {
      groupId: 'g4', type: 'fill', topic: 'Lengkapkan Media & Fuqaha Bab 3',
      q: 'Isikan tempat kosong bagi sinergi media dan fiqh dalam Bab 3:',
      parts: [
        'Gelombang perubahan diperkuat oleh Sinergi Media Berkembar iaitu gabungan siaran [0] dan telefon pintar; dipandu pula dari sudut hukum oleh fuqaha haraki yang menguasai prinsip [1] dalam menghadapi krisis realiti.'
      ],
      blanks: [
        { opts: ['satelit', 'surat pos lama', 'telegraf'], ans: 0 },
        { opts: ['Uṣūl al-Iftā’', 'retorik bebas dalil', 'taqlid buta'], ans: 0 }
      ],
      exp: 'Satelit-telefon pintar mempercepat maklumat manakala Uṣūl al-Iftā’ memandu fatwa lapangan.'
    },

    // ===================== G5: BAB 4 PERGERAKAN KEHIDUPAN ADALAH PERUBAHAN (10: 4s, 2m, 1mt, 1tf, 2f) =====================
    {
      groupId: 'g5', type: 'single', topic: 'Slogan "Kebebasan Didahulukan" & Wawasan Al-Aqsa',
      q: 'Apakah pengajaran yang dikutip oleh Bab 4 daripada wawasan al-Aqsa, pengalaman Turki, dan slogan "Kebebasan Didahulukan"?',
      opts: [
        'Mengabaikan kebebasan masyarakat demi keselesaan individu',
        'Menyedari bahawa ruang kebebasan yang adil membolehkan gerakan membina institusi dakwah, memelihara nilai iman dan menyatukan tenaga muda menuju wawasan tinggi pembebasan al-Aqsa',
        'Kebebasan bermakna menghapuskan hukum halal dan haram',
        'Gerakan hanya boleh berfungsi di bawah pemerintahan diktator'
      ],
      ans: 1,
      exp: 'Kebebasan daripada cengkaman kezaliman membuka ruang luas kepada pembangunan tamadun Islam dan pembelaan al-Aqsa.'
    },
    {
      groupId: 'g5', type: 'single', topic: 'Kritik Berani Lompang Seni Visual & Watak Handzalah',
      q: 'Mengapakah Bab 4 melakukan kritik berani mengenai lompang seni visual dakwah dan menyentuh animasi 100 saat serta watak "Handzalah"?',
      opts: [
        'Untuk mengharamkan seluruh bentuk animasi dan ilustrasi kesedaran',
        'Untuk menuntut gerakan mengisi kekosongan seni visual bermoral, filem pendek dan animasi berimpak tinggi bagi mendidik emosi umat sepertimana kekuatan simbolik Handzalah dan puisi Sayyid Qutb 1933',
        'Untuk menyuruh pendakwah menjadi pelukis komersial tanpa prinsip',
        'Kerana puisi dan seni langsung tidak mempengaruhi pemuda'
      ],
      ans: 1,
      exp: 'Kritik membina ini menggesa pemuda siber menghasilkan karya animasi dan visual bernilai tinggi memimpin jiwa zaman digital.'
    },
    {
      groupId: 'g5', type: 'single', topic: 'Qasidah Pantulan Kuantum: "Pimpinlah Fotonnya" & Mihrab Solat',
      q: 'Apakah makna ungkapan puitis Syeikh al-Rasyid pada pembukaan Bab 4: "pimpinlah fotonnya... Gigi roda mesin-mesinku adalah saudara kembar kepada mihrab solat kita"?',
      opts: [
        'Mesin kilang boleh menggantikan kewajipan solat lima waktu',
        'Kader wajib menguasai dunia digital ("foton"), kejuruteraan mesin dan sains moden sambil menggandingkannya secara serasi dengan khusyuk ibadah di mihrab solat',
        'Pendakwah wajib menjauhi dunia teknologi dan hanya berada di masjid',
        'Foton merujuk kepada hiburan melalaikan'
      ],
      ans: 1,
      exp: 'Gigi roda industri/teknologi menjadi saudara kembar mihrab — tiada pemisahan antara kemajuan digital/fizik dengan kesucian ibadah.'
    },
    {
      groupId: 'g5', type: 'single', topic: 'Anṣār al-Rāsyid, Imuniti Jiwa & Amaran Al-Arqām al-Mutayammamah (2002)',
      q: 'Apakah yang digambarkan menerusi kisah "Anṣār al-Rāsyid di Tahrir" dan "Imuniti Jiwa Badwi" dalam Bab 4?',
      opts: [
        'Sikap menyerah diri apabila berhadapan cabaran di kota besar',
        'Ketangkasan jaringan pembaca/pemuda fikrah di pentas digital dan medan massa yang memiliki daya tahan jiwa asli menghadapi fitnah kemewahan dan tekanan thaghut',
        'Penolakan terhadap risalah bercetak sejak tahun 2002',
        'Kelemahan organisasi global dalam khidmat ummah'
      ],
      ans: 1,
      exp: 'Jaringan pemikiran haraki dan ketahanan jiwa murni mengekalkan wibawa pemuda di tengah arus siber dan meydan terbuka.'
    },
    {
      groupId: 'g5', type: 'multi', topic: 'Dimensi Emosi, Puisi Sayyid Qutb 1933 & Pemuda Siber (Bab 4)',
      q: 'Pilih unsur-unsur pembaharuan yang diketengahkan dalam Bab 4 (Ḥarakat al-Ḥayāh Taghyīr):',
      opts: [
        'Mengiktiraf dimensi emosi dan kesenian termasuk mengangkat puisi kebebasan langka Sayyid Qutb (1933)',
        'Mengerahkan kepimpinan digital ("kuasa foton"), animasi pendek 100 saat dan kelincahan pemuda siber',
        'Menggabungkan kelebihan organisasi global serta khidmat kemasyarakatan ummah',
        'Menolak penggunaan media digital dan animasi dakwah sebagai bidaah moden'
      ],
      ans: [0, 1, 2],
      exp: 'Bab 4 memadukan estetika sastera/puisi klasik haraki dengan kepantasan inisiatif teknologi digital abad ke-21.'
    },
    {
      groupId: 'g5', type: 'multi', topic: 'Keseimbangan Sains, Teknologi & Rohaniah (Bab 4)',
      q: 'Tandakan gagasan tepat daripada Bab 4 Tanẓīr al-Taghyīr:',
      opts: [
        'Kuda pacuan bertaraf "Digital" melipatgandakan kepantasan capaian dakwah',
        'Gigi roda mesin pembangunan berjalan beriringan dengan mihrab solat',
        'Mantik perancangan tersusun mengangkat kedudukan dan maruah umat',
        'Ilmu sains tidak memerlukan perancangan dan akhlak'
      ],
      ans: [0, 1, 2],
      exp: 'Sains, teknologi, ibadah mihrab dan perancangan mantik bergerak sebagai satu kesatuan.'
    },
    {
      groupId: 'g5', type: 'match', topic: 'Padanan Elemen Bab 4 (Gerak Perubahan)',
      q: 'Padankan elemen dalam Bab 4 (Kolum A) dengan peranannya (Kolum B):',
      pairs: [
        { a: 'Kuasa Foton & Digital', b: 'Kepimpinan dunia siber, rangkaian internet dan optik moden' },
        { a: 'Gigi Roda & Mihrab', b: 'Kesepaduan pembangunan industri/mesin dengan ibadah kepada Allah' },
        { a: 'Puisi Sayyid Qutb 1933', b: 'Warisan emosi dan kesenian kebebasan yang membangkitkan jiwa' },
        { a: 'Kritik Watak Handzalah & Animasi', b: 'Gesaan mengisi lompang seni visual serta animasi 100 saat dakwah' }
      ],
      exp: 'Bab 4 merangkai seni, emosi, keimanan dan teknologi digital menjadi kuasa gerak perubahan.'
    },
    {
      groupId: 'g5', type: 'tf', topic: 'Puisi, Emosi & Animasi dalam Dakwah Kontemporari',
      q: 'Menurut Bab 4, dimensi emosi, kesenian puisi dan animasi visual merupakan alat luar tabii yang hanya melemahkan akal dan mesti dijauhi sepenuhnya oleh pemuda perubahan.',
      ans: false,
      exp: 'Salah! Bab 4 secara tegas menyeru dakwah menguasai seni visual, puisi dan animasi bermoral agar tidak membiarkan jiwa pemuda diracuni seni jahiliah.'
    },
    {
      groupId: 'g5', type: 'fill', topic: 'Lengkapkan Mihrab & Kuasa Foton Bab 4',
      q: 'Lengkapkan ungkapan qasidah pembuka Bab 4:',
      parts: [
        'Dalam dunia siber moden, pendakwah diseru memimpin [0] dunia digital serta menjadikan gigi roda [1] sebagai saudara kembar kepada mihrab solat tanpa memisahkan teknologi daripada pengabdian kepada Allah.'
      ],
      blanks: [
        { opts: ['fotonnya', 'kelesuannya', 'kebenciannya'], ans: 0 },
        { opts: ['mesin-mesin', 'konflik', 'hutang'], ans: 0 }
      ],
      exp: 'Pimpinan teknologi foton dan kesepaduan mesin dengan mihrab solat ialah simbol ikonik Bab 4.'
    },
    {
      groupId: 'g5', type: 'fill', topic: 'Lengkapkan Seni Visual & Sastera Bab 4',
      q: 'Isikan tempat kosong berkaitan lompang kesenian dalam Bab 4:',
      parts: [
        'Untuk menyentuh emosi generasi muda, Bab 4 mengkritik lompang [0] dakwah serta mencadangkan penghasilan klip [1] 100 saat yang bermutu tinggi di samping menghidupkan sastera kebebasan.'
      ],
      blanks: [
        { opts: ['seni visual', 'peraturan jalan raya', 'statistik lama'], ans: 0 },
        { opts: ['animasi', 'iklan judi', 'komedi kosong'], ans: 0 }
      ],
      exp: 'Seni visual dan animasi pendek bermutu adalah saluran dakwah abad digital.'
    },

    // ===================== G6: BAB 5 MUKJIZAT GENERASI MUDA (10: 4s, 2m, 1mt, 1tf, 2f) =====================
    {
      groupId: 'g6', type: 'single', topic: 'Dalil Quranik Fiqh Mūsā AS & Generasi Zuriat',
      q: 'Mengapakah Bab 5 ("Al-Mu‘jizah al-Syabābiyyah") mengangkat kisah "Fiqh Mūsā AS & Generasi Zuriat" (Yūnus: 83) sebagai dalil perubahan?',
      opts: [
        'Kerana hanya golongan berusia 90 tahun beriman kepada Nabi Mūsā a.s.',
        'Kerana ayat tersebut membuktikan bahawa kelompok pelopor awal yang berani beriman menerima risalah perubahan berhadapan Firaun ialah generasi zuriat muda ("dzurriyyatun min qawmih")',
        'Kerana generasi padang pasir dilarang memikul amanah',
        'Kerana kisah Nabi Mūsā tidak relevan dengan perubahan masyarakat'
      ],
      ans: 1,
      exp: 'Surah Yūnus ayat 83 menonjolkan keistimewaan pemuda generasi baharu yang tangkas menyahut kebenaran walaupun ditekan ketakutan Firaun.'
    },
    {
      groupId: 'g6', type: 'single', topic: 'Qasidah Syabāb al-Taghyīr: "Usia Roh Dua Puluh Tahun"',
      q: 'Apakah mesej rohani di balik bait Syeikh al-Rasyid pada pembukaan Bab 5: "Umur duniaku melepasi tujuh puluh tahun berlari kencang, sedangkan roh jiwaku kekal teguh terpahat di usia dua puluh tahun"?',
      opts: [
        'Keengganan menerima realiti kematangan usia',
        'Semangat juang, himmah dan kecergasan roh pendakwah kekal muda berapi walaupun usia jasad telah lanjut melebihi tujuh puluh tahun — jauh daripada sikap uzur jiwa',
        'Golongan tua tidak lagi boleh memimpin dakwah',
        'Orang muda berusia 20 tahun tidak perlu belajar daripada tokoh senior'
      ],
      ans: 1,
      exp: 'Kelanjutan usia jasad tidak sesekali memadamkan kemudaan roh perjuangan dan cita-cita membina umat.'
    },
    {
      groupId: 'g6', type: 'single', topic: 'Detik Eureka 2008 & Wawasan Buku Al-Masār',
      q: 'Apakah pengajaran penting di sebalik "Detik Eureka 2008 & Wawasan Buku Al-Masār" yang diceritakan dalam Bab 5?',
      opts: [
        'Buku Al-Masār perlu dibuang dan tidak dibaca lagi',
        'Kesinambungan pemikiran perancangan Al-Masār (dengan kaedah merangkul belia dan membahagi peranan) memberi jawapan tepat ketika gerakan berdepan dilema kebuntuan berhadapan umat yang lalai',
        'Dilema kebuntuan dakwah tidak mempunyai sebarang penyelesaian',
        'Hanya kerja kebajikan kecil tanpa strategi diperlukan'
      ],
      ans: 1,
      exp: 'Al-Masār menyingkap jalan penyelesaian: menyusun mutiara generasi muda ("belerang merah") menjadi kalung kekuatan menerjah kaum gergasi.'
    },
    {
      groupId: 'g6', type: 'single', topic: 'Jaminan Kebajikan Keluarga Syuhada & Pejuang',
      q: 'Dalam membina keberanian "Kelompok Elit Belia Perubahan" (Bab 5), apakah tanggungjawab jemaah terhadap ahli yang terkorban atau diuji (subtajuk MS 128)?',
      opts: [
        'Membiarkan keluarga mereka berikhtiar sendirian tanpa pembelaan',
        'Menjamin kebajikan, nafkah dan pemeliharaan keluarga para syuhada serta pejuang agar barisan pelopor berani mara tanpa bimbang nasib anak isteri mereka',
        'Mengumpul sumbangan hanya untuk program ceramah umum',
        'Melarang pejuang daripada berkeluarga'
      ],
      ans: 1,
      exp: 'Solidariti menjaga keluarga pejuang membuktikan hakikat ukhuwah dan meneguhkan keberanian saf depan.'
    },
    {
      groupId: 'g6', type: 'multi', topic: 'Qasidah Syabāb al-Taghyīr & Bedah Siasat Turki (Bab 5)',
      q: 'Pilih maklumat yang TEPAT daripada Bab 5 (Al-Mu‘jizah al-Syabābiyyah):',
      opts: [
        'Menggelar pendakwah yang benar-benar memahami dakwah sebagai "belerang merah" (al-kibrīt al-aḥmar) yang sangat bernilai lagi langka',
        'Menggesa susunan mutiara generasi muda untuk merempuh halangan "kaum gergasi" berpandukan Tasyrīf Qur’ānī dan pembahagian peranan',
        'Membedah siasat pengalaman gerakan Islam Turki dalam mengemudi ruang demokrasi, khidmat masyarakat dan kebangkitan belia',
        'Menyeru generasi muda bersikap sombong terhadap seluruh ulama dan pendahulu'
      ],
      ans: [0, 1, 2],
      exp: 'Qasidah 26 bait dalam Bab 5 dan kajian pengalaman Turki membangkitkan semangat pemuda berdisiplin di bawah pembahagian peranan.'
    },
    {
      groupId: 'g6', type: 'multi', topic: 'Merawat Dilema Elit vs Umat yang Lalai (Bab 5)',
      q: 'Tandakan langkah menyelesaikan dilema kebuntuan dakwah dalam Bab 5:',
      opts: [
        'Menghimpun dan menyusun butiran mutiara belia perubahan dalam jaringan terancang',
        'Mengambil ibrah perbezaan antara generasi padang pasir dengan generasi pewaris tanah suci',
        'Mempraktikkan sunnatullah gerakan serta pembahagian peranan antara pelopor muda dan pembimbing',
        'Mengeluh terhadap kelalaian umat sambil berpeluk tubuh di rumah'
      ],
      ans: [0, 1, 2],
      exp: 'Generasi muda yang terdidik tidak sekadar mengkritik kelalaian umat, sebaliknya menyusun diri menjadi pemangkin perubahan.'
    },
    {
      groupId: 'g6', type: 'match', topic: 'Padanan Rujukan Bab 5 (Mukjizat Generasi Muda)',
      q: 'Padankan rujukan dalam Bab 5 (Kolum A) dengan maknanya (Kolum B):',
      pairs: [
        { a: 'Generasi Zuriat (Mūsā a.s.)', b: 'Dalil al-Quran bahawa pemuda menjadi pelopor awal menyahut risalah perubahan' },
        { a: 'Al-Kibrīt al-Aḥmar', b: 'Perumpamaan kelangkaan golongan yang menghayati mesej dakwah sepenuhnya' },
        { a: 'Kalung Permata Mutiara', b: 'Analogi penyusunan kekuatan pemuda agar terikat dalam satu binaan jamaah' },
        { a: 'Pengalaman Gerakan Turki', b: 'Model kajian amali pengurusan kepimpinan, khidmat sosial dan belia' }
      ],
      exp: 'Keempat-empat rujukan ini memperkukuh keyakinan terhadap kuasa pemuda yang disusun secara manhaji.'
    },
    {
      groupId: 'g6', type: 'tf', topic: 'Kebajikan Keluarga Pejuang Menurut Bab 5',
      q: 'Menurut Bab 5, pengurusan jemaah yang matang wajib menjamin kebajikan keluarga para syuhada dan aktivis yang diuji di medan sebagai sebahagian daripada sunnah pengukuhan moral pejuang.',
      ans: true,
      exp: 'Benar! Memelihara kebajikan keluarga pejuang menjadi tuntutan persaudaraan iman dan strategi dakwah.'
    },
    {
      groupId: 'g6', type: 'fill', topic: 'Lengkapkan Qasidah & Generasi Mūsā Bab 5',
      q: 'Lengkapkan unsur utama dalam Bab 5:',
      parts: [
        'Bab 5 merujuk dalil al-Quran tentang keberanian generasi zuriat muda pada zaman Nabi [0] a.s., serta menyeru pemuda yang luhur kefahamannya (umpama [1]) disusun ibarat kalung mutiara perubahan.'
      ],
      blanks: [
        { opts: ['Mūsā', 'Nūḥ', 'Yūnus'], ans: 0 },
        { opts: ['belerang merah', 'kaca rapuh', 'pasir pantai'], ans: 0 }
      ],
      exp: 'Kisah generasi Mūsā dan tamsil belerang merah menguatkan keyakinan terhadap peranan belia.'
    },
    {
      groupId: 'g6', type: 'fill', topic: 'Lengkapkan Usia Roh & Peranan Bab 5',
      q: 'Isikan tempat kosong bagi Qasidah Syabāb al-Taghyīr:',
      parts: [
        'Walaupun umur dunia pengarang melepasi tujuh puluh tahun, beliau menegaskan roh jiwanya kekal terpahat di usia [0] tahun; namun kebangkitan belia tetap wajib mematuhi prinsip pembahagian [1] dalam organisasi.'
      ],
      blanks: [
        { opts: ['dua puluh', 'seratus', 'lima'], ans: 0 },
        { opts: ['peranan', 'harta rampasan', 'dendam'], ans: 0 }
      ],
      exp: 'Kemudaan roh perjuangan perlu digandingkan dengan pembahagian peranan yang tertib.'
    },

    // ===================== G7: BAB 6 & KHATIMAH (10: 4s, 2m, 1mt, 1tf, 2f) =====================
    {
      groupId: 'g7', type: 'single', topic: 'Bab 6 — Kepahlawanan Sebenar Pasca-Revolusi',
      q: 'Dalam pembukaan Bab 6 ("Talkhīṣ wa Isqāṭ"), apakah "kepahlawanan yang jauh lebih agung" berbanding sekadar menjatuhkan taghut daripada takhta kekuasaan?',
      opts: [
        'Mengadakan perarakan kemenangan sepanjang tahun tanpa pelan pembangunan',
        'Merealisasikan kebangkitan tamadun menerusi pakar ikhlas: membela fakir miskin, melaburkan bahan mentah negara serta menyediakan pekerjaan dan rumah kediaman layak bagi generasi muda',
        'Membalas dendam kepada seluruh pegawai awam terdahulu',
        'Menghapuskan sektor pelaburan dan perindustrian'
      ],
      ans: 1,
      exp: 'Pemikiran memimpin amal ("guruh menyusuli kilat"): kejayaan pasca-revolusi diukur pada kebajikan rakyat, ekonomi, pekerjaan dan perumahan bermaruah.'
    },
    {
      groupId: 'g7', type: 'single', topic: 'Bab 6 — Cabaran Korporat Dakwah & "Usahawan Berwuduk"',
      q: 'Apakah mesej Cabaran Pertama dan "Qasidah Munajat 10 Bait Doa Rezeki" di penghujung Bab 6?',
      opts: [
        'Usahawan Muslim tidak perlu menjaga wuduk dan solat',
        'Menyeru kelahiran korporat dakwah dan "Usahawan Bertangan Wuduk" (Likaffin Waḍu’at) yang membina ekonomi berintegriti tinggi bebas rasuah untuk membela dakwah dan umat',
        'Meninggalkan perniagaan halal demi bergantung kepada bantuan kerajaan',
        'Mengutamakan keuntungan peribadi walaupun memudaratkan fakir miskin'
      ],
      ans: 1,
      exp: '"Usahawan berwuduk" memadukan ketajaman pengurusan korporat dan pelaburan modal dengan keberkatan taqwa dan doa rezeki halal.'
    },
    {
      groupId: 'g7', type: 'single', topic: 'Bab 6 — Piagam 13 Rukun & Hikmah Muhammad Iqbal',
      q: 'Apakah prinsip-prinsip penting dalam Piagam 13 Rukun Teori Perubahan dan unjuran tarbiah pada Bab 6?',
      opts: [
        'Menolak diplomasi serantau dan membiarkan krisis media tanpa wakil',
        'Peralihan daripada kudeta kepada rakyat, memupuk akal falsafah, berwaspada terhadap ancaman Safawi dan dunia digital, serta menyediakan 1,000 kader pintar, pejabat penilaian, dan diplomasi minyak',
        'Menutup semua pejabat penilaian strategi',
        'Melarang pengedaran fiqh siasah kepada ahli biasa'
      ],
      ans: 1,
      exp: 'Piagam 13 Rukun dan 4 unjuran tarbiah membekali gerakan dengan pelan menyeluruh daripada teori hingga pelaksanaan eksekutif.'
    },
    {
      groupId: 'g7', type: 'single', topic: 'Khatimah — "Kalimah Disirami Darah" & Doktrin Nixon',
      q: 'Apakah pesanan utama dalam Khatimah mengenai keberanian mengisytiharkan kebenaran dan kewaspadaan geopolitik?',
      opts: [
        'Menyembunyikan prinsip keadilan apabila menghadapi ugutan kuasa besar',
        'Mengimani bahawa kalimah benar yang dibela dengan pengorbanan akan tersebar berlipat seribu kali ganda dan hati merdeka yang dipenjara bersambung dengan jutaan hati — sambil berwaspada terhadap geopolitik termasuk Doktrin Nixon',
        'Menyerahkan perlembagaan universiti kepada kuasa penjajah',
        'Melupakan peranan mahasiswa dan kampus universiti'
      ],
      ans: 1,
      exp: 'Khatimah menjadi wasiat keberanian akidah, Piagam Universiti dan kepekaan terhadap peta geopolitik masa hadapan.'
    },
    {
      groupId: 'g7', type: 'multi', topic: 'Unjuran Tarbiah & Model Iraq 2006 (Bab 6)',
      q: 'Pilih elemen pelaksanaan yang dirumuskan dalam Bab 6 (Rumusan & Unjuran Realiti Lapangan):',
      opts: [
        'Menjembatani jurang teori dan realiti memetik hikmah Muhammad Iqbal',
        'Merujuk Model Pelan Tindakan Iraq 2006, tujuh cabang tarbiah, lima pelan operasi, pejabat penilaian serta pengedaran fiqh siasah',
        'Membina kepimpinan digital, psikologi massa, diplomasi minyak dan 1,000 kader pintar',
        'Menganggap kejayaan sudah tamat sebaik sahaja diktator lama meletak jawatan'
      ],
      ans: [0, 1, 2],
      exp: 'Penurunan kuasa thaghut hanyalah permulaan; pembinaan negara memerlukan pelan operasi, 1,000 kader pintar dan pejabat penilaian.'
    },
    {
      groupId: 'g7', type: 'multi', topic: 'Lima Hakikat Jaminan Kelangsungan & Piagam Universiti (Khatimah)',
      q: 'Tandakan perkara-perkara yang dimuatkan dalam Penutup (Khatimah) kitab Tanẓīr al-Taghyīr:',
      opts: [
        'Keberanian mengisytiharkan kebenaran dan menolak rasa takut selain Allah',
        'Tiga Fasa Nasyid Perubahan dan pengiktirafan Piagam Universiti sebagai benteng belia sedar',
        'Lima Hakikat Jaminan Kelangsungan Jamaah Dakwah serta waspada terhadap Doktrin Nixon',
        'Arahan membubarkan jemaah dakwah selepas berakhirnya pilihan raya'
      ],
      ans: [0, 1, 2],
      exp: 'Khatimah memperkukuh keberanian kampus universiti, jaminan kelangsungan jamaah dan kewaspadaan geopolitik antarabangsa.'
    },
    {
      groupId: 'g7', type: 'match', topic: 'Padanan Rumusan Bab 6 & Khatimah',
      q: 'Padankan elemen dalam Bab 6 & Khatimah (Kolum A) dengan fokusnya (Kolum B):',
      pairs: [
        { a: 'Kepahlawanan Agung Pasca-Revolusi', b: 'Membela fakir miskin, mencipta kerja dan perumahan layak untuk rakyat' },
        { a: 'Usahawan Berwuduk (Likaffin Waḍu’at)', b: 'Korporat dakwah berintegriti bebas rasuah yang memakmurkan ummah' },
        { a: 'Unjuran 1,000 Kader Pintar', b: 'Persiapan elit pakar pentadbiran, media, diplomasi dan pejabat penilaian' },
        { a: 'Piagam Universiti & Doktrin Nixon', b: 'Menggerakkan kesedaran kampus dan kewaspadaan geopolitik asing' }
      ],
      exp: 'Rumusan ini mengikat pemikiran strategik dengan pengurusan sebenar pentadbiran negara.'
    },
    {
      groupId: 'g7', type: 'tf', topic: 'Makna Kepahlawanan Pasca-Revolusi',
      q: 'Dalam Bab 6, Syeikh al-Rasyid menegaskan bahawa kepahlawanan terbesar sudah pun selesai sebaik sahaja diktator lama dijatuhkan daripada takhta, tanpa perlu membina ekonomi, pekerjaan dan perumahan rakyat.',
      ans: false,
      exp: 'Salah! Beliau menegaskan sebaliknya: membina tamadun membela fakir miskin dan menyediakan pekerjaan serta rumah belia adalah kepahlawanan yang jauh lebih agung.'
    },
    {
      groupId: 'g7', type: 'fill', topic: 'Lengkapkan Korporat Dakwah & Kebajikan Bab 6',
      q: 'Lengkapkan gagasan pembinaan pasca-revolusi Bab 6:',
      parts: [
        'Kepahlawanan lebih agung selepas kejatuhan taghut ialah membangunkan tamadun yang membela kaum [0], membuka peluang pekerjaan dan perumahan belia melalui dukungan barisan korporat [1] yang memelihara kesucian iman.'
      ],
      blanks: [
        { opts: ['fakir miskin', 'kronisme', 'penindas'], ans: 0 },
        { opts: ['berwuduk', 'tamak riba', 'sekular'], ans: 0 }
      ],
      exp: 'Ekonomi berkebajikan disokong oleh usahawan dan korporat berwuduk.'
    },
    {
      groupId: 'g7', type: 'fill', topic: 'Lengkapkan Wasiat Khatimah',
      q: 'Isikan tempat kosong bagi wasiat Khatimah Tanẓīr al-Taghyīr:',
      parts: [
        'Pengarang yakin bahawa kalimah benar yang disirami pengorbanan akan tersebar berlipat [0] kali ganda, manakala kesatuan mahasiswa digerakkan melalui Piagam [1] sambil berwaspada terhadap Doktrin Nixon.'
      ],
      blanks: [
        { opts: ['seribu', 'sifar', 'separuh'], ans: 0 },
        { opts: ['Universiti', 'Kilang Asing', 'Sukan'], ans: 0 }
      ],
      exp: 'Keteguhan keyakinan terhadap nilai pengorbanan dan kebangkitan mahasiswa menutup kitab ini.'
    },

    // ===================== G8: EPILOG KRITIS & SUMBANGAN PBI (8: 3s, 1m, 1mt, 1tf, 2f) =====================
    {
      groupId: 'g8', type: 'single', topic: 'Adab Keilmuan dalam Epilog Penterjemah',
      q: 'Apakah prinsip adab keilmuan yang digariskan pada pembukaan Epilog Penterjemah terhadap ijtihad Syeikh Muhammad Ahmad al-Rasyid?',
      opts: [
        'Menganggap setiap pandangan taktikal 2012 sebagai wahyu mutlak tanpa boleh dinilai semula',
        'Menghormati ilmuwan agung bukanlah dengan menguduskan ijtihad mereka tanpa semakan, sebaliknya meneruskan keberanian berijtihad, menilai realiti jujur dan menampal kelompongan strategi (2012 vs 2026)',
        'Menolak keseluruhan kitab ulama haraki terdahulu',
        'Menyembunyikan jurang pelaksanaan di lapangan'
      ],
      ans: 1,
      exp: 'Menghormati murabbi agung ialah dengan mewarisi semangat ijtihadnya dan menilai kelompongan taktikal berdasarkan peredaran zaman.'
    },
    {
      groupId: 'g8', type: 'single', topic: 'Kedudukan Tanẓīr al-Taghyīr berbanding Tetralogi Awal',
      q: 'Bagaimanakah Bahagian Sumbangan Peradaban (Bab 11) membezakan fungsi Tetralogi Awal al-Rasyid dengan kitab Tanẓīr al-Taghyīr?',
      opts: [
        'Tanẓīr memansuhkan pengisian kerohanian al-Raqā’iq',
        'Tetralogi Awal (al-Munṭalaq, al-‘Awā’iq, al-Raqā’iq, al-Masār) membina asas dalaman dakwah, manakala Tanẓīr al-Taghyīr menjadi mahkota luaran enjin operasi pemerintahan, sains kuantum dan kerajaan bayangan sifar rasuah',
        'Tetralogi Awal hanya membincangkan politik pilihan raya',
        'Kedua-duanya membincangkan tajuk yang bertentangan'
      ],
      ans: 1,
      exp: 'Tanẓīr menjadi mahkota luaran yang menyempurnakan binaan dalaman tetralogi daripada sekadar pembangkang jalanan kepada pentadbir watan.'
    },
    {
      groupId: 'g8', type: 'single', topic: 'Enjin Kerajaan Bayangan Berintegriti & PBI',
      q: 'Mengapakah dokumen Sumbangan PBI menuntut gerakan menyediakan "Kerajaan Bayangan" serta melatih 90% kader mengurus pentadbiran watan?',
      opts: [
        'Agar dapat mengisi kekosongan kuasa pasca-kezaliman secara profesional supaya revolusi rakyat tidak dirampas oleh anasir sekular atau imperialis',
        'Kerana kerajaan sedia ada tidak memerlukan pakar tadbir urus',
        'Supaya gerakan kekal membantah di jalanan buat selama-lamanya',
        'Untuk mengabaikan perumahan dan kebajikan rakyat miskin'
      ],
      ans: 0,
      exp: 'Persediaan kerajaan bayangan dengan kader pentadbir berintegriti sifar rasuah menghalang pencurian revolusi.'
    },
    {
      groupId: 'g8', type: 'multi', topic: 'Lima Doktrin Utama & PBI dalam Tanẓīr al-Taghyīr',
      q: 'Pilih doktrin-doktrin utama yang dirumuskan dalam bahagian Sumbangan Strategik Tanẓīr al-Taghyīr kepada Ummah Fadhilah & PBI:',
      opts: [
        'Fiqh keabsahan kuasa rakyat menolak kudeta kereta kebal serta kepimpinan digital generasi al-dhurriyyah',
        'Super inteligensi kolektif yang turut merangkul kaum marhaen bersama lapisan usahawan bertangan wuduk (Likaffin Waḍu’at)',
        'Penyatuan mihrab ibadah dan makmal sains kuantum serta penegakan Kerajaan Bayangan berintegriti sifar rasuah',
        'Meninggalkan sujud taubat nasuha apabila sudah memegang kuasa pemerintahan'
      ],
      ans: [0, 1, 2],
      exp: 'Tadbir urus watan mesti dibentengi keheningan sujud taubat nasuha (Kunci 5) supaya kuasa kekal bersih daripada rasuah.'
    },
    {
      groupId: 'g8', type: 'match', topic: 'Padanan Peta Epilog & 6 Kunci Amal Peradaban',
      q: 'Padankan bahagian Epilog & Peradaban (Kolum A) dengan fokusnya (Kolum B):',
      pairs: [
        { a: 'Gaps Analysis (2012 vs 2026)', b: 'Penilaian jujur terhadap lompang strategi pasca-Arab Spring' },
        { a: 'Al-Fikru Yaqūdu al-‘Amal', b: 'Teori memimpin gerak amal melalui peta fasa bertahap' },
        { a: 'Mahkota Luaran Tetralogi', b: 'Peranan Tanẓīr melengkapkan al-Munṭalaq hingga al-Masār ke aras kenegaraan' },
        { a: 'Ḥayātan Ṭayyibah (PBI)', b: 'Puncak wawasan pembebasan al-Aqsa dan model kehidupan terbaik insan' }
      ],
      exp: 'Kesinambungan Epilog dan Peradaban merapatkan warisan ijtihad silam dengan cabaran model perubahan 2026.'
    },
    {
      groupId: 'g8', type: 'tf', topic: 'Hubungan Kuasa Pemerintahan & Sujud Taubat (Kunci 5)',
      q: 'Salah satu Kunci Amal Strategik Tanẓīr al-Taghyīr ialah menegaskan bahawa tadbir urus watan merupakan ibadah agung yang wajib dibentengi dengan keheningan sujud taubat nasuha supaya kuasa tidak tergelincir ke dalam rasuah.',
      ans: true,
      exp: 'Benar! Kunci 5 menegaskan benteng rohani paling tinggi tatkala mentadbir kuasa ialah sujud dan taubat nasuha.'
    },
    {
      groupId: 'g8', type: 'fill', topic: 'Lengkapkan Epilog & Mahkota Tetralogi',
      q: 'Lengkapkan peta kedudukan Tanẓīr al-Taghyīr dalam korpus al-Rāsyid:',
      parts: [
        'Menghormati murabbi agung bermakna berani meneruskan ijtihad menampal kelompongan strategi ([0]); di mana Tanẓīr menjadi mahkota luaran kepada Tetralogi Awal bagi menyediakan enjin [1] berintegriti sifar rasuah.'
      ],
      blanks: [
        { opts: ['Gaps Analysis 2012 vs 2026', 'taklid mutlak', 'pengasingan diri'], ans: 0 },
        { opts: ['Kerajaan Bayangan', 'propaganda kosong', 'kudeta'], ans: 0 }
      ],
      exp: 'Analisis jurang 2012 vs 2026 dan persiapan Kerajaan Bayangan melindungi kejayaan umat.'
    },
    {
      groupId: 'g8', type: 'fill', topic: 'Lengkapkan Kunci Amal PBI',
      q: 'Isikan tempat kosong berkaitan 6 Kunci Amal Strategik Peradaban:',
      parts: [
        'Berpaksikan prinsip bahawa pemikiran memimpin gerak amal ([0]), gerakan menumpukan tenaga melatih kader pentadbir berintegriti serta memindahkan modal ke tangan [1] berwuduk demi memelihara kemerdekaan ummah.'
      ],
      blanks: [
        { opts: ['al-fikru yaqūdu al-‘amal', 'al-futūr al-‘āmm', 'al-kibrīt'], ans: 0 },
        { opts: ['usahawan', 'penjajah', 'perisik'], ans: 0 }
      ],
      exp: 'Pemikiran memimpin amal dan dukungan usahawan bertangan wuduk memacu Peradaban Baru Islam.'
    }
  ];
})();

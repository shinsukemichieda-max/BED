// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [

{
  id: 51,
  soal: "Twitter, Pinterest, Pocket, Slashdot, WeHeartIT, dan ScoopIt merupakan contoh jenis media sosial....",
  opsi_a: "Social Bookmarking",
  opsi_b: "Content Sharing",
  opsi_c: "Creating Opinion",
  opsi_d: "Social Network",
  jawaban: "A",
  rationale: "Pinterest, Pocket, Slashdot, WeHeartIt, dan ScoopIt umumnya dikelompokkan sebagai layanan social bookmarking karena digunakan untuk menyimpan, mengelola, dan berbagi tautan atau konten yang menarik."
},
{
  id: 52,
  soal: "Social bookmarking merupakan salah satu jenis media sosial yang dikemukakan oleh beberapa ahli. Contohnya adalah....",
  opsi_a: "Flickr",
  opsi_b: "YouTube",
  opsi_c: "Wiki",
  opsi_d: "Pinterest",
  jawaban: "D",
  rationale: "Pinterest merupakan contoh media sosial kategori social bookmarking karena digunakan untuk menyimpan, mengelompokkan, dan membagikan konten atau tautan yang menarik."
},
{
  id: 53,
  soal: "New Oxford American Dictionary mencatat bahwa kata media berasal dari bahasa latin, yaitu....",
  opsi_a: "Mediu",
  opsi_b: "Medius",
  opsi_c: "Edius",
  opsi_d: "Medio",
  jawaban: "B",
  rationale: "Kata media berasal dari bahasa Latin 'medius' yang berarti tengah, perantara, atau penghubung."
},
{
  id: 54,
  soal: "Dalam media pembelajaran terdapat dua unsur yang terkandung, yaitu....",
  opsi_a: "pesan-pesan atau bahan pengajaran yang akan disampaikan atau perangkat lunak",
  opsi_b: "alat penampil atau perangkat keras",
  opsi_c: "jawaban A dan B benar",
  opsi_d: "jawaban A dan B salah",
  jawaban: "C",
  rationale: "Media pembelajaran terdiri atas dua unsur utama yaitu perangkat lunak (pesan atau bahan ajar) dan perangkat keras (alat untuk menampilkan pesan tersebut)."
},
{
  id: 55,
  soal: "Teknologi pembelajaran merupakan proses kompleks dan terpadu yang melibatkan orang, prosedur, ide, peralatan, dan organisasi. Tujuan teknologi pembelajaran adalah....",
  opsi_a: "untuk menganalisis masalah, mencari cara pemecahan",
  opsi_b: "untuk melaksanakan, mengevaluasi, dan mengelola pemecahan masalah",
  opsi_c: "jawaban A dan B benar",
  opsi_d: "jawaban A dan B salah",
  jawaban: "C",
  rationale: "Tujuan teknologi pembelajaran mencakup analisis masalah, pencarian solusi, pelaksanaan, evaluasi, dan pengelolaan pemecahan masalah pembelajaran."
},
{
  id: 56,
  soal: "Dalam landasan empiris pebelajar akan mendapat keuntungan yang signifikan bila ia belajar dengan menggunakan media yang sesuai dengan....",
  opsi_a: "gaya belajar atau tipe belajar",
  opsi_b: "kemauan dan gaya belajar",
  opsi_c: "kesungguhan dan karakteristik",
  opsi_d: "karakteristik tipe atau gaya belajarnya",
  jawaban: "D",
  rationale: "Landasan empiris menunjukkan bahwa pembelajaran akan lebih efektif apabila media yang digunakan sesuai dengan karakteristik, tipe, atau gaya belajar peserta didik."
},
{
  id: 57,
  soal: "Salah satu prinsip yang perlu diperhatikan dalam pemilihan media adalah prinsip keterjangkauan. Hal ini menunjukkan bahwa....",
  opsi_a: "ketersediaan media perlu diperhatikan dalam pemilihan media pembelajaran",
  opsi_b: "kemudahan akses perlu diperhatikan dalam pemilihan media pembelajaran",
  opsi_c: "media yang dipilih harus sesuai dengan tujuan pembelajaran dan karakteristik peserta didik",
  opsi_d: "besar kecilnya biaya yang diperlukan untuk mendapatkan media adalah salah satu faktor yang perlu dipertimbangkan",
  jawaban: "D",
  rationale: "Prinsip keterjangkauan berkaitan dengan biaya atau sumber daya yang diperlukan untuk memperoleh dan menggunakan media pembelajaran."
},
{
  id: 58,
  soal: "Kemudahan akses menjadi salah satu prinsip dalam pemilihan....",
  opsi_a: "Media pembelajaran",
  opsi_b: "Sumber pembelajaran",
  opsi_c: "Teknologi pembelajaran",
  opsi_d: "Jawaban A, B, dan C Benar",
  jawaban: "D",
  rationale: "Kemudahan akses merupakan prinsip penting dalam pemilihan media, sumber, maupun teknologi pembelajaran agar dapat digunakan secara efektif oleh peserta didik."
},
{
  id: 59,
  soal: "Pengertian fungsi manipulatif adalah kemampuan....",
  opsi_a: "Kemampuan sumber belajar dalam menampilkan kembali suatu benda atau peristiwa dengan berbagai cara, sesuai kondisi, situasi, tujuan dan sasarannya",
  opsi_b: "Kemampuan teknologi dalam menampilkan kembali suatu benda atau peristiwa dengan berbagai cara, sesuai kondisi, situasi, tujuan dan sasarannya",
  opsi_c: "Kemampuan media dalam menampilkan kembali suatu benda atau peristiwa dengan berbagai cara, sesuai kondisi, situasi, tujuan dan sasarannya",
  opsi_d: "Kemampuan pebelajar dalam menampilkan kembali suatu benda atau peristiwa dengan berbagai cara, sesuai kondisi, situasi, tujuan dan sasarannya",
  jawaban: "C",
  rationale: "Fungsi manipulatif merupakan kemampuan media untuk menampilkan kembali suatu objek atau peristiwa dalam berbagai bentuk sesuai kebutuhan pembelajaran."
},
{
  id: 60,
  soal: "Semantik berkaitan dengan 'meaning' atau....",
  opsi_a: "simbol pada keyboard komputer",
  opsi_b: "arti dari suatu kata, istilah, tanda atau simbol",
  opsi_c: "kamus data pada persamaan matematika",
  opsi_d: "simbol, rumus, ataupun persamaan matematika",
  jawaban: "B",
  rationale: "Semantik adalah cabang ilmu yang mempelajari makna (meaning) dari kata, istilah, tanda, atau simbol yang digunakan dalam komunikasi."
},
{
  id: 61,
  soal: "Menurut Martin dan Betrus (2019) berbagai media digital menurut pemanfaatannya dapat diklasifikasikan sebagai berikut, kecuali....",
  opsi_a: "video instruksional",
  opsi_b: "simulasi dan permainan instruksional",
  opsi_c: "pembelajaran offline",
  opsi_d: "pembelajaran seluler (mobile learning)",
  jawaban: "C",
  rationale: "Martin dan Betrus mengelompokkan media digital berdasarkan pemanfaatannya seperti video instruksional, simulasi/permainan instruksional, dan mobile learning. Pembelajaran offline bukan termasuk kategori media digital tersebut."
},
{
  id: 62,
  soal: "Dengan popularitas internet, pembelajaran online tidak lagi sebuah inovasi tetapi telah menjadi....",
  opsi_a: "kewajiban",
  opsi_b: "keharusan",
  opsi_c: "kebutuhan",
  opsi_d: "norma",
  jawaban: "C",
  rationale: "Perkembangan internet menjadikan pembelajaran online sebagai kebutuhan penting dalam proses pendidikan modern."
},
{
  id: 63,
  soal: "Objek yang terlalu besar, bisa digantikan dengan....",
  opsi_a: "realita, gambar, film bingkai, film, atau model",
  opsi_b: "proyektor mikro, film bingkai, film, atau gambar",
  opsi_c: "jawaban A dan B benar",
  opsi_d: "jawaban A dan B salah",
  jawaban: "A",
  rationale: "Objek yang terlalu besar untuk dihadirkan langsung dapat direpresentasikan melalui gambar, film, model, atau bentuk visual lainnya agar tetap dapat dipelajari."
},
{
  id: 64,
  soal: "Bahan pembelajaran yang baik akan lebih jelas maknanya dan dapat lebih mudah dipahami oleh pebelajar. Pebelajar akan menguasai bahan pembelajaran tersebut serta....",
  opsi_a: "mencapai tujuan pebelajar",
  opsi_b: "mencapai hasil akhir pebelajar",
  opsi_c: "mencapai tujuan pembelajaran",
  opsi_d: "mencapai hasil akhir pembelajaran",
  jawaban: "C",
  rationale: "Bahan pembelajaran yang disajikan dengan baik membantu peserta didik memahami materi dengan lebih mudah sehingga tujuan pembelajaran dapat tercapai secara efektif."
},
{
  id: 65,
  soal: "Ada tiga pilihan pada jenis Text yang dapat Anda sisipkan dalam Sway yaitu....",
  opsi_a: "Heading 1, Heading 2, Image",
  opsi_b: "Heading 1, Text, Heading 2",
  opsi_c: "Heading 1, Heading 2, Text",
  opsi_d: "Text 1, Image, Heading 2",
  jawaban: "C",
  rationale: "Pada Microsoft Sway, jenis Text yang dapat disisipkan terdiri dari Heading 1, Heading 2, dan Text untuk mengatur struktur konten."
},
{
  id: 66,
  soal: "Focus Point, adalah fitur untuk memberi penekanan khusus pada suatu area....",
  opsi_a: "Template",
  opsi_b: "Gambar",
  opsi_c: "Text",
  opsi_d: "Layout",
  jawaban: "B",
  rationale: "Fitur Focus Point pada Microsoft Sway digunakan untuk menentukan bagian penting dari gambar yang ingin ditonjolkan saat tampilan menyesuaikan ukuran layar."
},
{
  id: 67,
  soal: "Konsep yang bertujuan agar masyarakat umum dapat membaca hasil penelitian ilmiah yang ada pada media komunikasi ilmiah merupakan inti konsep....",
  opsi_a: "open textbook",
  opsi_b: "open policy",
  opsi_c: "open access",
  opsi_d: "open source",
  jawaban: "C",
  rationale: "Open Access bertujuan memberikan akses bebas kepada masyarakat untuk membaca, menggunakan, dan memanfaatkan hasil penelitian ilmiah tanpa hambatan biaya."
},
{
  id: 68,
  soal: "Konsep pendidikan terbuka berbasis kepada filosofi bahwa....",
  opsi_a: "pendidikan harus murah",
  opsi_b: "setiap orang mempunyai hak atas pendidikan",
  opsi_c: "pendidikan harus berkelanjutan",
  opsi_d: "setiap orang harus belajar sepanjang hayat",
  jawaban: "B",
  rationale: "Pendidikan terbuka berlandaskan prinsip bahwa setiap orang memiliki hak yang sama untuk memperoleh akses pendidikan tanpa diskriminasi."
},
{
  id: 69,
  soal: "Hambatan akses yang ingin dihilangkan oleh prakarsa 'open access' adalah hambatan....",
  opsi_a: "izin",
  opsi_b: "biaya",
  opsi_c: "izin dan biaya",
  opsi_d: "media",
  jawaban: "C",
  rationale: "Open Access bertujuan menghilangkan hambatan biaya (price barriers) dan hambatan izin/hak akses (permission barriers) terhadap sumber informasi dan hasil penelitian."
},
{
  id: 70,
  soal: "Semakin tinggi tingkat kognitif yang digunakan dalam desain pembelajaran dan semakin tinggi penggunaan materi terbukanya maka....",
  opsi_a: "semakin tinggi implementasi OER-nya",
  opsi_b: "semakin rendah implementasi OER-nya",
  opsi_c: "semakin tinggi implementasi OEP-nya",
  opsi_d: "semakin rendah implementasi OEP-nya",
  jawaban: "C",
  rationale: "Semakin tinggi tingkat kognitif dan pemanfaatan materi terbuka dalam pembelajaran, semakin tinggi pula implementasi Open Educational Practices (OEP)."
},
{
  id: 71,
  soal: "Freedom 0 dalam prakarsa open source memberikan kebebasan kepada kita untuk....",
  opsi_a: "menggunakan program untuk tujuan apapun",
  opsi_b: "menolong diri sendiri",
  opsi_c: "menolong orang lain",
  opsi_d: "menolong pengembangan program lebih lanjut",
  jawaban: "A",
  rationale: "Freedom 0 adalah kebebasan dasar dalam open source untuk menjalankan atau menggunakan program untuk tujuan apa pun tanpa batasan."
},
{
  id: 72,
  soal: "Kebebasan untuk mempelajari suatu program dan memodifikasinya sesuai kebutuhan (freedom 1) merupakan kebebasan prakarsa open source untuk....",
  opsi_a: "menolong diri sendiri",
  opsi_b: "menolong orang lain",
  opsi_c: "menolong komunitas",
  opsi_d: "menolong pengembangan program lebih lanjut",
  jawaban: "A",
  rationale: "Freedom 1 memberikan kebebasan untuk mempelajari cara kerja program dan memodifikasinya sesuai kebutuhan sendiri, sehingga membantu diri sendiri."
},
{
  id: 73,
  soal: "Open educational resources (OER) adalah sumberdaya pendidikan yang bersifat terbuka yang....",
  opsi_a: "gratis",
  opsi_b: "digital",
  opsi_c: "gratis dan memberi ijin dalam kerangka 5R",
  opsi_d: "gratis dan digital",
  jawaban: "C",
  rationale: "OER tidak hanya gratis, tetapi juga memberikan izin penggunaan dalam kerangka 5R (Retain, Reuse, Revise, Remix, Redistribute)."
},
{
  id: 74,
  soal: "Kebebasan penggunaan Open Educational Resources (OER) secara gratis dan bebas merupakan dimensi aspek....",
  opsi_a: "ekonomi",
  opsi_b: "pedagogik",
  opsi_c: "teknologi",
  opsi_d: "pendidikan",
  jawaban: "A",
  rationale: "Kebebasan memperoleh dan menggunakan OER tanpa biaya merupakan aspek ekonomi karena menghilangkan hambatan finansial dalam akses pendidikan."
},
{
  id: 75,
  soal: "Dimensi 5R yang memberikan ijin pengguna sumber pembelajaran terbuka atau open educational resources (OER) untuk menggunakan dan memiliki copy dari suatu karya adalah....",
  opsi_a: "retain",
  opsi_b: "reuse",
  opsi_c: "revise",
  opsi_d: "redistribute",
  jawaban: "A",
  rationale: "Retain adalah hak untuk membuat, memiliki, dan mengendalikan salinan (copy) dari suatu sumber pembelajaran terbuka."
},
{
  id: 76,
  soal: "Dimensi sumber pembelajaran terbuka atau Open Educational Resources (OER) yang dinyatakan dengan unsur 5R adalah....",
  opsi_a: "retain, reuse, reproduce, redistribute, dan revise",
  opsi_b: "retain, reuse, remix, redesign, dan revise",
  opsi_c: "retain, redesign, reuse, remix, dan redistribute",
  opsi_d: "retain, reuse, revise, remix and redistribute",
  jawaban: "D",
  rationale: "Konsep 5R dalam OER terdiri dari Retain, Reuse, Revise, Remix, dan Redistribute."
},
{
  id: 77,
  soal: "Hak Cipta melindungi karya kreatif yang telah diekspresikan dalam suatu bentuk nyata atau produk fisik. Menurut Anda, arti dari konsep itu adalah....",
  opsi_a: "Hak Anda atas buku yang berisi gagasan Anda tentang cara hidup sehat menjadi terjaga",
  opsi_b: "Jika misalnya Anda telah menulis resep tentang cara memasak daun singkong, maka tidak boleh ada lagi orang lain yang membuat buku tentang cara memasak daun singkong",
  opsi_c: "Gagasan Anda tentang cara memanfaatkan limbah pabrik sepatu merupakan hak cipta Anda yang tidak bisa diganggu gugat",
  opsi_d: "Hak Cipta melindungi ide-ide inovatif dari seorang innovator",
  jawaban: "A",
  rationale: "Hak cipta melindungi ekspresi yang telah diwujudkan dalam bentuk nyata, misalnya buku yang ditulis seseorang, bukan ide atau gagasannya saja."
},
{
  id: 78,
  soal: "Hak cipta dapat memberikan perlindungan untuk kepentingan pribadi yang disebut dengan ....",
  opsi_a: "hak eksklusif",
  opsi_b: "hak moral",
  opsi_c: "hak kreatif",
  opsi_d: "hak cipta",
  jawaban: "A",
  rationale: "Hak cipta memberikan hak eksklusif kepada pencipta atau pemegang hak cipta untuk mengumumkan, memperbanyak, dan memanfaatkan ciptaannya."
},
{
  id: 79,
  soal: "Pemilik awal Hak Cipta umumnya adalah:",
  opsi_a: "pencipta",
  opsi_b: "pencetak/perekam",
  opsi_c: "penerbit",
  opsi_d: "lembaga penyiaran",
  jawaban: "A",
  rationale: "Secara umum, pemilik awal hak cipta adalah pencipta, yaitu orang yang pertama kali menghasilkan suatu karya cipta."
},
{
  id: 80,
  soal: "Asal usul hak cipta menunjukkan bahwa....",
  opsi_a: "Hak-hak pengontrol dan distribusi pengetahuan dibatasi",
  opsi_b: "Tidak ada dukungan hukum umum untuk kekayaan intelektual",
  opsi_c: "Banyak dukungan hukum umum untuk kekayaan intelektual",
  opsi_d: "Penerbit sudah memberlakukan hak cipta",
  jawaban: "B",
  rationale: "Pada awal perkembangannya, konsep hak cipta belum mendapat dukungan hukum umum yang kuat terhadap kekayaan intelektual sebagaimana yang dikenal saat ini."
},
{
  id: 81,
  soal: "“Hak Cipta” memberikan hak penuh kepada pemiliknya atas suatu karya. Namun konsep hak cipta ini sebenarnya tetap memiliki....",
  opsi_a: "batasan-batasan tertentu dan pengecualian yang berbeda di setiap negara",
  opsi_b: "batasan-batasan tertentu dan pengecualian yang sama di setiap negara",
  opsi_c: "batasan-batasan tertentu dan pengecualian yang diatur oleh PBB",
  opsi_d: "batasan-batasan tertentu dan pengecualian yang diatur oleh WTO",
  jawaban: "A",
  rationale: "Hak cipta memiliki berbagai batasan dan pengecualian (misalnya fair use/fair dealing) yang pengaturannya dapat berbeda di setiap negara."
},
{
  id: 82,
  soal: "Pengecualian hak cipta dapat dikelompokkan ke dalam kategori tujuan sebagai berikut....",
  opsi_a: "kebebasan berekspresi, akses terhadap pengetahuan, dan penggunaan pribadi",
  opsi_b: "akses terhadap pengetahuan untuk kepentingan publik, kebebasan mereplika, dan penggunaan untuk pendidikan",
  opsi_c: "penggunaan pribadi, berpolitik, dan mengajar",
  opsi_d: "pendidikan, pengajaran, dan pengabdian kepada masyarakat",
  jawaban: "A",
  rationale: "Pengecualian hak cipta umumnya ditujukan untuk mendukung kebebasan berekspresi, akses terhadap pengetahuan, dan penggunaan pribadi yang wajar."
},
{
  id: 83,
  soal: "Dimensi perlindungan hak cipta untuk pemiliknya meliputi....",
  opsi_a: "hak ekonomi, moral, terkait, dan pengalihan hak",
  opsi_b: "hak ekonomi, pedagogik, dan teknologi",
  opsi_c: "hak ekonomi, pengalihan, dan moral",
  opsi_d: "hak ekonomi, sosial, dan moral",
  jawaban: "A",
  rationale: "Perlindungan hak cipta mencakup hak ekonomi, hak moral, hak terkait (related rights), serta pengalihan atau pemindahan hak sesuai ketentuan hukum."
},
{
  id: 84,
  soal: "Seorang penulis novel mengalihkan hak cipta-nya ke suatu perusahaan penerbit untuk pencetakan dan penjualan novelnya. Namun demikian, penerbit tetap mencantumkan nama penulis asli pada novel tersebut ketika mencetak dan memasarkan novel tersebut. Dimensi hak cipta yang dipraktikkan dalam kasus tersebut adalah....",
  opsi_a: "hak pengalihan hak",
  opsi_b: "hak ekonomi",
  opsi_c: "hak moral",
  opsi_d: "hak distribusi",
  jawaban: "C",
  rationale: "Hak moral menjamin bahwa nama pencipta tetap dicantumkan dan diakui sebagai pencipta karya meskipun hak ekonominya telah dialihkan kepada pihak lain."
},
{
  id: 85,
  soal: "Creative Commons memungkinkan pemilik memegang hak eksklusif untuk ....",
  opsi_a: "Mendistribusikan dan mengadaptasi karya kreatif asli terkait karya tersebut",
  opsi_b: "menyalin, mendistribusikan, dan mengadaptasi karya kreatif asli terkait karya tersebut",
  opsi_c: "menyalin dan mendistribuikan karya kreatif asli, termasuk hak ekonomi yang terkait karya tersebut",
  opsi_d: "menyalin, mendistribusikan, dan mengadaptasi karya kreatif asli, termasuk hak ekonomi yang terkait karya tersebut",
  jawaban: "D",
  rationale: "Creative Commons tetap mempertahankan hak cipta pemilik karya, namun memberikan izin tertentu kepada pihak lain untuk menyalin, mendistribusikan, dan/atau mengadaptasi karya sesuai lisensi yang dipilih."
},
{
  id: 86,
  soal: "Creative Commons dan UU hak cipta memberikan alternatif kepada pendidik untuk ....",
  opsi_a: "memperbaiki hak cipta mereka dengan mengubah posisi default 'semua hak cipta' menjadi 'sebagian hak cipta'",
  opsi_b: "memperbaiki hak cipta mereka dengan mengubah posisi default 'sebagian hak cipta' menjadi 'semua hak cipta'",
  opsi_c: "menempatkan karya mereka ke dalam domain privasi",
  opsi_d: "memilih lisensi untuk proses karya kreatif",
  jawaban: "A",
  rationale: "Creative Commons memungkinkan pencipta mengubah pendekatan dari 'all rights reserved' menjadi 'some rights reserved' dengan memberikan izin tertentu kepada pengguna lain."
},
{
  id: 87,
  soal: "Seorang penulis novel yang menulis novel tentang 'Tantangan Angin Kehidupan' memutuskan untuk menggunakan lisensi CC 'Atribusi-TanpaTurunan'. Artinya penulis tersebut....",
  opsi_a: "mengizinkan setiap orang untuk menggunakan novelnya untuk kepentingan apapun tanpa batasan apa-apa selama menyebutkan namanya sebagai referensi",
  opsi_b: "mengizinkan setiap orang untuk menyebarluaskan ulang, baik untuk kepentingan komersial maupun nonkomersial, selama novel tidak diubah dan utuh, dengan pemberian kredit kepadanya",
  opsi_c: "mengizinkan setiap orang untuk membaca dan membuat novel lain selama bukan untuk tujuan komersial dan mencantumkan nama Anda sebagai referensi",
  opsi_d: "mengizinkan setiap orang untuk menggunakan novelnya selama mencantumkan nama Anda sebagai referensi, dan menggunakan lisensi yang sama untuk novel turunan yang dibuatnya",
  jawaban: "B",
  rationale: "Lisensi CC Attribution-NoDerivatives (BY-ND) mengizinkan karya disebarluaskan kembali, termasuk untuk tujuan komersial, selama karya tidak diubah dan pencipta tetap diberi atribusi."
},
{
  id: 88,
  soal: "Seorang guru yang menulis buku berjudul 'Cintailah Lingkungan Sekolah Kamu' memutuskan untuk menggunakan lisensi CC 'Atribusi'. Artinya guru tersebut....",
  opsi_a: "mengizinkan setiap orang untuk menggunakan bukunya untuk kepentingan apapun tanpa batasan apa-apa selama menyebutkan namanya sebagai referensi",
  opsi_b: "mengizinkan setiap orang untuk menggunakan bukunya selama tidak diubah-ubah dan mencantumkan namanya sebagai referensi",
  opsi_c: "mengizinkan setiap orang untuk menggubah, memperbaiki, dan membuat ciptaan turunan selama bukan untuk tujuan komersial dan mencantumkan namanya sebagai referensi",
  opsi_d: "mengizinkan setiap orang untuk menggunakan bukunya selama mencantumkan namanya sebagai referensi, dan menggunakan lisensi yang sama untuk ciptaan turunan yang dibuatnya",
  jawaban: "A",
  rationale: "Lisensi Creative Commons Atribusi (CC BY) mengizinkan siapa saja menggunakan, menyalin, mendistribusikan, mengubah, dan memanfaatkan karya untuk tujuan apa pun, termasuk komersial, selama tetap mencantumkan atribusi kepada pencipta asli."
},
{
  id: 89,
  soal: "Machine-readable adalah ....",
  opsi_a: "lisensi lengkap yang merupakan dokumen hukum terperinci",
  opsi_b: "panduan singkat untuk pemberi dan penerima lisensi",
  opsi_c: "ringkasan kebebasan dan kewajiban utama yang ditulis dalam format yang dapat dibaca oleh mesin",
  opsi_d: "ketentuan lisensi aktual yang mengikat secara hukum",
  jawaban: "C",
  rationale: "Machine-readable adalah versi lisensi yang ditulis dalam format yang dapat diproses oleh komputer atau mesin sehingga sistem dapat mengenali hak dan ketentuan penggunaan suatu karya."
},
{
  id: 90,
  soal: "Commons Deed adalah ....",
  opsi_a: "lisensi lengkap yang merupakan dokumen hukum terperinci",
  opsi_b: "panduan singkat untuk pemberi dan penerima lisensi",
  opsi_c: "versi lisensi yang dapat dibaca mesin",
  opsi_d: "ketentuan lisensi actual yang mengikat secara hukum",
  jawaban: "B",
  rationale: "Commons Deed adalah ringkasan sederhana (human-readable) dari lisensi Creative Commons yang memudahkan pemberi dan penerima lisensi memahami hak dan kewajibannya."
},
{
  id: 91,
  soal: "Unsur unsur kewarganegaraan digital dapat ditunjukkan dengan keterampilan untuk bertransaksi secara aman di dunia digital merupakan bagian dari unsur....",
  opsi_a: "perdagangan digital",
  opsi_b: "kesehatan digital",
  opsi_c: "kecakapan digital",
  opsi_d: "kesopanan digital",
  jawaban: "A",
  rationale: "Bertransaksi secara aman di dunia digital merupakan bagian dari Digital Commerce (perdagangan digital), yaitu kemampuan melakukan aktivitas jual beli dan transaksi elektronik secara aman dan bertanggung jawab."
},
{
  id: 92,
  soal: "Sebagai warga digital, Anda harus memiliki beberapa atribut antara lain kecuali....",
  opsi_a: "literasi digital",
  opsi_b: "literasi informasi",
  opsi_c: "kesantunan digital",
  opsi_d: "literasi teknologi informasi",
  jawaban: "D",
  rationale: "Atribut utama warga digital mencakup literasi digital, literasi informasi, dan kesantunan digital. Literasi teknologi informasi tidak termasuk atribut inti yang umum digunakan dalam kerangka digital citizenship."
},
{
  id: 93,
  soal: "Unsur unsur kewarganegaraan digital dapat ditunjukkan dengan keterampilan untuk menjaga privasi Anda secara aman di dunia digital merupakan bagian dari unsur....",
  opsi_a: "perdagangan digital",
  opsi_b: "hukum digital",
  opsi_c: "kecakapan digital",
  opsi_d: "keamanan digital",
  jawaban: "D",
  rationale: "Menjaga privasi, data pribadi, akun, dan keamanan saat beraktivitas di internet merupakan bagian dari unsur Digital Security (keamanan digital)."
},
{
  id: 94,
  soal: "Asumsi dasar yang harus dipegang dalam berinteraksi secara online adalah....",
  opsi_a: "aman",
  opsi_b: "sederhana",
  opsi_c: "dapat dibaca orang lain",
  opsi_d: "rahasia",
  jawaban: "C",
  rationale: "Dalam interaksi digital, kita harus berasumsi bahwa informasi yang dibagikan secara online dapat dilihat atau dibaca oleh orang lain, sehingga perlu berhati-hati dalam membagikan data."
},
{
  id: 95,
  soal: "Jejak digital seseorang dalam transaksi elektronik tidak dapat hilang, jejak digital tersebut antara lain ditinggalkan pada saat, kecuali....",
  opsi_a: "mengakses komputer pribadi",
  opsi_b: "mengakses media sosial",
  opsi_c: "belanja online",
  opsi_d: "mengakses data pribadi",
  jawaban: "A",
  rationale: "Jejak digital umumnya terbentuk saat melakukan aktivitas online seperti media sosial, transaksi belanja online, atau mengakses layanan berbasis internet. Mengakses komputer pribadi secara lokal tidak selalu meninggalkan jejak digital di internet."
},
{
  id: 96,
  soal: "Atribut warga digital yang berusaha untuk mencegah agar mereka tidak terjerumus dalam cyberbullying atau hoax termasuk dalam atribut....",
  opsi_a: "hak dan tanggung jawab digital",
  opsi_b: "keamanan digital dan privasi",
  opsi_c: "hukum digital",
  opsi_d: "kesopanan digital",
  jawaban: "D",
  rationale: "Kesopanan digital (digital etiquette) mendorong perilaku yang santun, bertanggung jawab, serta menghindari cyberbullying dan penyebaran hoaks di lingkungan digital."
},
{
  id: 97,
  soal: "Kesehatan online dapat ditujukkan dengan bagaimana Anda dapat melindungi data privasi dari orang lain melalui transaksi surat elektronik berbentuk 'spam' dengan jalan....",
  opsi_a: "menghindari mempublikasikan email",
  opsi_b: "mengenkripsi email",
  opsi_c: "membuat email palsu",
  opsi_d: "membatasi berinteraksi dengan email",
  jawaban: "A",
  rationale: "Salah satu cara efektif menghindari spam dan melindungi privasi adalah tidak mempublikasikan alamat email secara sembarangan di internet."
},
{
  id: 98,
  soal: "Seseorang yang bertransaksi dengan Internet dapat menjadi subjek dan juga objek dari informasi yang akan menyebarkan identitas online-nya, sehingga sebaiknya seseorang....",
  opsi_a: "menggunakan nama samaran",
  opsi_b: "membatasi berinteraksi dengan internet",
  opsi_c: "menjaga privasi",
  opsi_d: "memproteksi diri",
  jawaban: "C",
  rationale: "Dalam dunia digital, identitas dan data pribadi dapat tersebar dengan mudah. Oleh karena itu, menjaga privasi merupakan langkah utama untuk melindungi identitas online."
},

];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};
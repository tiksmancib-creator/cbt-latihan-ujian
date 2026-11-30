// BANK SOAL INFORMATIKA KELAS X (FASE E)
// Materi: Berpikir Komputasional, Sistem Komputer & CPU, serta Dampak Sosial Informatika
// 60 Soal Lengkap beserta Kunci Jawaban Statis

const examConfig = {
  title: "CBT INFORMATIKA KELAS X",
  subject: "Berpikir Komputasional, Sistem Komputer & Dampak Sosial",
  durationMinutes: 90, // Durasi 90 menit untuk 60 soal
  passingGrade: 75,
};

const questionsData = [
  // --- BAGIAN A: 30 SOAL LATIHAN MANDIRI ---
  {
    id: 1,
    category: "Berpikir Komputasional",
    question: "Panitia class meeting SMA Negeri 1 Cibingbin kewalahan menyiapkan lomba futsal, cerdas cermat, dan pentas musik secara bersamaan. Ketua panitia lalu membagi pekerjaan menjadi seksi acara, seksi perlengkapan, seksi keamanan, dan seksi publikasi. Langkah ketua panitia tersebut merupakan contoh penerapan pilar ....",
    options: {
      A: "Abstraksi",
      B: "Pengenalan pola",
      C: "Dekomposisi",
      D: "Algoritma",
      E: "Kompilasi"
    },
    correctAnswer: "C",
    explanation: "Dekomposisi adalah teknik memecah masalah yang kompleks menjadi bagian-bagian yang lebih kecil dan lebih mudah dikelola."
  },
  {
    id: 2,
    category: "Berpikir Komputasional",
    question: "Riko memperhatikan bahwa setiap kali ia memesan makanan lewat aplikasi daring yang berbeda, tahapannya selalu sama: memilih restoran, memilih menu, menentukan alamat, memilih metode bayar, lalu menunggu kurir. Pemahaman Riko terhadap kesamaan alur di berbagai aplikasi tersebut disebut ....",
    options: {
      A: "Dekomposisi",
      B: "Abstraksi",
      C: "Algoritma",
      D: "Pengenalan pola",
      E: "Enkripsi"
    },
    correctAnswer: "D",
    explanation: "Pengenalan pola (pattern recognition) adalah kemampuan melihat persamaan, kesamaan karakteristik, atau pola berulang pada berbagai situasi."
  },
  {
    id: 3,
    category: "Berpikir Komputasional",
    question: "Dalam pembuatan kartu pelajar digital, petugas tata usaha hanya mengumpulkan data berupa nama lengkap, NISN, tempat/tanggal lahir, dan foto formal, sementara informasi seperti warna kesukaan dan hobi tidak dicatat. Proses menyaring informasi yang relevan saja ini dikenal sebagai ....",
    options: {
      A: "Abstraksi",
      B: "Dekomposisi",
      C: "Algoritma",
      D: "Pengenalan pola",
      E: "Iterasi"
    },
    correctAnswer: "A",
    explanation: "Abstraksi adalah pilar yang fokus memilah dan memusatkan perhatian pada informasi esensial serta mengabaikan detail yang tidak relevan."
  },
  {
    id: 4,
    category: "Berpikir Komputasional",
    question: "Ibu menulis resep membuat teh manis di secarik kertas: (1) siapkan gelas, (2) masukkan teh celup dan gula, (3) tuangkan air panas, (4) aduk hingga gula larut, (5) angkat kantong teh dan sajikan. Urutan langkah yang logis dan sistematis tersebut mencerminkan pilar ....",
    options: {
      A: "Dekomposisi",
      B: "Pengenalan pola",
      C: "Abstraksi",
      D: "Algoritma",
      E: "Evaluasi"
    },
    correctAnswer: "D",
    explanation: "Algoritma adalah rancangan langkah-langkah terurut, logis, dan terencana untuk menyelesaikan masalah atau mencapai tujuan tertentu."
  },
  {
    id: 5,
    category: "Berpikir Komputasional",
    question: "Fajar ingin tiba di gerbang sekolah sebelum pukul 06.30 WIB. Ia mengatur jadwal pagi mulai bangun pukul 05.00, mandi, sarapan, memeriksa buku pelajaran, hingga berangkat pukul 06.00. Tindakan Fajar membuktikan bahwa berpikir komputasional ....",
    options: {
      A: "Hanya dapat dilakukan di depan komputer atau laptop",
      B: "Selalu membutuhkan kemampuan menulis kode pemrograman",
      C: "Dapat diterapkan untuk menyelesaikan masalah sehari-hari secara terstruktur",
      D: "Hanya berguna bagi ilmuwan komputer di laboratorium",
      E: "Mengharuskan penggunaan kecerdasan buatan di setiap kegiatan"
    },
    correctAnswer: "C",
    explanation: "Berpikir komputasional merupakan keterampilan berpikir terstruktur yang dapat diterapkan oleh siapa saja untuk memecahkan masalah praktis sehari-hari."
  },
  {
    id: 6,
    category: "Berpikir Komputasional",
    question: "Sebuah tim pengembang membuat aplikasi toko buku sekolah dengan memisahkan fitur pencarian buku, keranjang belanja, pembayaran, dan riwayat transaksi ke dalam modul terpisah. Tujuan utama pemisahan modul ini adalah ....",
    options: {
      A: "Mengabaikan data pembeli yang tidak penting",
      B: "Menyamakan tampilan aplikasi dengan media sosial",
      C: "Membuat sistem yang besar lebih mudah dikelola dan dikembangkan satu per satu",
      D: "Menghapus kebutuhan akan langkah kerja yang berurutan",
      E: "Menggantikan seluruh peran penjaga toko dengan robot"
    },
    correctAnswer: "C",
    explanation: "Modularitas (penerapan dekomposisi) bertujuan membagi program besar menjadi unit-unit kecil independen agar lebih mudah dirancang, diuji, dan dikelola."
  },
  {
    id: 7,
    category: "Berpikir Komputasional",
    question: "Saat menganalisis penyebab keterlambatan pengiriman paket, seorang kurir hanya fokus pada jarak tempuh, kondisi cuaca, dan kepadatan lalu lintas, tanpa mempermasalahkan warna kotak kemasan paket. Sikap kurir tersebut sejalan dengan prinsip ....",
    options: {
      A: "Dekomposisi",
      B: "Abstraksi",
      C: "Algoritma",
      D: "Pengenalan pola",
      E: "Simulasi"
    },
    correctAnswer: "B",
    explanation: "Mengabaikan detail warna kemasan dan berfokus pada faktor utama keterlambatan (jarak, cuaca, macet) adalah bentuk nyata dari abstraksi."
  },
  {
    id: 8,
    category: "Berpikir Komputasional",
    question: "Mira melihat grafik jumlah pengunjung perpustakaan sekolah selama tiga bulan terakhir. Setiap hari Senin dan Kamis, jumlah pengunjung selalu melonjak tinggi dibandingkan hari lainnya. Kemampuan Mira membaca kecenderungan berulang tersebut termasuk pilar ....",
    options: {
      A: "Pengenalan pola",
      B: "Dekomposisi",
      C: "Abstraksi",
      D: "Algoritma",
      E: "Debugging"
    },
    correctAnswer: "A",
    explanation: "Membaca pola lonjakan pengunjung yang terjadi berulang secara periodik (Senin & Kamis) merupakan penerapan pilar pengenalan pola."
  },
  {
    id: 9,
    category: "Berpikir Komputasional",
    question: "Seorang siswa menulis petunjuk menyalakan komputer di lab: (1) tekan tombol power pada monitor, (2) tekan tombol power pada CPU, (3) pastikan kabel listrik terhubung ke stopkontak, (4) tunggu hingga layar masuk ke desktop. Petunjuk tersebut kurang tepat secara algoritmis karena ....",
    options: {
      A: "Tidak mencantumkan merek monitor yang digunakan",
      B: "Urutan langkahnya tidak logis karena kabel listrik seharusnya dipastikan terhubung terlebih dahulu",
      C: "Terlalu banyak menggunakan istilah perangkat keras",
      D: "Menggabungkan fungsi monitor dan printer secara bersamaan",
      E: "Tidak membagi komputer menjadi beberapa komponen kecil"
    },
    correctAnswer: "B",
    explanation: "Ciri utama algoritma adalah keterurutan yang logis. Perangkat listrik tidak dapat dinyalakan sebelum kabel terhubung ke sumber daya."
  },
  {
    id: 10,
    category: "Berpikir Komputasional",
    question: "Seorang guru Informatika berpesan, \"Komputer yang cerdas lahir dari manusia yang berpikir sistematis.\" Pesan ini bermakna bahwa ....",
    options: {
      A: "Komputer mampu membuat logika sendiri tanpa bantuan manusia",
      B: "Keempat pilar berpikir komputasional saling melengkapi untuk membantu manusia memecahkan masalah secara efektif",
      C: "Manusia tidak perlu belajar logika karena sudah ada kecerdasan buatan",
      D: "Pemrograman hanya bergantung pada kecepatan perangkat keras",
      E: "Masalah di dunia nyata tidak bisa diselesaikan dengan pendekatan sistematis"
    },
    correctAnswer: "B",
    explanation: "Komputer hanyalah alat eksekutor, kecerdasan sistem berakar dari kecakapan manusia dalam menerapkan pilar komputasional secara sinergis."
  },
  {
    id: 11,
    category: "Sistem Komputer & CPU",
    question: "Ketika Nadia mengetik tugas makalah menggunakan keyboard, karakter huruf langsung tampil pada layar monitor. Dalam siklus kerja sistem komputer, peran keyboard dan monitor secara berurutan adalah ....",
    options: {
      A: "Process dan Storage",
      B: "Input dan Output",
      C: "Output dan Input",
      D: "Storage dan Process",
      E: "Input dan Storage"
    },
    correctAnswer: "B",
    explanation: "Keyboard berfungsi memasukkan data teks (input device) sedangkan monitor menampilkan hasil visualnya kepada pengguna (output device)."
  },
  {
    id: 12,
    category: "Sistem Komputer & CPU",
    question: "Di dalam dapur restoran yang sibuk, manajer dapur mengatur pembagian tugas juru masak, piring racik menampung bahan siap olah agar mudah dijangkau, dan koki memasak bahan menjadi hidangan. Pada sistem kerja CPU, fungsi koki yang mengolah bahan menjadi hasil serupa dengan ....",
    options: {
      A: "Control Unit (CU)",
      B: "Register",
      C: "Arithmetic Logic Unit (ALU)",
      D: "Hard Disk Drive (HDD)",
      E: "Power Supply"
    },
    correctAnswer: "C",
    explanation: "ALU (Arithmetic Logic Unit) bertugas melakukan operasi perhitungan dan manipulasi logika/data secara langsung, sama seperti peran koki yang mengolah bahan."
  },
  {
    id: 13,
    category: "Sistem Komputer & CPU",
    question: "Dani membuka banyak tab peramban dan aplikasi pengolah kata secara bersamaan tanpa menekan tombol simpan (save). Ketika aliran listrik tiba-tiba terputus, seluruh hasil ketikan terbarunya hilang saat komputer dinyalakan kembali. Hal ini terjadi karena data aktif tersebut tersimpan di ....",
    options: {
      A: "SSD yang bersifat permanen",
      B: "HDD yang bekerja seperti lemari arsip",
      C: "RAM yang bersifat sementara (volatile) dan bergantung pada daya listrik",
      D: "Flash drive eksternal",
      E: "Monitor LED"
    },
    correctAnswer: "C",
    explanation: "RAM bersifat volatile, artinya data yang ada di dalamnya akan langsung hilang begitu pasokan daya listrik terputus."
  },
  {
    id: 14,
    category: "Sistem Komputer & CPU",
    question: "Pelatih tim sepak bola memberikan instruksi taktik dari pinggir lapangan agar seluruh pemain bergerak sesuai rencana permainan. Di dalam arsitektur CPU, komponen yang bertugas mengatur dan mengarahkan jalannya seluruh operasi seperti pelatih tersebut adalah ....",
    options: {
      A: "ALU",
      B: "CU (Control Unit)",
      C: "Register",
      D: "GPU",
      E: "Scanner"
    },
    correctAnswer: "B",
    explanation: "Control Unit (CU) berfungsi mengambil instruksi, mendekodekannya, serta mengarahkan dan mengatur lalu lintas aliran data pada seluruh bagian CPU."
  },
  {
    id: 15,
    category: "Sistem Komputer & CPU",
    question: "Seorang fotografer ingin memindahkan ribuan foto hasil pemotretan dari kartu memori kamera ke komputer agar tersimpan aman dalam jangka panjang walaupun komputer dimatikan. Media penyimpanan yang paling tepat untuk kebutuhan arsip jangka panjang tersebut adalah ....",
    options: {
      A: "Register",
      B: "RAM",
      C: "SSD atau HDD",
      D: "Control Unit",
      E: "Mikrofon"
    },
    correctAnswer: "C",
    explanation: "SSD dan HDD adalah secondary storage non-volatile yang dirancang untuk menyimpan data secara permanen dalam kapasitas besar."
  },
  {
    id: 16,
    category: "Sistem Komputer & CPU",
    question: "Dalam sebuah lomba desain grafis, komputer peserta dilengkapi dengan keyboard, mouse, scanner, dan mikrofon. Keempat perangkat tersebut dikelompokkan dalam satu kategori yang sama karena berfungsi untuk ....",
    options: {
      A: "Menampilkan hasil olahan gambar ke layar",
      B: "Menyimpan berkas desain secara permanen",
      C: "Memasukkan berbagai bentuk data dan perintah ke dalam komputer",
      D: "Melakukan perhitungan aritmetika dan logika biner",
      E: "Mencetak poster ke atas kertas"
    },
    correctAnswer: "C",
    explanation: "Keyboard, mouse, scanner, dan mikrofon semuanya adalah perangkat masukan (input devices) yang mentransmisikan data atau instruksi ke komputer."
  },
  {
    id: 17,
    category: "Sistem Komputer & CPU",
    question: "Saat siswa menekan satu tombol huruf pada keyboard, sinyal dikirimkan ke CPU, diolah oleh ALU di bawah kendali CU, ditampung sementara di RAM, lalu dirender oleh GPU hingga muncul di layar dalam hitungan milidetik. Fakta ini menunjukkan bahwa ....",
    options: {
      A: "Layar monitor bekerja lebih dulu sebelum tombol ditekan",
      B: "Komponen input, pemroses, memori sementara, dan output bekerja sama secara sangat cepat",
      C: "SSD selalu menggantikan tugas GPU dalam menampilkan gambar",
      D: "Keyboard melakukan perhitungan logika tanpa melibatkan CPU",
      E: "Prosesor bekerja secara terpisah tanpa jalur komunikasi dengan memori"
    },
    correctAnswer: "B",
    explanation: "Sistem komputer merupakan integrasi selaras antarsub-sistem (input, pemroses, memori, output) yang bekerja dengan sinkronisasi tinggi."
  },
  {
    id: 18,
    category: "Sistem Komputer & CPU",
    question: "Ibu guru membandingkan RAM dengan meja kerja dan SSD dengan lemari arsip. Maksud dari perbandingan tersebut adalah ....",
    options: {
      A: "RAM dipakai untuk menyimpan dokumen bertahun-tahun, sedangkan SSD hanya untuk pekerjaan sesaat",
      B: "RAM menampung data pekerjaan yang sedang aktif diakses secara cepat, sedangkan SSD menyimpan berkas secara permanen",
      C: "Meja kerja dan lemari arsip sama-sama menghapus isinya saat lampu ruangan dimatikan",
      D: "SSD memiliki kecepatan akses lebih tinggi daripada register di dalam CPU",
      E: "RAM dan SSD keduanya termasuk kelompok perangkat keluaran (output device)"
    },
    correctAnswer: "B",
    explanation: "Meja kerja (RAM) digunakan untuk menaruh dokumen yang sedang aktif dikerjakan, sedangkan lemari arsip (SSD) menyimpan dokumen secara permanen."
  },
  {
    id: 19,
    category: "Sistem Komputer & CPU",
    question: "Di dalam CPU terdapat memori berukuran sangat kecil namun memiliki kecepatan akses paling tinggi untuk menyimpan data sementara yang sedang langsung diproses. Komponen internal CPU yang dimaksud adalah ....",
    options: {
      A: "Register",
      B: "Hard disk",
      C: "Flash drive",
      D: "Printer",
      E: "Speaker"
    },
    correctAnswer: "A",
    explanation: "Register adalah memori berkecepatan paling tinggi yang terletak langsung di dalam prosesor untuk menahan operand dan instruksi saat dieksekusi."
  },
  {
    id: 20,
    category: "Sistem Komputer & CPU",
    question: "Untuk keperluan rapat daring, siswa membutuhkan perangkat yang dapat mengeluarkan suara lawan bicara serta menampilkan dokumen secara visual. Perangkat keras keluaran (output device) yang digunakan untuk fungsi tersebut adalah ....",
    options: {
      A: "Mikrofon dan scanner",
      B: "Speaker dan monitor",
      C: "Mouse dan keyboard",
      D: "CPU dan motherboard",
      E: "RAM dan SSD"
    },
    correctAnswer: "B",
    explanation: "Speaker mengeluarkan audio hasil decoding suara, dan monitor memproyeksikan visual antarmuka rapat daring."
  },
  {
    id: 21,
    category: "Dampak Sosial Informatika",
    question: "Pada abad ke-19, Ada Lovelace menulis serangkaian instruksi untuk Analytical Engine milik Charles Babbage dan memprediksi mesin tersebut kelak mampu mengolah musik serta gambar. Kontribusi besar Ada Lovelace tersebut menjadikannya dikenal dalam sejarah sebagai ....",
    options: {
      A: "Penemu tabung hampa generasi pertama",
      B: "Programmer pertama di dunia",
      C: "Pencipta jaringan internet nirkabel",
      D: "Perancang sistem operasi ponsel pintar",
      E: "Penemu mikroprosesor VLSI"
    },
    correctAnswer: "B",
    explanation: "Augusta Ada Lovelace diakui sebagai programmer pertama di dunia karena menulis algoritma komputer pertama yang dimaksudkan untuk dijalankan pada mesin Babbage."
  },
  {
    id: 22,
    category: "Dampak Sosial Informatika",
    question: "Pada era 1980-an, kantor-kantor mulai mengganti mesin tik manual dengan komputer personal (PC). Kecepatan pembuatan surat meningkat drastis, tetapi pegawai yang tidak mau belajar komputer terancam tergantikan. Pelajaran penting dari peristiwa ini adalah ....",
    options: {
      A: "Teknologi komputer selalu merugikan dunia perkantoran",
      B: "Kemajuan teknologi meningkatkan efisiensi sekaligus menuntut adaptasi keterampilan tenaga kerja",
      C: "Mesin tik manual jauh lebih cepat dibandingkan komputer personal",
      D: "Komputer hanya cocok digunakan oleh lembaga militer saja",
      E: "Perkembangan teknologi tidak pernah memengaruhi jenis pekerjaan manusia"
    },
    correctAnswer: "B",
    explanation: "Perkembangan teknologi informatika mendorong efisiensi kerja tinggi sekaligus mewajibkan sumber daya manusia untuk terus meningkatkan literasi dan keterampilannya."
  },
  {
    id: 23,
    category: "Dampak Sosial Informatika",
    question: "Pak Hendra berjualan keripik singkong di kampungnya. Setelah ia memasarkan produknya melalui marketplace dan menyediakan pembayaran digital QRIS, pembelinya meluas hingga ke luar kota. Perubahan usaha Pak Hendra menunjukkan dampak positif informatika pada bidang ....",
    options: {
      A: "Keamanan jaringan militer",
      B: "Ekonomi digital dan perluasan akses pasar UMKM",
      C: "Arsitektur komputer tabung hampa",
      D: "Pemantauan emisi karbon atmosfer",
      E: "Perlindungan hak cipta perangkat lunak berbayar"
    },
    correctAnswer: "B",
    explanation: "Teknologi digital seperti marketplace dan sistem pembayaran QRIS memperluas jangkauan pasar pelaku UMKM tanpa batasan geografis."
  },
  {
    id: 24,
    category: "Dampak Sosial Informatika",
    question: "Sinta menerima pesan WhatsApp dari nomor tidak dikenal yang mengaku sebagai pihak bank dan memintanya mengeklik tautan untuk mengisi username, password, serta kode OTP. Modus penipuan yang menyamar sebagai institusi resmi untuk mencuri data sensitif ini disebut ....",
    options: {
      A: "Cyberbullying",
      B: "Phishing / social engineering",
      C: "Open source",
      D: "Cloud computing",
      E: "Smart city"
    },
    correctAnswer: "B",
    explanation: "Phishing adalah bentuk rekayasa sosial (social engineering) dengan menyamar sebagai entitas terpercaya guna mengelabui korban agar memberikan informasi rahasia."
  },
  {
    id: 25,
    category: "Dampak Sosial Informatika",
    question: "Agar akun surel dan media sosialnya tidak mudah dibobol peretas, Dimas mengaktifkan verifikasi dua langkah (Two-Factor Authentication), menggunakan pengelola kata sandi (password manager), dan rutin memperbarui aplikasi. Upaya Dimas merupakan contoh nyata dari ....",
    options: {
      A: "Pelanggaran Undang-Undang ITE",
      B: "Langkah proteksi mandiri dalam keamanan siber",
      C: "Penyebaran rekam jejak digital negatif",
      D: "Penerapan konsep gig economy",
      E: "Penggunaan lisensi Creative Commons"
    },
    correctAnswer: "B",
    explanation: "Mengaktifkan 2FA, password manager, dan software update merupakan pilar dasar kebiasaan keamanan siber (cyber hygiene) personal."
  },
  {
    id: 26,
    category: "Dampak Sosial Informatika",
    question: "Sebelum diterima bekerja di sebuah perusahaan teknologi, rekam jejak media sosial pelamar diperiksa oleh tim rekrutmen. Pelamar yang sering mengunggah ujaran kebencian dan perundungan daring gagal lolos seleksi. Hal ini membuktikan sifat utama rekam jejak digital (digital footprint), yaitu ....",
    options: {
      A: "Otomatis hilang setelah akun ditutup selama seminggu",
      B: "Bersifat permanen, sulit dihapus, dan dapat memengaruhi reputasi serta masa depan seseorang",
      C: "Hanya tercatat jika pengguna memakai komputer kantor",
      D: "Tidak pernah berdampak pada dunia akademik maupun karier",
      E: "Hanya berisi riwayat unduhan aplikasi resmi"
    },
    correctAnswer: "B",
    explanation: "Jejak digital bersifat persisten, tersimpan di berbagai server publik/arsip web, dan dapat dijadikan tolok ukur integritas serta etika seseorang di masa depan."
  },
  {
    id: 27,
    category: "Dampak Sosial Informatika",
    question: "Pemerintah kota memasang sensor kualitas udara berbasis IoT dan menggunakan analisis big data untuk memantau emisi karbon serta memprediksi potensi banjir. Pemanfaatan informatika tersebut mendukung pencapaian tujuan pembangunan berkelanjutan (SDGs), khususnya ....",
    options: {
      A: "SDG 4 (Pendidikan Berkualitas)",
      B: "SDG 13 (Penanganan Perubahan Iklim)",
      C: "SDG 8 (Pekerjaan Layak dan Pertumbuhan Ekonomi)",
      D: "SDG 2 (Tanpa Kelaparan)",
      E: "SDG 1 (Tanpa Kemiskinan)"
    },
    correctAnswer: "B",
    explanation: "Pemantauan emisi karbon dan pencegahan bencana hidrometeorologi secara langsung berkontribusi pada SDG 13 (Climate Action / Penanganan Perubahan Iklim)."
  },
  {
    id: 28,
    category: "Dampak Sosial Informatika",
    question: "Siswa di daerah kepulauan terpencil kini dapat mengikuti kursus daring terbuka (MOOCs) dan mengakses materi pelajaran berkualitas melalui platform EdTech. Peran informatika dalam kasus ini selaras dengan ....",
    options: {
      A: "SDG 4 (Pendidikan Berkualitas)",
      B: "SDG 11 (Kota dan Komunitas Berkelanjutan)",
      C: "SDG 13 (Penanganan Perubahan Iklim)",
      D: "Hukum perlindungan paten perangkat keras",
      E: "Sistem kerja tabung hampa generasi pertama"
    },
    correctAnswer: "A",
    explanation: "Platform edukasi daring membuka akses pembelajaran inklusif dan merata bagi siapa saja, selaras dengan tujuan SDG 4 (Quality Education)."
  },
  {
    id: 29,
    category: "Dampak Sosial Informatika",
    question: "Sebuah perusahaan rintisan ingin memastikan aplikasi belanja daringnya memiliki tampilan antarmuka yang nyaman, tombol yang mudah dipahami pengguna baru, serta alur navigasi yang intuitif. Profesi bidang informatika yang paling bertanggung jawab pada tugas tersebut adalah ....",
    options: {
      A: "Cyber Security Specialist",
      B: "UI/UX Designer",
      C: "Data Scientist",
      D: "Network Administrator",
      E: "Hardware Technician"
    },
    correctAnswer: "B",
    explanation: "UI/UX Designer bertugas merancang User Interface (antarmuka visual) dan User Experience (pengalaman alur penggunaan) agar mudah dan nyaman dinikmati pengguna."
  },
  {
    id: 30,
    category: "Dampak Sosial Informatika",
    question: "Di Indonesia, tindakan menyebarkan berita bohong (hoaks), pencemaran nama baik melalui media elektronik, peretasan akun, serta penipuan transaksi daring diatur secara hukum dalam ....",
    options: {
      A: "Undang-Undang ITE (UU No. 1 Tahun 2024 perubahan atas UU No. 11 Tahun 2008)",
      B: "Lisensi Creative Commons",
      C: "Prinsip Stored-Program Von Neumann",
      D: "Protokol gig economy",
      E: "Pedoman Analytical Engine"
    },
    correctAnswer: "A",
    explanation: "Undang-Undang Informasi dan Transaksi Elektronik (UU ITE) merupakan payung hukum utama di Indonesia yang mengatur aktivitas siber dan transaksi elektronik."
  },

  // --- BAGIAN B: 30 SOAL SIMULASI UJIAN ---
  {
    id: 31,
    category: "Berpikir Komputasional",
    question: `Perhatikan pernyataan berikut mengenai karakteristik berpikir komputasional:<br>
1) Merupakan metode berpikir sistematis dalam menguraikan masalah kompleks menjadi bagian yang lebih terkelola.<br>
2) Wajib melibatkan penulisan sintaks bahasa pemrograman tingkat tinggi.<br>
3) Menghasilkan rancangan solusi yang dapat dijalankan secara efisien oleh manusia maupun sistem komputer.<br>
4) Berfokus pada pencarian kesamaan pola dan penyaringan informasi esensial.<br><br>
Pernyataan yang tepat mengenai hakikat berpikir komputasional ditunjukkan oleh nomor ....`,
    options: {
      A: "1, 2, dan 3",
      B: "1, 2, dan 4",
      C: "1, 3, dan 4",
      D: "2, 3, dan 4",
      E: "1, 2, 3, dan 4"
    },
    correctAnswer: "C",
    explanation: "Berpikir komputasional tidak wajib melibatkan penulisan kode pemrograman (poin 2 salah). Poin 1, 3, dan 4 adalah pilar dan esensi berpikir komputasional."
  },
  {
    id: 32,
    category: "Berpikir Komputasional",
    question: "Dalam rekayasa perangkat lunak, arsitek sistem memecah proyek pembangunan portal akademik sekolah menjadi subsistem autentikasi pengguna, pengelolaan nilai, presensi harian, dan pelaporan rapor. Pendekatan perancangan tersebut mengimplementasikan pilar dekomposisi karena ....",
    options: {
      A: "Mengeliminasi seluruh atribut siswa yang tidak berkaitan dengan nilai rapor",
      B: "Mengidentifikasi kesamaan struktur database antara sekolah dasar dan sekolah menengah",
      C: "Mereduksi kompleksitas sistem besar menjadi komponen-komponen fungsional yang lebih kecil",
      D: "Menyusun urutan eksekusi kode dari baris pertama hingga baris terakhir secara sekuensial",
      E: "Menggantikan validasi manual dengan algoritma kecerdasan buatan"
    },
    correctAnswer: "C",
    explanation: "Dekomposisi bertujuan memecah masalah/sistem raksasa menjadi subsistem fungsional mandiri yang lebih mudah dirancang dan diuji."
  },
  {
    id: 33,
    category: "Berpikir Komputasional",
    question: "Seorang analis data transportasi mengamati bahwa kemacetan di persimpangan jalan utama selalu meningkat tajam pada rentang pukul 06.45–07.30 WIB setiap hari kerja, namun melandai pada akhir pekan. Berdasarkan temuan tersebut, ia merekomendasikan penyesuaian durasi lampu lalu lintas otomatis pada jam sibuk hari kerja. Langkah analis tersebut menunjukkan keterkaitan antara pilar ....",
    options: {
      A: "Abstraksi dan dekomposisi",
      B: "Pengenalan pola dan perancangan algoritma solusi",
      C: "Dekomposisi dan penghapusan data historis",
      D: "Enkripsi data dan kompilasi program",
      E: "Komputasi awan dan perakitan perangkat keras"
    },
    correctAnswer: "B",
    explanation: "Mengenali jam sibuk berulang merupakan pilar pengenalan pola, sedangkan merancang penyesuaian durasi otomatis lampu lalu lintas adalah rancangan algoritma solusi."
  },
  {
    id: 34,
    category: "Berpikir Komputasional",
    question: `Perhatikan tabel identifikasi data pada perancangan sistem peminjaman buku perpustakaan berikut:<br>
<div class="my-2 overflow-x-auto text-xs sm:text-sm">
  <table class="w-full border-collapse border border-slate-300">
    <thead>
      <tr class="bg-slate-100">
        <th class="border border-slate-300 p-2 text-left">Kelompok Data A (Digunakan)</th>
        <th class="border border-slate-300 p-2 text-left">Kelompok Data B (Diabaikan)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-2">Nomor Induk Siswa, Nama, Kode Buku, Tanggal Pinjam, Tanggal Kembali</td>
        <td class="border border-slate-300 p-2">Tinggi Badan, Golongan Darah, Hobi, Ukuran Sepatu</td>
      </tr>
    </tbody>
  </table>
</div>
Dasar pertimbangan pemilahan data antara Kelompok A dan Kelompok B pada tabel tersebut merupakan implementasi prinsip ....`,
    options: {
      A: "Dekomposisi struktural",
      B: "Pengenalan pola berulang",
      C: "Abstraksi informasi esensial",
      D: "Algoritma percabangan",
      E: "Validasi perangkat keras"
    },
    correctAnswer: "C",
    explanation: "Menyaring data yang esensial (Kelompok A) dan membuang detail yang tidak dibutuhkan untuk peminjaman buku (Kelompok B) merupakan definisi abstraksi."
  },
  {
    id: 35,
    category: "Berpikir Komputasional",
    question: `Diketahui langkah-langkah algoritma untuk menghitung luas persegi panjang adalah sebagai berikut:<br>
1) Mulai<br>
2) Masukkan nilai panjang (P) dan lebar (L)<br>
3) Hitung Luas = P × L<br>
4) Tampilkan hasil Luas<br>
5) Selesai<br><br>
Apabila langkah nomor (3) dan nomor (4) ditukar urutannya, dampak logis yang terjadi pada sistem adalah ....`,
    options: {
      A: "Program tetap menampilkan hasil luas yang akurat karena perkalian bersifat komutatif",
      B: "Sistem akan menampilkan nilai Luas yang belum dihitung atau kosong sehingga solusi gagal tercapai",
      C: "Nilai panjang dan lebar otomatis berubah menjadi bilangan negatif",
      D: "Komputer akan memecah rumus perkalian menjadi dua sub-program terpisah",
      E: "Proses input tidak lagi diperlukan sebelum program selesai"
    },
    correctAnswer: "B",
    explanation: "Variabel 'Luas' belum memiliki nilai yang dihitung bila langkah 4 dijalankan sebelum langkah 3, sehingga output akan kosong atau error."
  },
  {
    id: 36,
    category: "Berpikir Komputasional",
    question: "Berpikir komputasional dipandang sebagai fondasi penting sebelum seseorang mempelajari pemrograman dan kecerdasan buatan (Artificial Intelligence) karena ....",
    options: {
      A: "Bahasa pemrograman tidak memiliki aturan sintaks apabila programmer sudah berpikir logis",
      B: "Seluruh algoritma kecerdasan buatan bekerja tanpa memerlukan data masukan dari manusia",
      C: "Kemampuan merumuskan masalah secara terstruktur dan menyusun alur logika menjadi dasar dalam membangun instruksi komputer",
      D: "Kecerdasan buatan hanya dapat dijalankan pada komputer generasi tabung hampa",
      E: "Pemrograman modern tidak lagi membutuhkan tahapan pengujian dan perbaikan kesalahan"
    },
    correctAnswer: "C",
    explanation: "Sebelum menulis kode dalam bahasa apapun, programmer harus mampu memahami dan menyusun algoritma logika pemecahan masalah secara terstruktur."
  },
  {
    id: 37,
    category: "Berpikir Komputasional",
    question: "Dalam situasi darurat kebakaran di gedung bertingkat, tim keselamatan menyusun prosedur evakuasi: (1) bunyikan alarm peringatan, (2) arahkan penghuni menuju tangga darurat terdekat, (3) larang penggunaan lift, (4) kumpulkan penghuni di titik kumpul luar gedung, (5) lakukan pendataan jumlah orang. Penyusunan prosedur baku tersebut menegaskan bahwa algoritma memiliki ciri utama berupa ....",
    options: {
      A: "Langkah yang acak dan bergantung pada situasi sesaat",
      B: "Urutan instruksi yang jelas, terurut, logis, dan bertujuan menyelesaikan suatu permasalahan",
      C: "Penyaringan seluruh identitas penghuni gedung sebelum alarm dibunyikan",
      D: "Pembagian gedung menjadi beberapa bagian fisik secara permanen",
      E: "Pengulangan tindakan yang sama tanpa batas akhir"
    },
    correctAnswer: "B",
    explanation: "Ciri utama algoritma adalah memiliki instruksi yang pasti (definiteness), berurutan (sequence), logis, dan memiliki tujuan akhir yang terdefinisi."
  },
  {
    id: 38,
    category: "Berpikir Komputasional",
    question: "Seorang siswa mengalami kesulitan saat mengerjakan soal cerita matematika yang panjang dan memuat banyak keterangan tambahan tentang latar tokoh. Untuk menyelesaikannya, ia mencoret keterangan cerita yang tidak memengaruhi perhitungan, lalu menuliskan besaran yang diketahui dan ditanyakan. Teknik yang digunakan siswa tersebut identik dengan pilar ....",
    options: {
      A: "Abstraksi",
      B: "Dekomposisi",
      C: "Pengenalan pola",
      D: "Algoritma paralel",
      E: "Komputasi awan"
    },
    correctAnswer: "A",
    explanation: "Menyaring latar cerita yang tidak relevan dan hanya mempertahankan variabel matematis adalah penerapan nyata dari pilar abstraksi."
  },
  {
    id: 39,
    category: "Berpikir Komputasional",
    question: "Perhatikan dua kasus berikut:<br>• Kasus 1: Teknisi memperbaiki sepeda motor mogok dengan memeriksa sistem pengapian, sistem bahan bakar, dan sistem kelistrikan secara terpisah.<br>• Kasus 2: Siswa mengamati bahwa soal deret angka 2, 4, 8, 16 memiliki aturan penggandaan dua kali lipat dari suku sebelumnya.<br><br>Pilar berpikir komputasional yang diterapkan pada Kasus 1 dan Kasus 2 secara berurutan adalah ....",
    options: {
      A: "Abstraksi dan Algoritma",
      B: "Dekomposisi dan Pengenalan Pola",
      C: "Pengenalan Pola dan Dekomposisi",
      D: "Algoritma dan Abstraksi",
      E: "Dekomposisi dan Abstraksi"
    },
    correctAnswer: "B",
    explanation: "Memisahkan subsistem sepeda motor = Dekomposisi. Menemukan keteraturan rasio pengali pada deret angka = Pengenalan Pola."
  },
  {
    id: 40,
    category: "Berpikir Komputasional",
    question: "Suatu sistem informasi manajemen sekolah dirancang dengan membagi fitur menjadi modul akademik, keuangan, dan kesiswaan (tahap I), menyaring atribut data yang diperlukan tiap modul (tahap II), mengenali alur pelaporan bulanan yang seragam (tahap III), serta menyusun prosedur penghitungan nilai akhir secara berurutan (tahap IV). Urutan penerapan pilar berpikir komputasional dari tahap I hingga IV adalah ....",
    options: {
      A: "Dekomposisi → Abstraksi → Pengenalan Pola → Algoritma",
      B: "Abstraksi → Dekomposisi → Algoritma → Pengenalan Pola",
      C: "Pengenalan Pola → Algoritma → Dekomposisi → Abstraksi",
      D: "Algoritma → Pengenalan Pola → Abstraksi → Dekomposisi",
      E: "Dekomposisi → Pengenalan Pola → Algoritma → Abstraksi"
    },
    correctAnswer: "A",
    explanation: "Tahap I: Dekomposisi (modul), Tahap II: Abstraksi (penyaringan atribut), Tahap III: Pengenalan Pola (alur seragam), Tahap IV: Algoritma (prosedur berurutan)."
  },
  {
    id: 41,
    category: "Sistem Komputer & CPU",
    question: "Dalam skema alur pemrosesan data pada sistem komputer (Perangkat Masukan → Unit Pemroses/CPU → Perangkat Keluaran), CPU berinteraksi secara intensif dengan unit penyimpanan. Fungsi utama unit penyimpanan sekunder seperti SSD dan HDD dalam skema tersebut adalah ....",
    options: {
      A: "Mengonversi gelombang suara pengguna menjadi sinyal digital biner",
      B: "Menahan instruksi aritmetika secara sementara dalam hitungan nanodetik",
      C: "Menyimpan sistem operasi, aplikasi, dan berkas pengguna secara permanen (non-volatile)",
      D: "Merender objek tiga dimensi menjadi piksel warna pada layar monitor",
      E: "Mengatur distribusi tegangan listrik dari stopkontak ke motherboard"
    },
    correctAnswer: "C",
    explanation: "Secondary storage (SSD & HDD) bertugas menyimpan data, program, dan sistem operasi secara persisten/permanen meski komputer dimatikan."
  },
  {
    id: 42,
    category: "Sistem Komputer & CPU",
    question: `Perhatikan tabel perbandingan karakteristik memori komputer berikut:<br>
<div class="my-2 overflow-x-auto text-xs sm:text-sm">
  <table class="w-full border-collapse border border-slate-300">
    <thead>
      <tr class="bg-slate-100">
        <th class="border border-slate-300 p-2 text-left">Aspek Pembanding</th>
        <th class="border border-slate-300 p-2 text-left">Memori X</th>
        <th class="border border-slate-300 p-2 text-left">Memori Y</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="border border-slate-300 p-2 font-semibold">Sifat penyimpanan</td>
        <td class="border border-slate-300 p-2">Volatile (sementara)</td>
        <td class="border border-slate-300 p-2">Non-volatile (permanen)</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-2 font-semibold">Kecepatan akses</td>
        <td class="border border-slate-300 p-2">Sangat tinggi</td>
        <td class="border border-slate-300 p-2">Lebih rendah dibanding Memori X</td>
      </tr>
      <tr>
        <td class="border border-slate-300 p-2 font-semibold">Kondisi saat daya mati</td>
        <td class="border border-slate-300 p-2">Data terhapus</td>
        <td class="border border-slate-300 p-2">Data tetap tersimpan</td>
      </tr>
    </tbody>
  </table>
</div>
Berdasarkan tabel tersebut, identifikasi yang tepat untuk Memori X dan Memori Y secara berurutan adalah ....`,
    options: {
      A: "HDD dan RAM",
      B: "RAM dan SSD/HDD",
      C: "SSD dan Register",
      D: "Flash drive dan RAM",
      E: "Register dan CU"
    },
    correctAnswer: "B",
    explanation: "Memori X yang volatile dan berkecepatan tinggi adalah RAM. Memori Y yang non-volatile dan permanen adalah media penyimpanan sekunder seperti SSD/HDD."
  },
  {
    id: 43,
    category: "Sistem Komputer & CPU",
    question: "Di dalam arsitektur Central Processing Unit (CPU), terdapat tiga komponen inti yang saling bersinergi, yaitu Arithmetic Logic Unit (ALU), Control Unit (CU), dan Register. Apabila sebuah instruksi meminta komputer membandingkan apakah nilai ujian siswa lebih besar atau sama dengan 75 (Nilai ≥ 75), komponen yang secara langsung mengeksekusi operasi perbandingan logika tersebut adalah ....",
    options: {
      A: "Control Unit (CU)",
      B: "Arithmetic Logic Unit (ALU)",
      C: "Register",
      D: "Motherboard",
      E: "Power Supply Unit"
    },
    correctAnswer: "B",
    explanation: "Operasi logika (seperti >, <, =, ≥, AND, OR) secara eksklusif dieksekusi oleh Arithmetic Logic Unit (ALU)."
  },
  {
    id: 44,
    category: "Sistem Komputer & CPU",
    question: "Peran Control Unit (CU) di dalam CPU sering dianalogikan sebagai manajer dapur atau pelatih tim olahraga karena fungsi utamanya adalah ....",
    options: {
      A: "Menyimpan seluruh arsip dokumen perusahaan dalam jangka waktu bertahun-tahun",
      B: "Mengambil instruksi dari memori, menerjemahkannya, dan mengoordinasikan aliran data antarunit di dalam CPU",
      C: "Melakukan operasi penjumlahan, pengurangan, dan perkalian bilangan biner",
      D: "Menampilkan hasil akhir pengolahan teks dan grafik ke layar monitor",
      E: "Memindai dokumen fisik menjadi berkas gambar digital"
    },
    correctAnswer: "B",
    explanation: "CU bertugas mengambil (fetch), mendekodekan (decode), serta mengatur seluruh timing dan sinyal kendali terhadap komponen lain."
  },
  {
    id: 45,
    category: "Sistem Komputer & CPU",
    question: `Perhatikan daftar perangkat keras komputer berikut:<br>
1) Scanner<br>
2) Printer<br>
3) Plotter<br>
4) Mikrofon<br>
5) Speaker<br><br>
Kelompok perangkat keras yang berfungsi mengubah data digital dari dalam komputer menjadi bentuk keluaran fisik maupun audio bagi pengguna ditunjukkan oleh nomor ....`,
    options: {
      A: "1, 2, dan 3",
      B: "1, 4, dan 5",
      C: "2, 3, dan 5",
      D: "2, 4, dan 5",
      E: "3, 4, dan 5"
    },
    correctAnswer: "C",
    explanation: "Printer (cetak dokumen fisik), Plotter (cetak banner/gambar teknik fisik), dan Speaker (keluaran gelombang audio) adalah output devices."
  },
  {
    id: 46,
    category: "Sistem Komputer & CPU",
    question: "Seorang pengguna komputer mengeluhkan kinerja komputernya melambat secara signifikan ketika membuka aplikasi penyunting video, peramban dengan puluhan tab, dan aplikasi desain secara bersamaan, meskipun kapasitas penyimpanan SSD-nya masih tersisa 400 GB. Komponen perangkat keras yang kapasitasnya paling berpengaruh terhadap kelancaran menjalankan banyak pekerjaan aktif secara bersamaan tersebut adalah ....",
    options: {
      A: "Kapasitas Random Access Memory (RAM)",
      B: "Ukuran fisik casing komputer",
      C: "Panjang kabel penghubung keyboard",
      D: "Resolusi maksimum scanner",
      E: "Daya keluaran speaker eksternal"
    },
    correctAnswer: "A",
    explanation: "Multitasking menampung semua proses aktif di RAM. Jika kapasitas RAM penuh, sistem akan lambat karena harus melakukan paging/swapping ke disk."
  },
  {
    id: 47,
    category: "Sistem Komputer & CPU",
    question: "Dalam mekanisme real-time pengetikan karakter dari keyboard hingga tampil di layar monitor, peran Graphics Processing Unit (GPU) adalah ....",
    options: {
      A: "Menerjemahkan tekanan mekanis tombol menjadi kode biner ASCII",
      B: "Mengolah dan merender data visual agar tampilan teks maupun grafik dapat disajikan dengan mulus di monitor",
      C: "Menyimpan seluruh riwayat pengetikan secara permanen saat listrik padam",
      D: "Menggantikan fungsi Control Unit dalam mengatur sinyal input mikrofon",
      E: "Menghapus data sementara di dalam register setelah tombol dilepas"
    },
    correctAnswer: "B",
    explanation: "GPU mengkhususkan diri dalam pengolahan grafis dan matriks piksel visual untuk diproyeksikan ke layar monitor."
  },
  {
    id: 48,
    category: "Sistem Komputer & CPU",
    question: "Motherboard diklasifikasikan sebagai bagian penting dalam sistem perangkat keras pemrosesan karena berperan sebagai ....",
    options: {
      A: "Papan sirkuit utama yang menghubungkan dan memungkinkan komunikasi antara CPU, RAM, penyimpanan, serta perangkat input/output",
      B: "Media penyimpanan optik eksternal pengganti flash drive",
      C: "Perangkat masukan khusus untuk menangkap gelombang suara manusia",
      D: "Unit pendingin cair yang menggantikan tugas perhitungan ALU",
      E: "Perangkat keluaran untuk mencetak dokumen beresolusi tinggi"
    },
    correctAnswer: "A",
    explanation: "Motherboard adalah papan sirkuit induk yang menyediakan jalur bus komunikasi data dan daya bagi seluruh komponen komputer."
  },
  {
    id: 49,
    category: "Sistem Komputer & CPU",
    question: "Mengapa ukuran kapasitas penyimpanan Register di dalam CPU jauh lebih kecil dibandingkan RAM maupun SSD, meskipun kecepatan aksesnya paling tinggi?",
    options: {
      A: "Karena register hanya bertugas menampung data dan instruksi aktif yang sedang langsung diproses oleh CPU pada saat itu",
      B: "Karena register tidak membutuhkan aliran listrik untuk mempertahankan data",
      C: "Karena register berfungsi sebagai tempat penyimpanan cadangan film dan musik pengguna",
      D: "Karena register terletak di luar casing komputer dan terhubung melalui kabel USB",
      E: "Karena register hanya digunakan ketika komputer dalam kondisi mati (shut down)"
    },
    correctAnswer: "A",
    explanation: "Register dibangun langsung di dalam sirkuit silikon CPU dengan gerbang logika statis berkecepatan nanodetik, khusus untuk menangani instruksi instan saat eksekusi."
  },
  {
    id: 50,
    category: "Sistem Komputer & CPU",
    question: "Apabila sebuah sistem komputer mengalami kerusakan pada seluruh perangkat keluaran (output device), dampak yang terjadi pada sistem tersebut adalah ....",
    options: {
      A: "CPU tetap dapat menerima sinyal input dan memproses data, namun pengguna tidak dapat melihat atau mendengar hasil pemrosesannya",
      B: "Komputer otomatis melakukan perhitungan lebih cepat dua kali lipat",
      C: "Data di dalam SSD langsung terhapus secara permanen",
      D: "Keyboard dan mouse berubah fungsi menjadi layar penampil teks",
      E: "Control Unit berhenti membutuhkan pasokan daya listrik"
    },
    correctAnswer: "A",
    explanation: "Proses komputasi tetap berlangsung di dalam CPU/RAM, namun umpan balik kepada manusia terputus karena ketiadaan media presentasi output."
  },
  {
    id: 51,
    category: "Dampak Sosial Informatika",
    question: `Perhatikan pasangan tokoh pionir komputasi dan kontribusi ilmiahnya berikut:<br>
1) Charles Babbage — Merancang konsep Analytical Engine dengan komponen pemrosesan (mill) dan memori (store).<br>
2) Alan Turing — Merumuskan model matematis Mesin Turing dan memimpin pemecahan sandi Enigma.<br>
3) John von Neumann — Mencetuskan arsitektur stored-program yang menyimpan data dan instruksi dalam memori utama yang sama.<br>
4) Ada Lovelace — Mengembangkan teknologi tabung hampa pada komputer generasi pertama ENIAC.<br><br>
Pasangan tokoh dan kontribusi yang tepat ditunjukkan oleh nomor ....`,
    options: {
      A: "1, 2, dan 3",
      B: "1, 2, dan 4",
      C: "1, 3, dan 4",
      D: "2, 3, dan 4",
      E: "1, 2, 3, dan 4"
    },
    correctAnswer: "A",
    explanation: "Ada Lovelace hidup pada abad ke-19 sebelum tabung hampa ditemukan; kontribusinya adalah menulis program pertama untuk Analytical Engine. Jadi 1, 2, dan 3 tepat."
  },
  {
    id: 52,
    category: "Dampak Sosial Informatika",
    question: "Evolusi komputer dari Generasi I (tabung hampa) menuju Generasi IV (mikroprosesor VLSI) membawa perubahan sosial yang sangat fundamental, yaitu ....",
    options: {
      A: "Terbatasnya akses komputer hanya untuk keperluan militer dan sensus penduduk nasional",
      B: "Terjadinya demokratisasi teknologi sehingga komputer menyusut ukurannya, lebih terjangkau, dan masuk ke sekolah serta rumah tangga",
      C: "Meningkatnya konsumsi daya listrik per unit komputer hingga ribuan kali lipat",
      D: "Hilangnya kebutuhan akan bahasa pemrograman dan perangkat lunak aplikasi",
      E: "Berhentinya inovasi di bidang jaringan komunikasi dan kecerdasan buatan"
    },
    correctAnswer: "B",
    explanation: "Mikroprosesor memungkinkan terciptanya PC (Personal Computer) yang terjangkau dan ringkas, mendemokratisasi akses teknologi ke khalayak umum."
  },
  {
    id: 53,
    category: "Dampak Sosial Informatika",
    question: "Fenomena Gig Economy yang berkembang pesat melalui aplikasi transportasi daring dan platform pekerja lepas (freelancer) memberikan dampak ganda bagi masyarakat. Analisis yang paling objektif terhadap fenomena tersebut adalah ....",
    options: {
      A: "Membuka peluang kerja yang fleksibel berbasis platform digital, namun menuntut sistem perlindungan sosial serta jaminan kerja yang adaptif",
      B: "Menghapus seluruh transaksi keuangan digital di sektor usaha mikro, kecil, dan menengah",
      C: "Mewajibkan setiap pekerja lepas memiliki server komputer generasi pertama di rumah",
      D: "Membatasi masyarakat untuk bekerja lintas wilayah secara daring",
      E: "Menghilangkan kebutuhan akan regulasi hukum transaksi elektronik"
    },
    correctAnswer: "A",
    explanation: "Gig economy menawarkan fleksibilitas waktu dan akses kerja luas, namun memunculkan tantangan baru terkait jaminan kesehatan dan perlindungan ketenagakerjaan."
  },
  {
    id: 54,
    category: "Dampak Sosial Informatika",
    question: "Dalam aspek hukum kekayaan intelektual (HAKI), pengembang perangkat lunak dapat merilis karyanya dengan berbagai jenis lisensi. Perbedaan mendasar antara perangkat lunak berlisensi Proprietary dan Open Source terletak pada ....",
    options: {
      A: "Perangkat lunak proprietary melarang akses dan modifikasi kode sumber secara bebas, sedangkan open source membuka kode sumber untuk dipelajari, dimodifikasi, dan dikembangkan sesuai ketentuan lisensinya",
      B: "Perangkat lunak proprietary hanya dapat berjalan pada komputer tanpa sistem operasi",
      C: "Perangkat lunak open source tidak memiliki perlindungan hukum sama sekali di tingkat internasional",
      D: "Perangkat lunak proprietary selalu dibagikan secara gratis beserta seluruh kode sumber rahasianya",
      E: "Keduanya melarang pengguna memasang aplikasi pada komputer pribadi"
    },
    correctAnswer: "A",
    explanation: "Proprietary software menjaga kerahasiaan source code untuk pemilik hak cipta, sedangkan open source mengizinkan akses ke source code untuk dipelajari dan dikembangkan."
  },
  {
    id: 55,
    category: "Dampak Sosial Informatika",
    question: `Perhatikan kasus serangan siber di bawah ini:<br>
<blockquote class="p-3 my-2 border-l-4 border-rose-500 bg-rose-50 text-rose-900 italic rounded-r text-sm">
"Sebuah instansi tidak dapat membuka seluruh berkas dokumen di servernya karena data tersebut telah dienkripsi secara paksa oleh program berbahaya, disertai pesan permintaan sejumlah uang tebusan agar kunci pembuka data diberikan."
</blockquote>
Jenis perangkat lunak berbahaya (malware) yang menyerang instansi tersebut adalah ....`,
    options: {
      A: "Adware",
      B: "Ransomware",
      C: "Keylogger",
      D: "Cookie",
      E: "Firewall"
    },
    correctAnswer: "B",
    explanation: "Ransomware adalah jenis malware yang menyandera data korban dengan enkripsi kuat dan menuntut tebusan uang untuk dekripsinya."
  },
  {
    id: 56,
    category: "Dampak Sosial Informatika",
    question: "Penerapan Two-Factor Authentication (2FA) dinilai jauh lebih efektif dalam mengamankan akun digital dibandingkan hanya mengandalkan kata sandi tunggal karena ....",
    options: {
      A: "Pengguna tidak perlu lagi mengingat nama pengguna saat masuk ke aplikasi",
      B: "Peretas tetap memerlukan faktor verifikasi tambahan (seperti kode OTP atau autentikator) meskipun berhasil mengetahui kata sandi utama",
      C: "Sistem otomatis menghapus seluruh riwayat transaksi perbankan setiap 24 jam",
      D: "Kata sandi utama secara otomatis dibagikan ke seluruh kontak di ponsel",
      E: "Perangkat lunak berbahaya tidak dapat masuk melalui jaringan internet"
    },
    correctAnswer: "B",
    explanation: "2FA menambahkan lapisan keamanan kedua (what you have / what you are), sehingga kebocoran kata sandi tunggal tidak langsung membobol akun."
  },
  {
    id: 57,
    category: "Dampak Sosial Informatika",
    question: "Dalam perspektif etika digital dan kesiapan karier masa depan, pengelolaan rekam jejak digital (digital footprint) secara bijak sangat krusial bagi pelajar SMA karena ....",
    options: {
      A: "Aktivitas digital hanya tersimpan sementara di RAM perangkat pengguna dan hilang saat ponsel dimatikan",
      B: "Informasi yang diunggah ke ruang publik digital bersifat persisten dan sering dijadikan bahan pertimbangan reputasi oleh perguruan tinggi maupun pemberi kerja",
      C: "Undang-Undang ITE hanya berlaku bagi perusahaan teknologi besar dan tidak mencakup pengguna individu",
      D: "Komentar negatif di media sosial otomatis dihapus oleh penyedia layanan setelah satu bulan",
      E: "Jejak digital tidak memiliki keterkaitan dengan pembentukan identitas profesional seseorang"
    },
    correctAnswer: "B",
    explanation: "Rekam jejak digital bersifat abadi di internet dan sering menjadi instrumen background check dalam seleksi beasiswa, universitas, maupun dunia kerja."
  },
  {
    id: 58,
    category: "Dampak Sosial Informatika",
    question: "Pemanfaatan informatika untuk mendukung pencapaian Sustainable Development Goals (SDGs) pada aspek SDG 11 (Kota dan Komunitas Berkelanjutan) diwujudkan melalui ....",
    options: {
      A: "Penerapan sistem manajemen lalu lintas pintar (smart traffic), layanan publik terintegrasi (smart city), dan aplikasi pengelolaan sampah digital",
      B: "Pengembangan mesin hitung mekanis untuk sensus penduduk abad ke-19",
      C: "Pembatasan akses kursus daring terbuka bagi masyarakat pedesaan",
      D: "Penggunaan tabung hampa berdaya tinggi untuk penerangan jalan kota",
      E: "Penghapusan seluruh sistem pembayaran non-tunai di pasar tradisional"
    },
    correctAnswer: "A",
    explanation: "Inisiatif smart city seperti smart traffic dan manajemen sampah digital merupakan implementasi langsung teknologi informatika untuk SDG 11."
  },
  {
    id: 59,
    category: "Dampak Sosial Informatika",
    question: "Sebuah perusahaan ritel memiliki jutaan baris data riwayat belanja pelanggan dan ingin memprediksi pola kebutuhan stok barang pada bulan berikutnya agar tidak terjadi penumpukan maupun kekosongan barang. Profesi informatika yang paling sesuai untuk mengolah, menganalisis, dan membangun model prediktif dari data skala besar tersebut adalah ....",
    options: {
      A: "Data Scientist / AI-Machine Learning Engineer",
      B: "UI/UX Designer",
      C: "Network Cabling Technician",
      D: "Helpdesk Operator",
      E: "Hardware Assembler"
    },
    correctAnswer: "A",
    explanation: "Data Scientist / ML Engineer menganalisis big data dan membangun algoritma prediktif untuk pengambilan keputusan bisnis yang cerdas."
  },
  {
    id: 60,
    category: "Dampak Sosial Informatika",
    question: "Berdasarkan studi komparasi antara pedagang toko fisik tradisional dan pedagang yang mengadopsi e-commerce, tantangan utama yang umumnya muncul setelah pelaku UMKM beralih ke ekosistem penjualan daring adalah ....",
    options: {
      A: "Berkurangnya jangkauan pembeli hanya di sekitar lingkungan tempat tinggal pedagang",
      B: "Persaingan harga yang ketat antarpenjual daring serta adanya potongan biaya komisi dari platform marketplace",
      C: "Ketidakmampuan sistem pembayaran digital dalam mencatat riwayat transaksi",
      D: "Larangan menjual produk lokal melalui media sosial dan aplikasi belanja",
      E: "Hilangnya seluruh biaya pengiriman barang ke luar daerah"
    },
    correctAnswer: "B",
    explanation: "Di marketplace daring, harga sangat transparan sehingga persaingan harga antarpenjual menjadi sangat ketat ditambah adanya potongan komisi layanan platform."
  }
];

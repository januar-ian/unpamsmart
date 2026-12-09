/* DATA BAWAAN UNPAM SMART
   Isi awal setiap perangkat/browser baru (dan saat "Reset Data Demo").
   Gambar katalog: lihat kolom imgFile (folder img/katalog). */
const SEED_DATA = {
 "users": [
  {
   "id": "u1",
   "username": "admin",
   "password": "admin123",
   "role": "admin",
   "name": "Administrator Unpam Smart"
  },
  {
   "id": "u2",
   "username": "guru",
   "password": "guru123",
   "role": "guru",
   "name": "Budi Santoso M.Pd",
   "teacherId": "t1"
  },
  {
   "id": "u3",
   "username": "siswa",
   "password": "siswa123",
   "role": "siswa",
   "name": "Andi Pratama",
   "email": "andi@mail.com",
   "phone": "081234567890"
  },
  {
   "id": "u4",
   "username": "sinta",
   "password": "sinta123",
   "role": "siswa",
   "name": "Sinta Maharani",
   "email": "sinta@mail.com",
   "phone": "081200001111"
  },
  {
   "id": "u5",
   "username": "dimas",
   "password": "dimas123",
   "role": "siswa",
   "name": "Dimas Aditya",
   "email": "dimas@mail.com",
   "phone": "081200002222"
  },
  {
   "id": "u6",
   "username": "sarah",
   "password": "sarah123",
   "role": "guru",
   "name": "Sarah Wijaya S.Pd",
   "teacherId": "t2"
  },
  {
   "id": "u7",
   "username": "rizky",
   "password": "rizky123",
   "role": "guru",
   "name": "Rizky Maulana S.Kom",
   "teacherId": "t3"
  },
  {
   "id": "u8",
   "username": "dewi",
   "password": "dewi123",
   "role": "guru",
   "name": "Dewi Lestari S.Sn",
   "teacherId": "t4"
  },
  {
   "id": "umw9a9eh78qo",
   "role": "siswa",
   "name": "Aditia Rahman Arianto",
   "email": "aditia99@gmail.com",
   "phone": "0839163754111",
   "username": "aditia",
   "password": "aditia123"
  },
  {
   "id": "umw9ab6xk6ga",
   "role": "siswa",
   "name": "Muhammad Ijatri",
   "email": "Ijat77@gmail.com",
   "phone": "083671597315",
   "username": "ijatri",
   "password": "ijatri123"
  },
  {
   "id": "umw9aieasm2p",
   "role": "guru",
   "name": "Aji Nugraho S.Kom., M.Kom.",
   "teacherId": "gmw9aieasvs1",
   "username": "aji",
   "password": "aji123"
  },
  {
   "id": "umwc2z797ydw",
   "role": "guru",
   "name": "Bayu Kurniawan S.Kom., M.Kom",
   "teacherId": "gmwc2z797her",
   "username": "bayu",
   "password": "bayu123"
  },
  {
   "id": "umwc3xu0vb8g",
   "role": "guru",
   "name": "Rahmat Sentosa S.Kom., M.Kom",
   "teacherId": "gmwc3xu0vugw",
   "username": "rahmat",
   "password": "rahmat123"
  },
  {
   "id": "umwc480x6ww3",
   "role": "guru",
   "name": "Linda Ayu S.Pd., M.Pd",
   "teacherId": "gmwc480x61w0",
   "username": "linda",
   "password": "linda123"
  },
  {
   "id": "umx9ufgz64xd",
   "role": "siswa",
   "name": "Billy Willy",
   "email": "billy@gmail.com",
   "phone": "03718957931",
   "username": "billy",
   "password": "billy123"
  }
 ],
 "teachers": [
  {
   "id": "t1",
   "name": "Budi Santoso M.Pd",
   "subject": "Matematika & Persiapan Ujian",
   "email": "budi@unpamsmart.id",
   "bio": "Guru matematika berpengalaman 10 tahun.",
   "phone": "08417853914"
  },
  {
   "id": "t2",
   "name": "Sarah Wijaya S.Pd",
   "subject": "Bahasa Inggris & Mandarin",
   "email": "sarah@unpamsmart.id",
   "bio": "Lulusan Sastra Inggris, bersertifikat TOEFL 620 serta bersetifikat MTCSOL",
   "phone": "0815379145262"
  },
  {
   "id": "t3",
   "name": "Rizky Maulana S.Kom",
   "subject": "Pemrograman & Komputer",
   "email": "rizky@unpamsmart.id",
   "bio": "Web developer profesional dan instruktur IT.",
   "phone": "0874615647"
  },
  {
   "id": "t4",
   "name": "Dewi Lestari S.Sn",
   "subject": "Desain & Digital Marketing",
   "email": "dewi@unpamsmart.id",
   "bio": "Desainer grafis dan praktisi digital marketing.",
   "phone": "0936517646"
  },
  {
   "name": "Aji Nugraho S.Kom., M.Kom.",
   "subject": "Komputer Grafik",
   "email": "aji@unpamsmart.id",
   "phone": "0937194698262",
   "bio": "Berpengalaman di bidang Komputer Grafis dan Desain Komunikasi Visual dengan keahlian khusus pada 3D modeling, motion graphics, dan UI/UX design.",
   "id": "gmw9aieasvs1"
  },
  {
   "name": "Bayu Kurniawan S.Kom., M.Kom",
   "subject": "Cloud Computing",
   "email": "bayu@unpamsmart.id",
   "phone": "08417459174",
   "bio": "Berpengalaman di bidang Cloud Computing dan infrastruktur TI dengan keahlian khusus pada arsitektur cloud (AWS/Azure/GCP), DevOps, dan keamanan cloud.",
   "id": "gmwc2z797her"
  },
  {
   "name": "Rahmat Sentosa S.Kom., M.Kom",
   "subject": "Statistika & Probablitas",
   "email": "rahmat@unpamsmart.id",
   "phone": "093719764892",
   "bio": "Berpengalaman mengajar dan riset, memiliki keahlian khusus pada statistika terapan, uji hipotesis, dan analisis data menggunakan R/Python/SPSS.",
   "id": "gmwc3xu0vugw"
  },
  {
   "name": "Linda Ayu S.Pd., M.Pd",
   "subject": "Bahasa Inggris, TOEFL & IELTS Academic",
   "email": "linda@unpamsmart.id",
   "phone": "084242057284",
   "bio": "Berpengalaman di bidang Persiapan TOEFL dan IELTS dengan keahlian khusus pada test-taking strategies, academic writing, serta latihan speaking dan listening.",
   "id": "gmwc480x61w0"
  }
 ],
 "courses": [
  {
   "id": "c1",
   "name": "Matematika SMA",
   "icon": "calculator",
   "type": "Les Privat",
   "teacherId": "t1",
   "duration": "2 bulan (16 pertemuan)",
   "schedule": "Senin & Rabu 16:00, Selasa & Kamis 19:00",
   "price": 450000,
   "desc": "Pendalaman aljabar, trigonometri, dan kalkulus dasar.",
   "status": "Aktif",
   "imgFile": "kursus-c1-1794403724953.png"
  },
  {
   "id": "c2",
   "name": "Bahasa Inggris Conversation",
   "icon": "chat",
   "type": "Kursus Online",
   "teacherId": "t2",
   "duration": "3 bulan (24 pertemuan)",
   "schedule": "Selasa & Kamis 18:00, Sabtu 10:00",
   "price": 500000,
   "desc": "Speaking, listening, dan grammar untuk percakapan sehari-hari.",
   "status": "Aktif",
   "imgFile": "kursus-c2-1794403760684.png"
  },
  {
   "id": "c3",
   "name": "Pemrograman Web",
   "icon": "code",
   "type": "Kursus Online",
   "teacherId": "t3",
   "duration": "3 bulan (24 pertemuan)",
   "schedule": "Senin & Kamis 19:30, Sabtu 13:00",
   "price": 850000,
   "desc": "HTML, CSS, JavaScript hingga membuat website lengkap.",
   "status": "Aktif",
   "imgFile": "kursus-c3-1794225769238.jpg"
  },
  {
   "id": "c4",
   "name": "Desain Grafis",
   "icon": "palette",
   "type": "Kursus Online",
   "teacherId": "t4",
   "duration": "2 bulan (16 pertemuan)",
   "schedule": "Rabu & Jumat 19:00, Minggu 10:00",
   "price": 650000,
   "desc": "Belajar Photoshop, Illustrator, dan Canva dari dasar.",
   "status": "Aktif",
   "imgFile": "kursus-c4-1794403780799.jpg"
  },
  {
   "id": "c5",
   "name": "Microsoft Office",
   "icon": "sheet",
   "type": "Les Privat",
   "teacherId": "t3",
   "duration": "1 bulan (8 pertemuan)",
   "schedule": "Senin & Rabu 15:00, Jumat 16:00",
   "price": 300000,
   "desc": "Word, Excel, dan PowerPoint untuk kuliah dan kerja.",
   "status": "Aktif",
   "imgFile": "kursus-c5-1794403806698.jpg"
  },
  {
   "id": "c6",
   "name": "Komputer Dasar",
   "icon": "monitor",
   "type": "Kursus Online",
   "teacherId": "t3",
   "duration": "1 bulan (8 pertemuan)",
   "schedule": "Selasa & Jumat 16:00, Sabtu 09:00",
   "price": 250000,
   "desc": "Mengenal komputer, internet, dan keamanan digital.",
   "status": "Aktif",
   "imgFile": "kursus-c6-1794403828902.jpg"
  },
  {
   "id": "c7",
   "name": "Digital Marketing",
   "icon": "megaphone",
   "type": "Kursus Online",
   "teacherId": "t4",
   "duration": "2 bulan (16 pertemuan)",
   "schedule": "Selasa & Kamis 20:00, Minggu 14:00",
   "price": 700000,
   "desc": "SEO, iklan sosial media, dan strategi konten.",
   "status": "Aktif",
   "imgFile": "kursus-c7-1794403876449.jpg"
  },
  {
   "id": "c8",
   "name": "Persiapan Ujian Sekolah",
   "icon": "clipboard",
   "type": "Les Privat",
   "teacherId": "t1",
   "duration": "1 bulan (8 pertemuan)",
   "schedule": "Senin & Kamis 17:00, Sabtu 15:00",
   "price": 400000,
   "desc": "Latihan soal dan strategi menghadapi ujian sekolah.",
   "status": "Aktif",
   "imgFile": "kursus-c8-1794403892340.jpg"
  },
  {
   "name": "Komputer Grafik",
   "desc": "Fondasi Desain, Grafis Vektor, Pengolahan Citra, Layouting & Proyek Kreatif",
   "type": "Kursus Online",
   "teacherId": "gmw9aieasvs1",
   "duration": "2 Bulan (14 pertemuan)",
   "schedule": "Sabtu 08:00",
   "price": 550000,
   "icon": "palette",
   "id": "cmwav213hi9b",
   "status": "Aktif",
   "imgFile": "kursus-cmwav213hi9b-1794403906142.jpg"
  },
  {
   "name": "Cloud Computing",
   "desc": "Fondasi cloud computing, Infrastruktur inti, Jaringan & keamanan dasar, Studi kasus & proyek mini",
   "type": "Kursus Online",
   "teacherId": "gmwc2z797her",
   "duration": "2 Bulan (16 pertemuan)",
   "schedule": "Selasa 19:15, Kamis 20:00",
   "price": 450000,
   "icon": "monitor",
   "id": "cmwc359nckdf",
   "status": "Aktif",
   "imgFile": "kursus-cmwc359nckdf-1794403937258.jpg"
  },
  {
   "name": "Statistika & Probabilitas",
   "desc": "Statistika deskriptif, dasar probabilitas, variabel acak dan distribusi, distribusi sampling, estimasi, uji hipotesis, korelasi dan regresi sederhana",
   "type": "Kursus Online",
   "teacherId": "gmwc3xu0vugw",
   "duration": "2 Bulan (12 pertemuan)",
   "schedule": "Selasa 12:30, Kamis 14:00",
   "price": 450000,
   "icon": "calculator",
   "id": "cmwc3qij6tay",
   "status": "Aktif",
   "imgFile": "kursus-cmwc3qij6tay-1794403948248.jpg"
  },
  {
   "name": "Persiapan TOEFL/IELTS",
   "desc": "Listening, Reading, Writing, dan Speaking. Mulai dari teknik menjawab soal, penguatan grammar dan academic writing, latihan speaking dengan umpan balik, hingga simulasi tes lengkap",
   "type": "Les Privat",
   "teacherId": "gmwc480x61w0",
   "duration": "1 Bulan (8 pertemuan)",
   "schedule": "Rabu 12:30, Kamis 09:30",
   "price": 350000,
   "icon": "chat",
   "id": "cmwc4dsd99e1",
   "status": "Aktif",
   "imgFile": "kursus-cmwc4dsd99e1-1794403967637.png"
  }
 ],
 "enrollments": [
  {
   "id": "e1",
   "studentId": "u3",
   "courseId": "c1",
   "schedule": "Senin & Rabu 16:00",
   "status": "Aktif",
   "progress": "Sedang Berjalan",
   "date": "2026-10-23"
  },
  {
   "id": "e2",
   "studentId": "u4",
   "courseId": "c3",
   "schedule": "Senin & Kamis 19:30",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-10-27"
  },
  {
   "id": "e3",
   "studentId": "u5",
   "courseId": "c2",
   "schedule": "Selasa & Kamis 18:00",
   "status": "Aktif",
   "progress": "Selesai",
   "date": "2026-10-15"
  },
  {
   "id": "e4",
   "studentId": "u4",
   "courseId": "c4",
   "schedule": "Rabu & Jumat 19:00",
   "status": "Menunggu Pembayaran",
   "progress": "Belum Mulai",
   "date": "2026-11-03"
  },
  {
   "id": "e5",
   "studentId": "u5",
   "courseId": "c5",
   "schedule": "Senin & Rabu 15:00",
   "status": "Dibatalkan",
   "progress": "Belum Mulai",
   "date": "2026-10-30"
  },
  {
   "id": "emw21ltpr58p",
   "studentId": "u3",
   "courseId": "c8",
   "schedule": "Sabtu 15:00",
   "status": "Dibatalkan",
   "progress": "Belum Mulai",
   "date": "2026-11-04"
  },
  {
   "id": "emw51atxhqqp",
   "studentId": "u3",
   "courseId": "c5",
   "schedule": "Jumat 16:00",
   "status": "Dibatalkan",
   "progress": "Belum Mulai",
   "date": "2026-11-06"
  },
  {
   "id": "emw8kx2eik15",
   "studentId": "u4",
   "courseId": "c5",
   "schedule": "Jumat 16:00",
   "status": "Menunggu Pembayaran",
   "progress": "Belum Mulai",
   "date": "2026-11-09"
  },
  {
   "id": "emw8x1fm0xdy",
   "studentId": "u5",
   "courseId": "c3",
   "schedule": "Sabtu 13:00",
   "status": "Menunggu Pembayaran",
   "progress": "Belum Mulai",
   "date": "2026-11-09"
  },
  {
   "id": "emwavgffz4qc",
   "studentId": "umw9a9eh78qo",
   "courseId": "cmwav213hi9b",
   "schedule": "Sabtu 08:00",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-11-10"
  },
  {
   "id": "emwbnnxodv4c",
   "studentId": "umw9ab6xk6ga",
   "courseId": "c7",
   "schedule": "Selasa & Kamis 20:00",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-11-11"
  },
  {
   "id": "emwc636tivj7",
   "studentId": "umw9ab6xk6ga",
   "courseId": "c5",
   "schedule": "Jumat 16:00",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-11-11"
  },
  {
   "id": "emwd1fymf4bj",
   "studentId": "u5",
   "courseId": "c8",
   "schedule": "Sabtu 15:00",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-11-12"
  },
  {
   "id": "emwd1jcfpys8",
   "studentId": "umw9ab6xk6ga",
   "courseId": "cmwc3qij6tay",
   "schedule": "Selasa 12:30",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-11-12"
  },
  {
   "id": "emwd1rr9ol99",
   "studentId": "u3",
   "courseId": "c6",
   "schedule": "Selasa & Jumat 16:00",
   "status": "Dibatalkan",
   "progress": "Belum Mulai",
   "date": "2026-11-12"
  },
  {
   "id": "emx9u35rfadd",
   "studentId": "u5",
   "courseId": "c6",
   "schedule": "Selasa & Jumat 16:00",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-12-05"
  },
  {
   "id": "emx9u67ytsa7",
   "studentId": "u4",
   "courseId": "cmwc4dsd99e1",
   "schedule": "Rabu 12:30",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-12-05"
  },
  {
   "id": "emx9ugojh74x",
   "studentId": "umx9ufgz64xd",
   "courseId": "cmwc359nckdf",
   "schedule": "Selasa 19:15",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-12-05"
  },
  {
   "id": "emx9uhk3z2p2",
   "studentId": "umx9ufgz64xd",
   "courseId": "c4",
   "schedule": "Rabu & Jumat 19:00",
   "status": "Aktif",
   "progress": "Belum Mulai",
   "date": "2026-12-05"
  },
  {
   "id": "emx9ui4617dm",
   "studentId": "umx9ufgz64xd",
   "courseId": "c3",
   "schedule": "Sabtu 13:00",
   "status": "Menunggu Pembayaran",
   "progress": "Belum Mulai",
   "date": "2026-12-05"
  }
 ],
 "payments": [
  {
   "id": "TRX-20261023-001",
   "enrollmentId": "e1",
   "studentId": "u3",
   "courseId": "c1",
   "method": "Virtual Account BCA",
   "amount": 450000,
   "date": "2026-10-23",
   "status": "Berhasil"
  },
  {
   "id": "TRX-20261027-001",
   "enrollmentId": "e2",
   "studentId": "u4",
   "courseId": "c3",
   "method": "DANA",
   "amount": 850000,
   "date": "2026-10-27",
   "status": "Berhasil"
  },
  {
   "id": "TRX-20261015-001",
   "enrollmentId": "e3",
   "studentId": "u5",
   "courseId": "c2",
   "method": "QRIS",
   "amount": 600000,
   "date": "2026-10-15",
   "status": "Berhasil"
  },
  {
   "id": "TRX-20261103-001",
   "enrollmentId": "e4",
   "studentId": "u4",
   "courseId": "c4",
   "method": "GoPay",
   "amount": 650000,
   "date": "2026-11-03",
   "status": "Menunggu Konfirmasi"
  },
  {
   "id": "TRX-20261030-001",
   "enrollmentId": "e5",
   "studentId": "u5",
   "courseId": "c5",
   "method": "Tunai",
   "amount": 300000,
   "date": "2026-10-30",
   "status": "Dibatalkan",
   "cancelledAt": "2026-10-31",
   "cancelReason": "Siswa tidak jadi mengikuti kursus dan meminta pembatalan."
  },
  {
   "id": "TRX-20261104-001",
   "enrollmentId": "emw21ltpr58p",
   "studentId": "u3",
   "courseId": "c8",
   "method": "Virtual Account BCA",
   "amount": 400000,
   "date": "2026-11-04",
   "status": "Dibatalkan",
   "cancelledAt": "2026-11-04",
   "cancelReason": "Siswa meminta dibatalkan"
  },
  {
   "id": "TRX-20261106-001",
   "enrollmentId": "emw51atxhqqp",
   "studentId": "u3",
   "courseId": "c5",
   "method": "",
   "amount": 300000,
   "date": "2026-11-06",
   "status": "Dibatalkan",
   "cancelledAt": "2026-11-08",
   "cancelReason": "Siswa ingin dibatalkan transaksinya"
  },
  {
   "id": "TRX-20261109-001",
   "enrollmentId": "emw8kx2eik15",
   "studentId": "u4",
   "courseId": "c5",
   "method": "Kartu Kredit/Debit",
   "amount": 300000,
   "date": "2026-11-09",
   "status": "Menunggu Konfirmasi",
   "payRef": "VISA •••• 1114"
  },
  {
   "id": "TRX-20261109-002",
   "enrollmentId": "emw8x1fm0xdy",
   "studentId": "u5",
   "courseId": "c3",
   "method": "",
   "amount": 850000,
   "date": "2026-11-09",
   "status": "Belum Dibayar"
  },
  {
   "id": "TRX-20261110-001",
   "enrollmentId": "emwavgffz4qc",
   "studentId": "umw9a9eh78qo",
   "courseId": "cmwav213hi9b",
   "method": "Alfamart",
   "amount": 550000,
   "date": "2026-11-10",
   "status": "Berhasil",
   "payRef": "ALFA-3424-6194",
   "confirmedAt": "2026-11-10"
  },
  {
   "id": "TRX-20261111-001",
   "enrollmentId": "emwbnnxodv4c",
   "studentId": "umw9ab6xk6ga",
   "courseId": "c7",
   "method": "QRIS",
   "amount": 700000,
   "date": "2026-11-11",
   "status": "Berhasil",
   "payRef": "QRIS-53663820",
   "confirmedAt": "2026-11-11"
  },
  {
   "id": "TRX-20261111-002",
   "enrollmentId": "emwc636tivj7",
   "studentId": "umw9ab6xk6ga",
   "courseId": "c5",
   "method": "Virtual Account BCA",
   "amount": 300000,
   "date": "2026-11-11",
   "status": "Berhasil",
   "payRef": "3935 8389 1398 3573",
   "confirmedAt": "2026-11-11"
  },
  {
   "id": "TRX-20261112-001",
   "enrollmentId": "emwd1fymf4bj",
   "studentId": "u5",
   "courseId": "c8",
   "method": "DOKU",
   "amount": 400000,
   "date": "2026-11-12",
   "status": "Berhasil",
   "payRef": "0812****222",
   "confirmedAt": "2026-11-12"
  },
  {
   "id": "TRX-20261112-002",
   "enrollmentId": "emwd1jcfpys8",
   "studentId": "umw9ab6xk6ga",
   "courseId": "cmwc3qij6tay",
   "method": "GoPay",
   "amount": 450000,
   "date": "2026-11-12",
   "status": "Berhasil",
   "payRef": "0836****315",
   "confirmedAt": "2026-11-12"
  },
  {
   "id": "TRX-20261112-003",
   "enrollmentId": "emwd1rr9ol99",
   "studentId": "u3",
   "courseId": "c6",
   "method": "Tunai",
   "amount": 250000,
   "date": "2026-11-12",
   "status": "Dibatalkan",
   "payRef": "UPS-3346-5664",
   "cancelledAt": "2026-11-12",
   "cancelReason": "Siswa tidak jadi mengikuti kursus tersebut."
  },
  {
   "id": "TRX-20261205-001",
   "enrollmentId": "emx9u35rfadd",
   "studentId": "u5",
   "courseId": "c6",
   "method": "Virtual Account BNI",
   "amount": 250000,
   "date": "2026-12-05",
   "status": "Berhasil",
   "payRef": "8808 2557 3059 2679",
   "confirmedAt": "2026-12-05"
  },
  {
   "id": "TRX-20261205-002",
   "enrollmentId": "emx9u67ytsa7",
   "studentId": "u4",
   "courseId": "cmwc4dsd99e1",
   "method": "Kartu Kredit/Debit",
   "amount": 350000,
   "date": "2026-12-05",
   "status": "Berhasil",
   "payRef": "MASTERCARD •••• 1117",
   "confirmedAt": "2026-12-05"
  },
  {
   "id": "TRX-20261205-003",
   "enrollmentId": "emx9ugojh74x",
   "studentId": "umx9ufgz64xd",
   "courseId": "cmwc359nckdf",
   "method": "QRIS",
   "amount": 450000,
   "date": "2026-12-05",
   "status": "Berhasil",
   "payRef": "QRIS-08551165",
   "confirmedAt": "2026-12-05"
  },
  {
   "id": "TRX-20261205-004",
   "enrollmentId": "emx9uhk3z2p2",
   "studentId": "umx9ufgz64xd",
   "courseId": "c4",
   "method": "QRIS",
   "amount": 650000,
   "date": "2026-12-05",
   "status": "Berhasil",
   "payRef": "QRIS-80370950",
   "confirmedAt": "2026-12-05"
  },
  {
   "id": "TRX-20261205-005",
   "enrollmentId": "emx9ui4617dm",
   "studentId": "umx9ufgz64xd",
   "courseId": "c3",
   "method": "DANA",
   "amount": 850000,
   "date": "2026-12-05",
   "status": "Menunggu Konfirmasi",
   "payRef": "0371****931"
  }
 ],
 "materials": [
  {
   "id": "m1",
   "courseId": "c1",
   "title": "Persamaan Kuadrat",
   "content": "Rumus ABC, faktorisasi, dan melengkapkan kuadrat sempurna.",
   "date": "2026-10-25"
  },
  {
   "id": "m2",
   "courseId": "c1",
   "title": "Trigonometri Dasar",
   "content": "Sin, cos, tan dan identitas dasar.",
   "date": "2026-10-30"
  },
  {
   "id": "m3",
   "courseId": "c3",
   "title": "Pengenalan HTML",
   "content": "Struktur dokumen, tag heading, paragraf, list, dan link.",
   "date": "2026-10-28"
  },
  {
   "id": "m4",
   "courseId": "c3",
   "title": "CSS Flexbox",
   "content": "Layout responsif dengan flexbox dan grid.",
   "date": "2026-11-01"
  },
  {
   "id": "m5",
   "courseId": "c2",
   "title": "Daily Conversation",
   "content": "Ungkapan percakapan sehari-hari dan latihan dialog.",
   "date": "2026-10-20"
  }
 ],
 "logs": [
  {
   "id": "l1",
   "teacherId": "t1",
   "text": "Menambahkan materi \"Persamaan Kuadrat\"",
   "date": "2026-10-25"
  },
  {
   "id": "l2",
   "teacherId": "t1",
   "text": "Mengajar Matematika SMA - Andi Pratama",
   "date": "2026-10-31"
  }
 ]
};

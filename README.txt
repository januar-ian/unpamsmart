UNPAM SMART - Platform Les Privat & Kursus Online
=================================================
Tugas Digital Entrepreneurship & Pemrograman Web I - Universitas Pamulang

STRUKTUR FOLDER
unpamsmart/
  index.html, login.html, register.html, invoice.html
  img/            -> unpam.jpeg, logo-unpam.png, favicon.ico, qr-code.png; katalog/gambar kursus
  admin/ guru/ siswa/  -> dashboard masing-masing peran
  assets/css/style.css
  assets/js/      -> carousel (geser katalog), seed-data (data bawaan), storage, auth, icons, app, payment, gateway, admin, guru, siswa, xlsx-lite, pdf-lite, catalog

AKUN DEMO
Admin : admin / admin123
Guru  : guru / guru123   (akun guru lain: sarah, rizky, dewi, aji, 
                          bayu, rahmat, linda. Password: (username)123)
Siswa : siswa / siswa123 (atau daftar akun baru lewat Registrasi)
        siswa lain: sinta / sinta123, dimas / dimas123, aditia / aditia123, ijatri/ ijatri123

ALUR DEMO
   1. Beranda: tunjukkan hero, kursus online, les privat, guru, FAQ. Klik "Detail" pada kursus.
   2. Registrasi siswa baru (register.html), lalu login sebagai siswa.
   3. Siswa: Daftar Kursus -> Daftar Sekarang -> pilih jadwal -> pilih metode bayar -> Konfirmasi Pembayaran (status: Menunggu Konfirmasi).
   4. Logout, login Admin -> menu Transaksi -> klik Konfirmasi (status: Berhasil).
   5. Admin: kelola Siswa, Guru, Kursus (tambah/edit/hapus/harga), Pendaftaran, Laporan (filter + Cetak/Simpan PDF atau Excel), Pengaturan (Reset Data Demo).
   6. Login Siswa lagi -> Transaksi -> Invoice -> Cetak / Simpan PDF. Invoice berstempel LUNAS hanya jika sudah dikonfirmasi admin dan DIBATALKAN jika siswa ingin membatalkan transaksi via admin
   7. Login Guru: lihat kelas & siswa, ubah status pembelajaran, tambah/edit materi, jadwal, riwayat.
   8. Siswa membuka Kursus Saya -> Lihat Materi (muncul setelah pembayaran dikonfirmasi).
   9. Coba buka siswa/dashboard.html saat login sebagai guru: akses ditolak (proteksi role).


CATATAN PENTING
Data disimpan di LocalStorage browser dan tidak tersinkronisasi antar perangkat.
Gunakan Pengaturan > Reset Data Demo untuk mengembalikan data awal.
Pembayaran hanya simulasi, tidak terhubung ke bank/payment gateway.
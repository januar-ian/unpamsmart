/* Payment.js - Verifikasi pembayaran oleh Admin (konfirmasi / batalkan) dan Invoice */

/** Daftar metode pembayaran */
const METHODS = [
  'Kartu Kredit/Debit',
  'Virtual Account BCA',
  'Virtual Account BRI',
  'Virtual Account Mandiri',
  'Virtual Account BNI',
  'Virtual Account Permata',
  'GoPay',
  'OVO',
  'DANA',
  'ShopeePay',
  'DOKU',
  'QRIS',
  'Tunai',
  'Alfamart',
  'Indomaret'
];

const Pay = {
  /** Admin konfirmasi pembayaran */
  approve(id) {
    const db = Store.load();
    const payment = byId(db.payments, id);
    payment.status = 'Berhasil';
    payment.confirmedAt = Store.today();

    const enrollment = byId(db.enrollments, payment.enrollmentId);
    if (enrollment) enrollment.status = 'Aktif';

    Store.save(db);
    UI.toast('Pembayaran dikonfirmasi: Berhasil');
    Dash.refresh();
  },

  /** Admin batalkan transaksi */
  cancel(id) {
    const db = Store.load();
    const payment = byId(db.payments, id);
    if (!payment || payment.status === 'Dibatalkan') {
      UI.toast('Transaksi sudah dibatalkan.', 'bad');
      return;
    }

    const warning =
      payment.status === 'Berhasil'
        ? `<div class="alert bad">Transaksi ini sudah dikonfirmasi. Jika dibatalkan, akses materi siswa dicabut
           dan transaksi tidak dihitung sebagai pendapatan.</div>`
        : '';

    UI.modal(
      'Batalkan Transaksi',
      `${warning}
       <div class="bill">
         <div><span>No. Transaksi</span><b>${payment.id}</b></div>
         <div><span>Siswa</span><b>${esc(Store.name(db, payment.studentId))}</b></div>
         <div><span>Kursus</span><b>${esc(nameOf(db.courses, payment.courseId))}</b></div>
         <div class="tot"><span>Total</span><span>${Store.rp(payment.amount)}</span></div>
       </div>
       <label class="fl">Keterangan pembatalan
         <textarea id="cr" rows="3" placeholder="Contoh: Bukti pembayaran tidak valid / siswa meminta pembatalan"></textarea>
       </label>`,
      `<button class="btn out" onclick="UI.close()">Kembali</button>
       <button class="btn red" id="cx">Ya, Batalkan Transaksi</button>`
    );

    $('#cx').onclick = () => {
      const reason = $('#cr').value.trim() || 'Dibatalkan oleh admin.';
      const db = Store.load();
      const target = byId(db.payments, id);
      target.status = 'Dibatalkan';
      target.cancelledAt = Store.today();
      target.cancelReason = reason;

      const enrollment = byId(db.enrollments, target.enrollmentId);
      if (enrollment) enrollment.status = 'Dibatalkan';

      Store.save(db);
      UI.close();
      UI.toast('Transaksi dibatalkan');
      Dash.refresh();
    };
  },

  /** Buka invoice */
  inv(id) {
    window.open(Auth.root + 'invoice.html?id=' + id, '_blank');
  },

  /** Isi halaman invoice */
  invoice() {
    const id = new URLSearchParams(location.search).get('id');
    const user = Auth.user();
    const db = Store.load();
    const payment = byId(db.payments, id);

    const allowed = user && payment && user.role !== 'guru' && !(user.role === 'siswa' && payment.studentId !== user.id);
    if (!allowed) {
      document.body.innerHTML = `
        <div class="inv">
          <h2>Akses ditolak</h2>
          <p>Anda tidak berhak melihat invoice ini.</p><br>
          <a class="btn" href="login.html">Login</a>
        </div>`;
      return;
    }

    const course = byId(db.courses, payment.courseId);
    const teacher = byId(db.teachers, course.teacherId) || {};
    const paid = payment.status === 'Berhasil';
    const cancelled = payment.status === 'Dibatalkan';
    const row = (label, value) => `<tr><td class="il">${label}</td><td class="iv"><b>${value}</b></td></tr>`;

    /* Total */
    const totalStyle = cancelled
      ? 'font-size:1.3rem;color:#94a3b8;text-decoration:line-through'
      : 'font-size:1.3rem;color:#2e3aa8';
    const total = `<span style="${totalStyle}">${Store.rp(payment.amount)}</span>`;

    /* Stempel & catatan di bawah invoice */
    const stamp = cancelled ? { cls: 'x', text: 'DIBATALKAN' } : paid ? { cls: '', text: 'LUNAS' } : { cls: 'p', text: 'BELUM LUNAS' };
    const note = cancelled
      ? {
          cls: 'bad',
          html: `<b>Transaksi ini telah dibatalkan oleh Admin pada ${payment.cancelledAt || '-'}.</b><br>
                 Keterangan: ${esc(payment.cancelReason || 'Dibatalkan oleh admin.')}<br>
                 Invoice ini tidak berlaku sebagai bukti pembayaran.`
        }
      : paid
        ? {
            cls: 'ok',
            html: `Pembayaran berhasil dikonfirmasi oleh Admin pada ${payment.confirmedAt || payment.date}.
                   Terima kasih telah belajar bersama Unpam Smart.`
          }
        : { cls: 'info', html: 'Invoice ini belum dinyatakan lunas karena pembayaran belum dikonfirmasi admin.' };

    const number = payment.id.slice(4);
    const backTarget = `${user.role}/dashboard.html#${user.role === 'admin' ? 'transaksi' : 'bayar'}`;
    document.title = 'Invoice-' + number;

    document.body.innerHTML = `
      <div class="invbar noprint">
        <button class="btn" onclick="print()">${Icon('printer', 17)} Cetak Invoice</button>
        <button class="btn acc" onclick="print()">${Icon('file', 17)} Simpan PDF (Print Browser)</button>
        <a class="btn out" href="${backTarget}">${Icon('arrowleft', 17)} Kembali ke Dashboard</a>
      </div>
      <div class="inv">
        <div class="inv-h">
          <div>
            <div class="logo">${brand()}</div>
            <small>Platform Les Privat &amp; Kursus Online<br>Universitas Pamulang</small>
          </div>
          <div class="inv-no"><h2>INVOICE</h2><b>INV-${number}</b></div>
        </div>
        <div class="stamp ${stamp.cls}">${stamp.text}</div>
        <table>
          ${row('No. Transaksi', payment.id)}
          ${row('Tanggal Transaksi', payment.date)}
          ${row('Nama Siswa', esc(Store.name(db, payment.studentId)))}
          ${row('Nama Kursus', esc(course.name))}
          ${row('Nama Guru', esc(teacher.name || '-'))}
          ${row('Jenis Program', course.type)}
          ${row('Harga Kursus', Store.rp(course.price))}
          ${row('Metode Pembayaran', esc(payment.method || '-'))}
          ${payment.payRef ? row('Referensi Pembayaran', esc(payment.payRef)) : ''}
          ${row('Status Pembayaran', payment.status)}
          ${cancelled ? row('Tanggal Dibatalkan', payment.cancelledAt || '-') : ''}
          ${row('Total Pembayaran', total)}
        </table>
        <div class="alert ${note.cls}" style="margin-top:20px">${note.html}</div>
      </div>`;
  }
};
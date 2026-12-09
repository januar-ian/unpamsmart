/* siswa.js - Dashboard Siswa: daftar kursus, kursus saya, transaksi, profil */

const Siswa = {
  /* ---------- Aksi ---------- */

  /** Pendaftaran kursus: pilih jadwal, buat pendaftaran + tagihan, lalu buka pembayaran. */
  enroll(courseId) {
    const db = Store.load();
    const course = byId(db.courses, courseId);
    const user = Auth.user();

    const alreadyEnrolled = db.enrollments.some(
      e => e.studentId === user.id && e.courseId === courseId && e.status !== 'Dibatalkan'
    );
    if (alreadyEnrolled) {
      UI.toast('Anda sudah terdaftar di kursus ini.', 'bad');
      return;
    }

    const scheduleOptions = course.schedule
      .split(',')
      .map(s => `<option>${s.trim()}</option>`)
      .join('');
    UI.modal(
      'Daftar: ' + course.name,
      `<div class="bill">
         <div><span>Kursus</span><b>${course.name}</b></div>
         <div><span>Program</span><b>${course.type}</b></div>
         <div><span>Durasi</span><b>${course.duration}</b></div>
         <div class="tot"><span>Total Tagihan</span><span>${Store.rp(course.price)}</span></div>
       </div>
       <label class="fl">Pilih Jadwal Belajar<select id="sj">${scheduleOptions}</select></label>`,
      `<button class="btn out" onclick="UI.close()">Batal</button>
       <button class="btn acc" id="go">Daftar &amp; Lanjut Bayar</button>`
    );

    $('#go').onclick = () => {
      const db = Store.load();
      const today = Store.today();
      const enrollment = {
        id: Store.uid('e'),
        studentId: user.id,
        courseId,
        schedule: $('#sj').value,
        status: 'Menunggu Pembayaran',
        progress: 'Belum Mulai',
        date: today
      };
      const payment = {
        id: Store.trxNo(db),
        enrollmentId: enrollment.id,
        studentId: user.id,
        courseId,
        method: '',
        amount: course.price,
        date: today,
        status: 'Belum Dibayar'
      };
      db.enrollments.push(enrollment);
      db.payments.push(payment);
      Store.save(db);

      UI.close();
      UI.toast('Pendaftaran berhasil! Silakan lakukan pembayaran.');
      location.hash = 'bayar';
      Dash.go();
      Pay.open(payment.id);
    };
  },

  /** Pendaftaran Siswa */
  pending() {
    const courseId = sessionStorage.getItem('pe');
    if (!courseId) return;
    sessionStorage.removeItem('pe');
    Siswa.enroll(courseId);
  },

  materi(enrollmentId) {
    const db = Store.load();
    const enrollment = byId(db.enrollments, enrollmentId);
    const course = byId(db.courses, enrollment.courseId);
    const materials = db.materials.filter(m => m.courseId === course.id);
    const body = materials.length
      ? materials
          .map(m => `<div class="bill"><b>${m.title}</b><span class="mut">${m.date}</span><br>${m.content}</div>`)
          .join('')
      : '<p class="empty">Belum ada materi.</p>';
    UI.modal('Materi: ' + course.name, body);
  },

  profil() {
    const user = Auth.user();
    const fields = [
      { k: 'name', l: 'Nama' },
      { k: 'email', l: 'Email', t: 'email' },
      { k: 'phone', l: 'No. HP' },
      { k: 'password', l: 'Password' }
    ];
    UI.form('Edit Profil', fields, user, data => {
      if (data.password.length < 6) {
        UI.toast('Password minimal 6 karakter', 'bad');
        return false;
      }
      const db = Store.load();
      Object.assign(byId(db.users, user.id), data);
      Store.save(db);
      UI.toast('Profil diperbarui');
      Dash.side();
      Dash.refresh();
    });
  }
};

/* ---------- Halaman (view) ---------- */

const SiswaViews = {
  home(view) {
    const db = Store.load();
    const user = Auth.user();
    const enrollments = db.enrollments.filter(e => e.studentId === user.id);
    const payments = db.payments.filter(p => p.studentId === user.id);
    const unpaid = payments.filter(p => p.status !== 'Berhasil' && p.status !== 'Dibatalkan');
    const paidTotal = payments.filter(p => p.status === 'Berhasil').reduce((sum, p) => sum + p.amount, 0);

    view.innerHTML =
      `<div class="alert info">Halo, <b>${esc(user.name)}</b>! Selamat belajar di Unpam Smart.</div>` +
      UI.stats([
        { icon: 'library', label: 'Kursus Aktif', value: enrollments.filter(e => e.status === 'Aktif').length, href: '#saya' },
        { icon: 'hourglass', label: 'Tagihan Belum Lunas', value: unpaid.length, href: '#bayar' },
        { icon: 'wallet', label: 'Total Dibayar', value: Store.rp(paidTotal), href: '#bayar' }
      ]) +
      UI.head('Jadwal Belajar') +
      UI.table(
        ['Kursus', 'Jadwal', 'Status'],
        enrollments.map(e => [nameOf(db.courses, e.courseId), e.schedule, UI.badge(e.status)])
      );
  },

  profil(view) {
    const user = Auth.user();
    view.innerHTML = `
      <div class="card tc" style="max-width:480px">
        <div class="av">${esc(user.name[0])}</div>
        <h3>${esc(user.name)}</h3>
        <p class="mut">${esc(user.email || '')}<br>${esc(user.phone || '')}<br>Username: ${esc(user.username)}</p>
        <br><button class="btn" onclick="Siswa.profil()">Edit Profil</button>
      </div>`;
  },

  kursus(view) {
    Site.enrollFn = 'Siswa.enroll';
    const db = Store.load();
    view.innerHTML = `<div class="grid">${db.courses.map(c => Site.card(c, db)).join('')}</div>`;
  },

  saya(view) {
    const db = Store.load();
    const user = Auth.user();
    const rows = db.enrollments
      .filter(e => e.studentId === user.id)
      .map(e => {
        const course = byId(db.courses, e.courseId);
        const active = e.status === 'Aktif';
        return [
          course.name,
          nameOf(db.teachers, course.teacherId),
          e.schedule,
          UI.badge(active ? e.progress : e.status),
          active
            ? `<button class="btn sm" onclick="Siswa.materi('${e.id}')">Lihat Materi</button>`
            : '<span class="mut">Bayar dahulu</span>'
        ];
      });
    view.innerHTML = UI.head('Kursus & Jadwal Saya') + UI.table(['Kursus', 'Guru', 'Jadwal', 'Pembelajaran', 'Materi'], rows);
  },

  bayar(view) {
    const db = Store.load();
    const user = Auth.user();
    const rows = db.payments
      .filter(p => p.studentId === user.id)
      .reverse()
      .map(p => [
        p.id,
        p.date,
        nameOf(db.courses, p.courseId),
        p.method || '-',
        Store.rp(p.amount),
        UI.badge(p.status),
        (p.status === 'Belum Dibayar' ? `<button class="btn sm acc" onclick="Pay.open('${p.id}')">Bayar</button>` : '') +
          `<button class="btn sm" onclick="Pay.inv('${p.id}')">Invoice</button>`
      ]);
    view.innerHTML =
      UI.head('Status Pembayaran & Riwayat Transaksi') +
      UI.table(['No. Transaksi', 'Tanggal', 'Kursus', 'Metode', 'Total', 'Status', 'Aksi'], rows);
  }
};

Siswa.menu = [
  { id: 'home', label: 'Dashboard', icon: 'dashboard', render: SiswaViews.home },
  { id: 'profil', label: 'Profil', icon: 'user', render: SiswaViews.profil },
  { id: 'kursus', label: 'Daftar Kursus', icon: 'library', render: SiswaViews.kursus },
  { id: 'saya', label: 'Kursus Saya', icon: 'student', render: SiswaViews.saya },
  { id: 'bayar', label: 'Transaksi', icon: 'card', render: SiswaViews.bayar }
];
/* ]guru.js - Dashboard Guru: kelas & siswa, jadwal, materi, riwayat mengajar */

const Guru = {
  /** Data guru yang sedang login beserta kursus yang diajarnya. */
  context() {
    const db = Store.load();
    const user = Auth.user();
    const teacher = byId(db.teachers, user.teacherId) || {};
    const courses = db.courses.filter(c => c.teacherId === teacher.id);
    return { db, user, teacher, courses, courseIds: courses.map(c => c.id) };
  },

  /** Ubah status belajar */
  setStatus(enrollmentId, value) {
    const db = Store.load();
    const enrollment = byId(db.enrollments, enrollmentId);
    const course = byId(db.courses, enrollment.courseId);
    enrollment.progress = value;
    Store.log(db, course.teacherId, `Status belajar ${Store.name(db, enrollment.studentId)} (${course.name}): ${value}`);
    Store.save(db);
    UI.toast('Status diperbarui');
  },

  /** Tambah / edit materi. */
  mat(id) {
    const { db, courses } = Guru.context();
    const current = id ? byId(db.materials, id) : {};
    const fields = [
      { k: 'courseId', l: 'Kursus', t: 'select', o: courses.map(c => [c.id, c.name]) },
      { k: 'title', l: 'Judul Materi' },
      { k: 'content', l: 'Isi Materi', t: 'textarea' }
    ];
    UI.form(id ? 'Edit Materi' : 'Tambah Materi', fields, current, data => {
      const db = Store.load();
      if (id) Object.assign(byId(db.materials, id), data);
      else db.materials.push({ id: Store.uid('m'), date: Store.today(), ...data });
      Store.log(db, Auth.user().teacherId, `${id ? 'Mengedit' : 'Menambahkan'} materi "${data.title}"`);
      Store.save(db);
      UI.toast('Materi tersimpan');
      Dash.refresh();
    });
  },

  delMat(id) {
    UI.confirm('Hapus materi ini?', () => {
      const db = Store.load();
      db.materials = db.materials.filter(m => m.id !== id);
      Store.save(db);
      Dash.refresh();
    });
  }
};

/* ---------- Halaman (view) ---------- */

const GuruViews = {
  home(view) {
    const { db, user, courses, courseIds } = Guru.context();
    const active = db.enrollments.filter(e => courseIds.includes(e.courseId) && e.status === 'Aktif');
    const materialCount = db.materials.filter(m => courseIds.includes(m.courseId)).length;

    view.innerHTML =
      `<div class="alert info">Selamat datang, <b>${esc(user.name)}</b>!</div>` +
      UI.stats([
        { icon: 'library', label: 'Kursus Diajar', value: courses.length, href: '#kelas' },
        { icon: 'student', label: 'Siswa Aktif', value: active.length, href: '#kelas' },
        { icon: 'book', label: 'Materi', value: materialCount, href: '#materi' }
      ]) +
      UI.head('Jadwal Terdekat') +
      UI.table(
        ['Kursus', 'Siswa', 'Jadwal'],
        active.slice(0, 5).map(e => [nameOf(db.courses, e.courseId), Store.name(db, e.studentId), e.schedule])
      );
  },

  profil(view) {
    const { user, teacher } = Guru.context();
    view.innerHTML = `
      <div class="card tc" style="max-width:480px">
        <div class="av">${esc(user.name[0])}</div>
        <h3>${esc(user.name)}</h3>
        <p class="mut">${esc(teacher.subject)}<br>${esc(teacher.email)}</p>
        <p style="margin-top:10px">${esc(teacher.bio)}</p>
        <p class="mut">Username: ${esc(user.username)}</p>
      </div>`;
  },

  kelas(view) {
    const { db, courses } = Guru.context();
    const progressSelect = e =>
      `<select onchange="Guru.setStatus('${e.id}',this.value)">` +
      ['Belum Mulai', 'Sedang Berjalan', 'Selesai']
        .map(s => `<option ${s === e.progress ? 'selected' : ''}>${s}</option>`)
        .join('') +
      '</select>';

    view.innerHTML =
      courses
        .map(course => {
          const enrollments = db.enrollments.filter(e => e.courseId === course.id);
          const thumb = Site.src(course) ? `<img src="${Site.src(course)}" alt="">` : Icon(course.icon, 20);
          const rows = enrollments.map(e => [
            Store.name(db, e.studentId),
            e.schedule,
            UI.badge(e.status),
            e.status === 'Aktif' ? progressSelect(e) : '<span class="mut">Menunggu pembayaran</span>'
          ]);
          return `
            <div class="card">
              <h3 class="ct"><span class="mini">${thumb}</span>${esc(course.name)}</h3>
              <p class="mut">${course.type} · ${course.duration} · ${course.schedule}</p><br>
              ${UI.table(['Siswa', 'Jadwal', 'Pembayaran', 'Status Pembelajaran'], rows)}
            </div>`;
        })
        .join('') || '<p class="empty">Belum ada kursus.</p>';
  },

  jadwal(view) {
    const { db, courseIds } = Guru.context();
    const rows = db.enrollments
      .filter(e => courseIds.includes(e.courseId) && e.status === 'Aktif')
      .map(e => {
        const course = byId(db.courses, e.courseId);
        return [course.name, course.type, Store.name(db, e.studentId), e.schedule];
      });
    view.innerHTML = UI.head('Jadwal Mengajar') + UI.table(['Kursus', 'Jenis', 'Siswa', 'Jadwal'], rows);
  },

  materi(view) {
    const { db, courseIds } = Guru.context();
    const rows = db.materials
      .filter(m => courseIds.includes(m.courseId))
      .map(m => [
        nameOf(db.courses, m.courseId),
        m.title,
        m.date,
        `<button class="btn sm" onclick="Guru.mat('${m.id}')">Edit</button>
         <button class="btn sm red" onclick="Guru.delMat('${m.id}')">Hapus</button>`
      ]);
    view.innerHTML =
      UI.head('Materi Pembelajaran', '<button class="btn" onclick="Guru.mat()">+ Tambah Materi</button>') +
      UI.table(['Kursus', 'Judul', 'Tanggal', 'Aksi'], rows);
  },

  riwayat(view) {
    const { db, teacher } = Guru.context();
    const rows = db.logs.filter(l => l.teacherId === teacher.id).map(l => [l.date, l.text]);
    view.innerHTML = UI.head('Riwayat Kegiatan Mengajar') + UI.table(['Tanggal', 'Kegiatan'], rows);
  }
};

Guru.menu = [
  { id: 'home', label: 'Dashboard', icon: 'dashboard', render: GuruViews.home },
  { id: 'profil', label: 'Profil', icon: 'user', render: GuruViews.profil },
  { id: 'kelas', label: 'Kelas & Siswa', icon: 'school', render: GuruViews.kelas },
  { id: 'jadwal', label: 'Jadwal Mengajar', icon: 'calendar', render: GuruViews.jadwal },
  { id: 'materi', label: 'Materi', icon: 'book', render: GuruViews.materi },
  { id: 'riwayat', label: 'Riwayat Mengajar', icon: 'history', render: GuruViews.riwayat }
];
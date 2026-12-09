/* admin.js - Dashboard Admin. */

/** Cation Button */
const actionBtn = (onclick, label, cls = '') => `<button class="btn sm ${cls}" onclick="${onclick}">${label}</button>`;

/* ==========================================================================
   1. AKUN
   ========================================================================== */

const ACCOUNT_ROLES = {
  guru: { label: 'Guru', icon: 'teacher', desc: 'Pengajar kursus dan les privat' },
  siswa: { label: 'Siswa', icon: 'student', desc: 'Peserta kursus dan les privat' },
  admin: { label: 'Admin', icon: 'shield', desc: 'Pengelola sistem' }
};

const ACCOUNT_FIELDS = {
  admin: [
    { k: 'name', l: 'Nama Admin' },
    { k: 'username', l: 'Username' },
    { k: 'password', l: 'Password' }
  ],
  guru: [
    { k: 'name', l: 'Nama Guru' },
    { k: 'subject', l: 'Bidang Keahlian' },
    { k: 'email', l: 'Email', t: 'email' },
    { k: 'phone', l: 'No. HP', t: 'tel' },
    { k: 'username', l: 'Username Akun' },
    { k: 'password', l: 'Password Akun' },
    { k: 'bio', l: 'Bio Singkat', t: 'textarea' }
  ],
  siswa: [
    { k: 'name', l: 'Nama Lengkap' },
    { k: 'username', l: 'Username' },
    { k: 'password', l: 'Password' },
    { k: 'email', l: 'Email', t: 'email' },
    { k: 'phone', l: 'No. HP' }
  ]
};

const Accounts = {
  /* Pencarian & filter halaman Akun */
  filter: 'semua',
  query: '',

  resetFilter() {
    this.filter = 'semua';
    this.query = '';
  },

  /** Main Admin */
  primaryAdminId(db) {
    const first = db.users.find(u => u.role === 'admin');
    return first ? first.id : null;
  },

  /* ---------- Daftar akun ---------- */

  /** Semua akun, bisa difilter & dicari. */
  visibleRows(db) {
    const order = { admin: 0, guru: 1, siswa: 2 };
    const q = this.query.trim().toLowerCase();
    return db.users
      .map((user, index) => ({ user, index }))
      .sort((a, b) => order[a.user.role] - order[b.user.role] || a.index - b.index)
      .map(({ user }) => user)
      .filter(u => this.filter === 'semua' || u.role === this.filter)
      .filter(u => !q || u.name.toLowerCase().includes(q) || u.username.toLowerCase().includes(q));
  },

  tableHtml() {
    const db = Store.load();
    const primary = this.primaryAdminId(db);
    const me = Auth.user();

    const rows = this.visibleRows(db).map(u => {
      const teacher = u.role === 'guru' ? byId(db.teachers, u.teacherId) || {} : null;
      const contact = teacher || u;

      /* Kolom Nama */
      const nameCell = teacher
        ? `<b>${esc(u.name)}</b><br><small class="mut">${esc(teacher.subject || '')}</small>`
        : `<b>${esc(u.name)}</b>`;

      /* Kolom Peran */
      let roleCell = UI.badge(ACCOUNT_ROLES[u.role].label, 'role-' + u.role);
      if (u.id === me.id) roleCell += ' ' + UI.badge('Anda', 'ok');

      /* Kolom Aksi */
      let remove = actionBtn(`Accounts.remove('${u.id}')`, 'Hapus', 'red');
      if (u.id === primary) {
        remove = `<span class="lock" title="Admin utama tidak dapat dihapus">${Icon('lock', 16)}</span>`;
      } else if (u.id === me.id) {
        remove = `<span class="lock" title="Akun yang sedang digunakan tidak dapat dihapus">${Icon('lock', 16)}</span>`;
      }

      return [
        nameCell,
        esc(u.username),
        roleCell,
        u.role === 'admin' ? '-' : esc(contact.email || '-'),
        u.role === 'admin' ? '-' : esc(contact.phone || '-'),
        actionBtn(`Accounts.edit('${u.role}','${u.id}')`, 'Edit') + remove
      ];
    });

    if (!rows.length) return '<div class="tw"><p class="empty">Tidak ada akun yang cocok.</p></div>';
    return UI.table(['Nama', 'Username', 'Peran', 'Email', 'No. HP', 'Aksi'], rows);
  },

  chipsHtml() {
    const chips = [['semua', 'Semua'], ['guru', 'Guru'], ['siswa', 'Siswa'], ['admin', 'Admin']];
    return chips
      .map(([key, label]) => `<button class="fchip ${this.filter === key ? 'on' : ''}" onclick="Accounts.setFilter('${key}')">${label}</button>`)
      .join('');
  },

  /* Perbarui chip dan tabel */
  refreshList() {
    const chips = $('#acchips');
    const table = $('#actable');
    if (chips) chips.innerHTML = this.chipsHtml();
    if (table) table.innerHTML = this.tableHtml();
  },

  setFilter(key) {
    this.filter = key;
    this.refreshList();
  },

  setQuery(text) {
    this.query = text;
    this.refreshList();
  },

  render(view) {
    view.innerHTML =
      UI.head('Daftar Akun', '<button class="btn" onclick="Accounts.add()">+ Tambah Akun</button>') +
      `<p class="mut" style="margin:-6px 0 16px">Kelola akun Admin, Guru, dan Siswa dalam satu tempat.</p>
       <div class="fchips" id="acchips">${this.chipsHtml()}</div>
       <div class="searchbar">
         ${Icon('search', 18)}
         <input id="acq" type="search" placeholder="Cari nama atau username..." value="${esc(this.query)}"
                oninput="Accounts.setQuery(this.value)" autocomplete="off">
       </div>
       <div id="actable">${this.tableHtml()}</div>`;
  },

  /* ---------- Tambah / edit ---------- */

  add() {
    if (this.filter !== 'semua') return this.edit(this.filter);

    const choices = Object.entries(ACCOUNT_ROLES)
      .map(
        ([role, r]) => `
          <button class="choice" onclick="UI.close();Accounts.edit('${role}')">
            <span class="pm-ic">${Icon(r.icon, 22)}</span>
            <span><b>${r.label}</b><small>${r.desc}</small></span>
          </button>`
      )
      .join('');
    UI.modal(
      'Tambah Akun',
      `<p class="mut" style="margin-bottom:12px">Pilih jenis akun yang akan dibuat.</p><div class="choose">${choices}</div>`,
      '<button class="btn out" onclick="UI.close()">Batal</button>'
    );
  },

  /** Gabungkan data akun */
  formValues(db, role, id) {
    if (!id) return {};
    const user = byId(db.users, id);
    if (role !== 'guru') return user;
    return { ...(byId(db.teachers, user.teacherId) || {}), username: user.username, password: user.password };
  },

  edit(role, id) {
    const db = Store.load();
    const title = (id ? 'Edit ' : 'Tambah ') + ACCOUNT_ROLES[role].label;
    UI.form(title, ACCOUNT_FIELDS[role], this.formValues(db, role, id), data => this.save(role, id, data));
  },

  /* Simpan form akun */
  save(role, id, data) {
    const db = Store.load();
    const own = id ? byId(db.users, id) : null;
    const username = data.username.trim();
    const fail = message => {
      UI.toast(message, 'bad');
      return false;
    };

    if (/\s/.test(username)) return fail('Username tidak boleh mengandung spasi');
    if (db.users.some(u => u.username === username && u !== own)) return fail('Username sudah dipakai');
    if (data.password.length < 6) return fail('Password minimal 6 karakter');

    const account = { username, password: data.password, name: data.name };

    if (role === 'guru') {
      /* Profil guru disimpan di teachers */
      const { username: _u, password: _p, ...profile } = data;
      const teacherId = own ? own.teacherId : Store.uid('g');
      const teacher = byId(db.teachers, teacherId);
      if (teacher) Object.assign(teacher, profile);
      else db.teachers.push({ id: teacherId, ...profile });

      if (own) Object.assign(own, account);
      else db.users.push({ id: Store.uid('u'), role: 'guru', teacherId, ...account });
    } else {
      const extra = role === 'siswa' ? { email: data.email, phone: data.phone } : {};
      if (own) Object.assign(own, account, extra);
      else db.users.push({ id: Store.uid('u'), role, ...account, ...extra });
    }

    Store.save(db);
    UI.toast(role === 'guru' ? 'Data dan akun guru tersimpan' : 'Data tersimpan');
    if (own && own.id === Auth.user().id) Dash.side();
    Dash.refresh();
  },

  /* ---------- Hapus ---------- */

  remove(id) {
    const db = Store.load();
    const user = byId(db.users, id);
    if (!user) return;

    if (id === this.primaryAdminId(db)) {
      UI.toast('Admin utama tidak dapat dihapus, hanya bisa diedit.', 'bad');
      return;
    }
    if (id === Auth.user().id) {
      UI.toast('Akun yang sedang digunakan tidak dapat dihapus.', 'bad');
      return;
    }
    if (user.role === 'guru' && db.courses.some(c => c.teacherId === user.teacherId)) {
      UI.toast('Guru masih mengajar kursus. Ganti guru kursus dahulu.', 'bad');
      return;
    }

    UI.confirm(`Hapus akun <b>${esc(user.name)}</b>? Tindakan tidak dapat dibatalkan.`, () => {
      const db = Store.load();
      if (user.role === 'siswa') {
        db.enrollments = db.enrollments.filter(e => e.studentId !== id);
        db.payments = db.payments.filter(p => p.studentId !== id);
      }
      if (user.role === 'guru') db.teachers = db.teachers.filter(t => t.id !== user.teacherId);
      db.users = db.users.filter(u => u.id !== id);
      Store.save(db);
      UI.toast('Akun dihapus');
      Dash.refresh();
    });
  }
};

/* ==========================================================================
   2. KURSUS (data kursus, harga, gambar katalog)
   ========================================================================== */

const Courses = {
  /* Form tambah / edit kursus */
  edit(id) {
    const db = Store.load();
    const current = id ? byId(db.courses, id) : { icon: 'book' };
    const courseId = id || Store.uid('c');

    let icon = current.icon || 'book'; /* ikon terpilih */
    let picked = null; /* file gambar baru yang dipilih (belum disimpan) */
    let previewUrl = '';
    const locked = !!Site.src(current); /* sudah pakai gambar, ikon tidak bisa dipakai */

    const input = (name, label, type = 'text') =>
      `<label class="fl">${label}<input name="${name}" type="${type}" value="${esc(current[name] ?? '')}" required></label>`;
    const teacherOptions = db.teachers
      .map(t => `<option value="${t.id}" ${t.id === current.teacherId ? 'selected' : ''}>${esc(t.name)}</option>`)
      .join('');
    const typeOptions = ['Kursus Online', 'Les Privat']
      .map(o => `<option ${o === current.type ? 'selected' : ''}>${o}</option>`)
      .join('');

    UI.modal(
      (id ? 'Edit' : 'Tambah') + ' Kursus',
      `<form id="mf" onsubmit="return false">
         ${input('name', 'Nama Kursus')}
         <div class="fl">Gambar Kursus
           <div class="imgbox"><div id="ip" class="imgprev"></div><div id="ic" class="imgctl"></div></div>
           <div class="fst" id="fst"></div>
           <input type="file" id="ifile" accept="image/png,image/jpeg" hidden>
         </div>
         <label class="fl">Deskripsi<textarea name="desc" rows="3" required>${esc(current.desc || '')}</textarea></label>
         <label class="fl">Jenis Program<select name="type">${typeOptions}</select></label>
         <label class="fl">Guru<select name="teacherId">${teacherOptions}</select></label>
         ${input('duration', 'Durasi')}
         ${input('schedule', 'Jadwal (pisahkan dengan koma)')}
         ${input('price', 'Harga (Rp)', 'number')}
       </form>`,
      `<button class="btn out" onclick="UI.close()">Batal</button>
       <button class="btn" id="sv">Simpan</button>`
    );

    /* Status folder katalog */
    const showFolderStatus = async () => {
      const box = $('#fst');
      if (!box) return;
      const status = await Catalog.status();
      const text = {
        ok: [Icon('checkcircle', 16), 'Folder katalog terhubung. Gambar disimpan di sana.'],
        ask: [Icon('info', 16), 'Folder katalog sudah pernah dihubungkan, tetapi browser meminta izin lagi. Klik <b>Hubungkan Folder</b> atau <b>Simpan</b>.'],
        none: [Icon('info', 16), 'Gambar disimpan ke folder <b>katalog</b>. Klik <b>Hubungkan Folder</b>, lalu pilih folder proyek <b>unpamsmart</b> (yang berisi index.html). Cukup sekali.'],
        unsupported: [Icon('info', 16), 'Browser ini tidak bisa menulis ke folder. Gunakan Chrome/Edge, atau gambar akan diunduh dan harus dipindahkan manual ke <b>img/katalog</b>.']
      }[status];
      const connectBtn =
        status === 'none' || status === 'ask'
          ? `<button type="button" class="btn sm out" id="fbtn">${Icon('school', 15)} Hubungkan Folder</button>`
          : '';
      box.className = 'fst ' + (status === 'ok' ? 'ok' : '');
      box.innerHTML = `<span>${text[0]}</span><span>${text[1]}</span>${connectBtn}`;

      const btn = $('#fbtn');
      if (btn) {
        btn.onclick = async () => {
          try {
            await Catalog.connect();
            UI.toast('Folder terhubung');
          } catch (e) {
            if (e.name !== 'AbortError') UI.toast(e.message, 'bad');
          }
          showFolderStatus();
        };
      }
    };

    /* Pratinjau + kontrol gambar/ikon */
    const drawImagePicker = () => {
      const hasImage = picked || locked;
      const src = picked ? previewUrl : Site.src(current);
      $('#ip').innerHTML = hasImage
        ? `<img src="${src}" alt="Pratinjau gambar kursus">`
        : `<span class="big-ic">${Icon(icon, 44)}</span>`;

      if (hasImage) {
        const cancelBtn =
          picked && !locked ? '<button type="button" class="btn sm out" id="idrop">Batalkan Gambar</button>' : '';
        const note = locked
          ? 'Kursus ini sudah memakai gambar. Ikon tidak dapat digunakan lagi, gambar hanya bisa diganti dengan gambar lain.'
          : 'Gambar dipilih. Setelah disimpan, ikon tidak dapat digunakan lagi.';
        $('#ic').innerHTML = `
          <div class="row" style="margin:0">
            <button type="button" class="btn sm out" id="ipick">${Icon('upload', 15)} Ganti Gambar</button>${cancelBtn}
          </div>
          <small class="mut">${note}</small>`;
      } else {
        const iconButtons = COURSE_ICONS.map(
          k => `<button type="button" class="icb ${k === icon ? 'on' : ''}" data-k="${k}">${Icon(k, 20)}</button>`
        ).join('');
        $('#ic').innerHTML = `
          <div class="icpick">${iconButtons}</div>
          <div class="row" style="margin:0">
            <button type="button" class="btn sm out" id="ipick">${Icon('upload', 15)} Import Gambar</button>
          </div>
          <small class="mut">Pilih salah satu ikon, atau import gambar JPG/PNG (maks. 10 MB). Jika gambar sudah dipakai, ikon tidak bisa digunakan lagi.</small>`;
      }

      $('#ipick').onclick = () => $('#ifile').click();
      const drop = $('#idrop');
      if (drop) {
        drop.onclick = () => {
          picked = null;
          previewUrl = '';
          drawImagePicker();
        };
      }
      document.querySelectorAll('.icb').forEach(b => {
        b.onclick = () => {
          icon = b.dataset.k;
          drawImagePicker();
        };
      });
    };

    $('#ifile').onchange = e => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try {
        Catalog.check(file);
      } catch (err) {
        return UI.toast(err.message, 'bad');
      }
      picked = file;
      previewUrl = URL.createObjectURL(file);
      drawImagePicker();
    };

    drawImagePicker();
    showFolderStatus();

    /* Simpan */
    $('#sv').onclick = async () => {
      const form = $('#mf');
      if (!form.reportValidity()) return;
      const data = {};
      new FormData(form).forEach((val, key) => (data[key] = val));
      data.price = +data.price;
      data.icon = icon;

      /* Gambar baru */
      let saved = null;
      const oldFile = current.imgFile;
      if (picked) {
        $('#sv').disabled = true;
        try {
          saved = await Catalog.store(picked, courseId);
          data.imgFile = saved.name;
        } catch (err) {
          $('#sv').disabled = false;
          if (err.name !== 'AbortError') UI.toast(err.message || 'Gagal menyimpan gambar', 'bad');
          showFolderStatus();
          return;
        }
      }

      const db = Store.load();
      if (id) {
        const course = byId(db.courses, id);
        Object.assign(course, data);
        if (picked) delete course.img; /* data lama diganti file di folder */
      } else {
        db.courses.push({ id: courseId, status: 'Aktif', ...data });
      }
      Store.save(db);
      if (saved && oldFile && oldFile !== saved.name) Catalog.remove(oldFile);

      UI.close();
      UI.toast('Data tersimpan');
      Dash.refresh();

      if (saved && saved.mode === 'download') {
        UI.modal(
          'Pindahkan Gambar ke Folder Katalog',
          `<p>Browser ini tidak dapat menulis langsung ke folder. File gambar <b>${esc(saved.name)}</b> sudah diunduh.
             Pindahkan file tersebut ke folder <b>img/katalog</b> di dalam proyek agar gambar tampil di katalog.
             Agar gambar ini juga otomatis muncul di perangkat lain, unduh juga <b>seed-data.js</b>
             lalu ganti file <b>assets/js/seed-data.js</b>.</p>`,
          `<button class="btn out" onclick="Catalog.downloadSeed()">Unduh seed-data.js</button>
           <button class="btn" onclick="UI.close()">Mengerti</button>`
        );
      }
    };
  },

  remove(id) {
    const db = Store.load();
    if (db.enrollments.some(e => e.courseId === id)) {
      UI.toast('Kursus sudah memiliki pendaftaran, tidak bisa dihapus.', 'bad');
      return;
    }
    UI.confirm('Hapus data ini? Tindakan tidak dapat dibatalkan.', () => {
      const db = Store.load();
      db.courses = db.courses.filter(c => c.id !== id);
      Store.save(db);
      UI.toast('Data dihapus');
      Dash.refresh();
    });
  }
};

/* ==========================================================================
   3. LAPORAN
   ========================================================================== */

const REPORT_HEAD = ['No. Transaksi', 'Tanggal', 'Siswa', 'Kursus', 'Metode', 'Total', 'Status'];

const Reports = {
  filters: {},

  /** Transaksi */
  filtered(db) {
    const f = this.filters;
    return db.payments.filter(
      p =>
        (!f.from || p.date >= f.from) &&
        (!f.to || p.date <= f.to) &&
        (!f.name || Store.name(db, p.studentId).toLowerCase().includes(f.name.toLowerCase())) &&
        (!f.course || p.courseId === f.course) &&
        (!f.method || p.method === f.method) &&
        (!f.status || p.status === f.status)
    );
  },

  summary(list) {
    const paid = list.filter(p => p.status === 'Berhasil');
    return {
      total: list.length,
      paid: paid.length,
      pending: list.filter(p => p.status === 'Menunggu Konfirmasi').length,
      cancelled: list.filter(p => p.status === 'Dibatalkan').length,
      revenue: paid.reduce((sum, p) => sum + p.amount, 0)
    };
  },

  /** Nama file otomatis */
  fileName() {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `Laporan-Unpam-Smart-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  },

  /** Ringkasan filter */
  filterText(db) {
    const f = this.filters;
    const parts = [
      f.from && 'Dari ' + f.from,
      f.to && 'Sampai ' + f.to,
      f.name && 'Siswa: ' + f.name,
      f.course && 'Kursus: ' + nameOf(db.courses, f.course),
      f.method && 'Metode: ' + f.method,
      f.status && 'Status: ' + f.status
    ].filter(Boolean);
    return parts.join(' | ') || 'Semua data';
  },

  /** Isi halaman laporan */
  renderTable() {
    const db = Store.load();
    const list = this.filtered(db);
    const m = this.summary(list);
    const rows = list.map(p => [
      p.id,
      p.date,
      esc(Store.name(db, p.studentId)),
      esc(nameOf(db.courses, p.courseId)),
      p.method || '-',
      Store.rp(p.amount),
      UI.badge(p.status)
    ]);

    $('#rep').innerHTML =
      `<div class="print-h">${brand()}<h2>Laporan Transaksi & Pendapatan</h2><p>Dicetak: ${new Date().toLocaleString('id-ID')}</p></div>
       <div class="noprint">${UI.stats([
         { icon: 'receipt', label: 'Jumlah Transaksi', value: m.total },
         { icon: 'checkcircle', label: 'Transaksi Berhasil', value: m.paid },
         { icon: 'hourglass', label: 'Pending', value: m.pending },
         { icon: 'ban', label: 'Dibatalkan', value: m.cancelled },
         { icon: 'wallet', label: 'Total Pendapatan', value: Store.rp(m.revenue) }
       ])}</div>` + UI.table(REPORT_HEAD, rows);
  },

  /** Cetak lewat dialog browser */
  print() {
    const title = document.title;
    document.title = this.fileName();
    window.print();
    document.title = title;
  },

  /** Simpan PDF */
  pdf() {
    const db = Store.load();
    const statusColor = { Berhasil: [0.09, 0.5, 0.2], Dibatalkan: [0.85, 0.18, 0.13], 'Menunggu Konfirmasi': [0.7, 0.45, 0] };
    const blob = PDFLite.build({
      title: 'Laporan Transaksi & Pendapatan',
      subtitle: 'Unpam Smart - Platform Les Privat & Kursus Online',
      footer: 'Unpam Smart - Laporan Transaksi & Pendapatan',
      lines: ['Dicetak: ' + new Date().toLocaleString('id-ID'), 'Filter: ' + this.filterText(db)],
      head: REPORT_HEAD,
      widths: [118, 66, 112, 160, 112, 86, 116],
      rows: this.filtered(db).map(p => [
        p.id,
        p.date,
        Store.name(db, p.studentId),
        nameOf(db.courses, p.courseId),
        p.method || '-',
        { t: Store.rp(p.amount), align: 'right' },
        { t: p.status, bold: true, color: statusColor[p.status] || [0.35, 0.4, 0.55] }
      ])
    });
    XLSXLite.download(blob, this.fileName() + '.pdf');
    UI.toast('File PDF berhasil dibuat');
  },

  /** Simpan Excel (.xlsx) */
  excel() {
    const db = Store.load();
    const list = this.filtered(db);
    const head = t => ({ v: t, s: 'head' });
    const cell = t => ({ v: t, s: 'cell' });
    const money = n => ({ v: n, s: 'money' });

    const rows = [
      [{ v: 'Unpam Smart - Laporan Transaksi & Pendapatan', s: 'title' }],
      ['Platform Les Privat & Kursus Online'],
      ['Dicetak: ' + new Date().toLocaleString('id-ID')],
      ['Filter: ' + this.filterText(db)],
      [],
      REPORT_HEAD.map(head)
    ];
    const headerRow = rows.length;
    list.forEach(p =>
      rows.push([
        cell(p.id),
        cell(p.date),
        cell(Store.name(db, p.studentId)),
        cell(nameOf(db.courses, p.courseId)),
        cell(p.method || '-'),
        money(p.amount),
        cell(p.status)
      ])
    );
    if (!list.length) rows.push([{ v: 'Tidak ada data transaksi untuk filter ini.', s: 'cell' }]);

    const blob = XLSXLite.build('Laporan', rows, { widths: [22, 13, 24, 30, 24, 16, 22], freezeRow: headerRow });
    XLSXLite.download(blob, this.fileName() + '.xlsx');
    UI.toast('File Excel berhasil dibuat');
  },

  /** Halaman Laporan: filter + tombol cetak/PDF/Excel. */
  render(view) {
    const db = Store.load();
    this.filters = {};
    const courseOptions = db.courses.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
    const methodOptions = METHODS.map(m => `<option>${m}</option>`).join('');
    const statusOptions = ['Berhasil', 'Menunggu Konfirmasi', 'Belum Dibayar', 'Dibatalkan'].map(s => `<option>${s}</option>`).join('');

    view.innerHTML = `
      <div class="card noprint">
        <div class="ph">
          <h3>Laporan Transaksi &amp; Pendapatan</h3>
          <div class="row" style="margin:0">
            <button class="btn" onclick="Reports.print()">${Icon('printer', 17)} Cetak Laporan</button>
            <button class="btn acc" onclick="Reports.pdf()">${Icon('file', 17)} Simpan PDF</button>
            <button class="btn ok" onclick="Reports.excel()">${Icon('sheet', 17)} Simpan Excel (.xlsx)</button>
          </div>
        </div>
        <div class="filters">
          <label>Dari Tanggal<input type="date" name="from"></label>
          <label>Sampai<input type="date" name="to"></label>
          <label>Nama Siswa<input name="name" placeholder="Cari nama"></label>
          <label>Kursus<select name="course"><option value="">Semua</option>${courseOptions}</select></label>
          <label>Metode<select name="method"><option value="">Semua</option>${methodOptions}</select></label>
          <label>Status<select name="status"><option value="">Semua</option>${statusOptions}</select></label>
        </div>
      </div>
      <div id="rep"></div>`;

    view.querySelectorAll('.filters [name]').forEach(input => {
      input.oninput = input.onchange = () => {
        this.filters[input.name] = input.value;
        this.renderTable();
      };
    });
    this.renderTable();
  }
};

/* ==========================================================================
   4. PENGATURAN (penyimpanan data & data default seed-data.js)
   ========================================================================== */

const Settings = {
  render(view) {
    view.innerHTML = `
      <div class="card">
        <h3>Penyimpanan Data</h3>
        <p class="alert info" style="margin-top:10px">
          Perubahan data disimpan di <b>LocalStorage</b> browser perangkat ini dan tidak tersinkronisasi antar perangkat.
          Perangkat/browser baru memulai dari <b>Data Default</b>.
        </p>
        <button class="btn red" onclick="UI.confirm('Kembalikan semua data ke data demo awal?',()=>{Store.reset();location.href='../login.html'})">
          ${Icon('refresh', 17)} Reset Data Demo
        </button>
      </div>
      <div class="card" style="margin-top:16px">
        <h3>Data Default (untuk perangkat lain)</h3>
        <p class="alert info" style="margin:10px 0">
          Isi awal aplikasi disimpan di <b>assets/js/seed-data.js</b>. Perangkat/browser baru otomatis memakai data ini
          (termasuk gambar katalog). Perbarui file ini setelah Anda mengubah data, lalu salin seluruh folder proyek ke perangkat lain.
        </p>
        <div class="fst" id="seedst"></div>
        <label style="display:flex;gap:8px;align-items:center;margin:12px 0;font-size:.9rem">
          <input type="checkbox" id="autosync"> Perbarui seed-data.js otomatis setiap ada perubahan data (Chrome/Edge, folder terhubung)
        </label>
        <div class="row" style="margin:0">
          <button class="btn" id="seednow">${Icon('file', 17)} Simpan ke seed-data.js</button>
          <button class="btn out" id="seeddl">${Icon('upload', 17)} Unduh seed-data.js</button>
        </div>
      </div>`;
    this.bindSeed();
  },

  /** Status folder + tombol pada kartu "Data Default". */
  bindSeed() {
    const box = $('#seedst');
    const messages = {
      ok: 'Folder proyek terhubung. Klik <b>Simpan ke seed-data.js</b> untuk memperbarui data default sekarang.',
      ask: 'Folder pernah dihubungkan, tetapi izin perlu diberikan lagi. Klik <b>Simpan ke seed-data.js</b>.',
      none: 'Folder proyek belum dihubungkan. Klik <b>Simpan ke seed-data.js</b> lalu pilih folder <b>unpamsmart</b> (yang berisi index.html).',
      unsupported: 'Browser ini tidak bisa menulis ke folder. Klik <b>Unduh seed-data.js</b> lalu ganti file <b>assets/js/seed-data.js</b> secara manual.'
    };
    Catalog.status().then(status => {
      const ok = status === 'ok';
      box.className = 'fst ' + (ok ? 'ok' : '');
      box.innerHTML = `<span>${Icon(ok ? 'checkcircle' : 'info', 16)}</span><span>${messages[status]}</span>`;
    });

    const auto = $('#autosync');
    auto.checked = Catalog.autoOn();
    auto.onchange = () => Catalog.setAuto(auto.checked);

    $('#seeddl').onclick = () => {
      Catalog.downloadSeed();
      UI.toast('seed-data.js diunduh. Ganti file di assets/js/');
    };
    $('#seednow').onclick = async () => {
      try {
        await Catalog.syncNow();
        UI.toast('seed-data.js berhasil diperbarui');
      } catch (e) {
        if (e.name !== 'AbortError') UI.toast(e.message, 'bad');
      }
      this.bindSeed();
    };
  }
};

/* ==========================================================================
   5. ADMIN: halaman dashboard, pendaftaran, transaksi, dan menu
   ========================================================================== */

const Admin = {
  /* Filter status pada halaman Transaksi */
  tf: '',

  delEnroll(id) {
    UI.confirm('Hapus pendaftaran beserta transaksinya?', () => {
      const db = Store.load();
      db.enrollments = db.enrollments.filter(e => e.id !== id);
      db.payments = db.payments.filter(p => p.enrollmentId !== id);
      Store.save(db);
      UI.toast('Pendaftaran dihapus');
      Dash.refresh();
    });
  }
};

const AdminViews = {
  home(view) {
    const db = Store.load();
    const paid = db.payments.filter(p => p.status === 'Berhasil');
    const pendingCount = db.payments.filter(p => p.status === 'Menunggu Konfirmasi').length;
    const revenue = paid.reduce((sum, p) => sum + p.amount, 0);

    /* Grafik batang */
    const byCourse = db.courses.map(c => [c.name, paid.filter(p => p.courseId === c.id).reduce((sum, p) => sum + p.amount, 0)]);
    const max = Math.max(1, ...byCourse.map(b => b[1]));
    /* Label batang */
    const firstWord = name => name.split(' ')[0];
    const barLabel = name => {
      const twin = byCourse.filter(([n]) => firstWord(n) === firstWord(name)).length > 1;
      return twin ? name.split(' ').slice(0, 2).join(' ') : firstWord(name);
    };
    const bars = byCourse
      .map(
        ([name, amount]) => `
          <div class="bar">
            <b>${amount ? Math.round(amount / 1000) + 'k' : ''}</b>
            <span style="height:${(amount / max) * 80}%"></span>
            <small title="${esc(name)}">${esc(barLabel(name))}</small>
          </div>`
      )
      .join('');

    const recent = db.payments
      .slice(-5)
      .reverse()
      .map(p => [p.id, Store.name(db, p.studentId), nameOf(db.courses, p.courseId), Store.rp(p.amount), UI.badge(p.status)]);

    /* Tampilan di dashboard */
    view.innerHTML =
      UI.stats([
        { icon: 'student', label: 'Siswa Terdaftar', value: db.users.filter(u => u.role === 'siswa').length, href: '#akun', onclick: "Accounts.setFilter('siswa')" },
        { icon: 'teacher', label: 'Guru', value: db.teachers.length, href: '#akun', onclick: "Accounts.setFilter('guru')" },
        { icon: 'library', label: 'Kursus', value: db.courses.length, href: '#kursus' },
        { icon: 'receipt', label: 'Total Transaksi', value: db.payments.length, href: '#transaksi', onclick: "Admin.tf=''" },
        { icon: 'hourglass', label: 'Pending', value: pendingCount, href: '#transaksi', onclick: "Admin.tf='Menunggu Konfirmasi'" },
        { icon: 'wallet', label: 'Total Pendapatan', value: Store.rp(revenue), href: '#laporan' }
      ]) +
      `<div class="card">
         <h3>Pendapatan per Kursus</h3>
         <p class="chart-hint">Geser ke samping untuk melihat semua kursus</p>
         <div class="chart-wrap"><div class="chart" style="--n:${byCourse.length}">${bars}</div></div>
       </div>` +
      UI.head('Transaksi Terbaru') +
      UI.table(['No. Transaksi', 'Siswa', 'Kursus', 'Total', 'Status'], recent);
  },

  akun(view) {
    Accounts.render(view);
  },

  kursus(view) {
    const db = Store.load();
    const rows = db.courses.map(c => {
      const thumb = Site.src(c) ? `<img src="${Site.src(c)}" alt="">` : Icon(c.icon, 20);
      return [
        `<span class="ct"><span class="mini">${thumb}</span>${esc(c.name)}</span>`,
        c.type,
        nameOf(db.teachers, c.teacherId),
        c.duration,
        Store.rp(c.price),
        actionBtn(`Courses.edit('${c.id}')`, 'Edit') + actionBtn(`Courses.remove('${c.id}')`, 'Hapus', 'red')
      ];
    });
    view.innerHTML =
      UI.head('Kelola Kursus & Harga', '<button class="btn sm" onclick="Courses.edit()">+ Tambah Kursus</button>') +
      UI.table(['Kursus', 'Program', 'Guru', 'Durasi', 'Harga', 'Aksi'], rows);
  },

  daftar(view) {
    const db = Store.load();
    const rows = db.enrollments.map(e => [
      e.date,
      Store.name(db, e.studentId),
      nameOf(db.courses, e.courseId),
      e.schedule,
      UI.badge(e.status),
      actionBtn(`Admin.delEnroll('${e.id}')`, 'Hapus', 'red')
    ]);
    view.innerHTML = UI.head('Pendaftaran Siswa') + UI.table(['Tanggal', 'Siswa', 'Kursus', 'Jadwal', 'Status', 'Aksi'], rows);
  },

  transaksi(view) {
    const db = Store.load();
    const filters = [
      ['', 'Semua'],
      ['Menunggu Konfirmasi', 'Pending'],
      ['Berhasil', 'Berhasil'],
      ['Belum Dibayar', 'Belum Dibayar'],
      ['Dibatalkan', 'Dibatalkan']
    ];
    const chips = filters
      .map(([status, label]) => {
        const count = status ? db.payments.filter(p => p.status === status).length : db.payments.length;
        return `<button class="fchip ${Admin.tf === status ? 'on' : ''}" onclick="Admin.tf='${status}';Dash.refresh()">${label} <b>${count}</b></button>`;
      })
      .join('');

    const rows = db.payments
      .slice()
      .reverse()
      .filter(p => !Admin.tf || p.status === Admin.tf)
      .map(p => {
        const approve = p.status === 'Menunggu Konfirmasi' ? actionBtn(`Pay.approve('${p.id}')`, Icon('check', 14) + ' Konfirmasi', 'ok') : '';
        const cancel = p.status !== 'Dibatalkan' ? actionBtn(`Pay.cancel('${p.id}')`, Icon('x', 14) + ' Batalkan', 'red') : '';
        return [
          p.id,
          p.date,
          Store.name(db, p.studentId),
          nameOf(db.courses, p.courseId),
          p.method || '-',
          Store.rp(p.amount),
          UI.badge(p.status),
          approve + cancel + actionBtn(`Pay.inv('${p.id}')`, 'Invoice')
        ];
      });

    view.innerHTML =
      UI.head('Transaksi Pembayaran') +
      `<div class="fchips noprint">${chips}</div>` +
      UI.table(['No. Transaksi', 'Tanggal', 'Siswa', 'Kursus', 'Metode', 'Total', 'Status', 'Aksi'], rows);
  },

  laporan(view) {
    Reports.render(view);
  },

  pengaturan(view) {
    Settings.render(view);
  }
};

Admin.menu = [
  { id: 'home', label: 'Dashboard', icon: 'dashboard', render: AdminViews.home },
  { id: 'akun', label: 'Akun', icon: 'users', render: AdminViews.akun, alias: ['siswa', 'guru'], reset: () => Accounts.resetFilter() },
  { id: 'kursus', label: 'Kursus', icon: 'library', render: AdminViews.kursus },
  { id: 'daftar', label: 'Pendaftaran', icon: 'clipboard', render: AdminViews.daftar },
  { id: 'transaksi', label: 'Transaksi', icon: 'card', render: AdminViews.transaksi, reset: () => (Admin.tf = '') },
  { id: 'laporan', label: 'Laporan', icon: 'chart', render: AdminViews.laporan },
  { id: 'set', label: 'Pengaturan', icon: 'sliders', render: AdminViews.pengaturan }
];
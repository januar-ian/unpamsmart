/* app.js - Komponen UI bersama, kerangka dashboard (Dash), dan katalog beranda (Site) */

/* ---------- 1. General Helper ---------- */

const $ = (selector, root = document) => root.querySelector(selector);

/** Cari & penamaan item */
const byId = (list, id) => list.find(item => item.id === id);
const nameOf = (list, id) => (byId(list, id) || {}).name || '-';

/** Escape teks */
const esc = text =>
  String(text ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/** Logo + nama "Unpam Smart". */
const brand = (cls = '') => `
  <span class="brand ${cls}">
    <img class="logo-img" src="${Auth.root}img/logo-unpam.png" alt="Logo Unpam">
    <span>Unpam <b>Smart</b></span>
  </span>`;

/** Ubah elemen jadi ikon */
const hydrateIcons = (root = document) =>
  root.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = Icon(el.dataset.icon, +el.dataset.size || 20);
  });

/* ---------- 2. UI ---------- */

const UI = {
  toast(message, type = 'ok') {
    const el = document.createElement('div');
    el.className = 'toast ' + type;
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  },

  /* Jendela modal. */
  modal(title, body, foot = '') {
    UI.close();
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'modal';
    modal.innerHTML = `
      <div class="mbox">
        <div class="mh"><h3>${title}</h3><button class="x" onclick="UI.close()">×</button></div>
        <div class="mb">${body}</div>
        <div class="mf">${foot}</div>
      </div>`;
    modal.onclick = e => {
      if (e.target === modal) UI.close();
    };
    document.body.appendChild(modal);
  },

  close() {
    const modal = $('#modal');
    if (modal) modal.remove();
  },

  confirm(message, onYes) {
    UI.modal(
      'Konfirmasi',
      `<p>${message}</p>`,
      `<button class="btn out" onclick="UI.close()">Batal</button>
       <button class="btn red" id="cy">Ya, Lanjutkan</button>`
    );
    $('#cy').onclick = () => {
      UI.close();
      onYes();
    };
  },

  /* Modal berisi form */
  form(title, fields, values, onSave) {
    const inputFor = f => {
      const value = values[f.k] ?? '';
      if (f.t === 'select') {
        const options = f.o
          .map(opt => {
            const [val, text] = Array.isArray(opt) ? opt : [opt, opt];
            return `<option value="${val}" ${val == value ? 'selected' : ''}>${text}</option>`;
          })
          .join('');
        return `<select name="${f.k}">${options}</select>`;
      }
      if (f.t === 'textarea') return `<textarea name="${f.k}" rows="4">${value}</textarea>`;
      return `<input name="${f.k}" type="${f.t || 'text'}" value="${String(value).replace(/"/g, '&quot;')}" required>`;
    };

    const body = fields.map(f => `<label class="fl">${f.l}${inputFor(f)}</label>`).join('');
    UI.modal(
      title,
      `<form id="mf" onsubmit="return false">${body}</form>`,
      `<button class="btn out" onclick="UI.close()">Batal</button>
       <button class="btn" id="sv">Simpan</button>`
    );

    $('#sv').onclick = () => {
      const form = $('#mf');
      if (!form.reportValidity()) return;
      const data = {};
      new FormData(form).forEach((val, key) => (data[key] = val));
      if (onSave(data) !== false) UI.close();
    };
  },

  /* Tabel sederhana */
  table(headers, rows) {
    if (!rows.length) return '<div class="tw"><p class="empty">Belum ada data.</p></div>';
    const head = headers.map(h => `<th>${h}</th>`).join('');
    /* Tabel pakai CSS */
    const body = rows
      .map(r => `<tr>${r.map((cell, i) => `<td data-label="${esc(headers[i] ?? '')}"><span class="cv">${cell}</span></td>`).join('')}</tr>`)
      .join('');
    return `<div class="tw"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  },

  badge(text, cls) {
    const map = {
      Berhasil: 'ok',
      Aktif: 'ok',
      Selesai: 'ok',
      'Menunggu Konfirmasi': 'warn',
      'Menunggu Pembayaran': 'warn',
      'Sedang Berjalan': 'warn',
      Dibatalkan: 'bad'
    };
    return `<span class="badge ${cls ?? map[text] ?? ''}">${text}</span>`;
  },

  /* Judul halaman + tombol opsional di kanan. */
  head(title, button = '') {
    return `<div class="ph"><h3>${title}</h3>${button}</div>`;
  },

  /* Kartu statistik */
  stats(items) {
    const card = ({ icon, label, value, href, onclick }) => {
      const inner = `
        <span class="si">${Icon(icon, 22)}</span>
        <b class="${String(value).length > 9 ? 'long' : ''}">${value}</b>
        <small>${label}</small>`;
      if (!href) return `<div class="st">${inner}</div>`;
      const click = onclick ? `onclick="${onclick}"` : '';
      return `<a class="st link" href="${href}" ${click} title="Buka ${label}">${inner}<span class="go">${Icon('arrowright', 16)}</span></a>`;
    };
    return `<div class="stats">${items.map(card).join('')}</div>`;
  }
};

/* ---------- 3. Dash: kerangka dashboard  ---------- */

const Dash = {
  /* role: 'admin' | 'guru' | 'siswa' */
  init(role, menu) {
    this.role = role;
    this.menu = menu;
    Auth.guard(role);
    this.side();

    $('#side').onclick = e => {
      const link = e.target.closest('a[data-id]');
      if (!link) return;
      const item = byId(this.menu, link.dataset.id);
      if (item && item.reset) item.reset();
      location.hash = link.dataset.id;
      this.go();
    };

    /* Klik di luar sidebar */
    document.addEventListener('click', e => {
      const side = $('#side');
      if (side.classList.contains('open') && !side.contains(e.target) && !e.target.closest('.burger')) {
        side.classList.remove('open');
      }
    });

    window.onhashchange = () => this.go();
    this.go();
  },

  /* Gambar sidebar */
  side() {
    const user = Auth.user();
    const links = this.menu
      .map(m => `<a data-id="${m.id}">${Icon(m.icon, 20)}<span>${m.label}</span></a>`)
      .join('');
    $('#side').innerHTML = `
      <a href="${Auth.root}index.html" class="logo w">${brand()}</a>
      <div class="who">${esc(user.name)}<small>${this.role.toUpperCase()}</small></div>
      ${links}
      <a onclick="Auth.logout()">${Icon('logout', 20)}<span>Logout</span></a>`;
    hydrateIcons();
    this.markActive();
  },

  markActive() {
    const current = this.cur && this.cur.id;
    document.querySelectorAll('#side a[data-id]').forEach(a => a.classList.toggle('on', a.dataset.id === current));
  },

  /* Tampilkan halaman */
  go() {
    const id = location.hash.slice(1);
    this.cur = this.menu.find(m => m.id === id || (m.alias || []).includes(id)) || this.menu[0];
    this.markActive();
    $('#title').textContent = this.cur.label;
    $('#side').classList.remove('open');
    this.refresh();
  },

  refresh() {
    this.cur.render($('#view'), Auth.user());
  }
};

/* ---------- 4. Site: katalog & kartu kursus ---------- */

const Site = {
  /* Nama fungsi */
  enrollFn: 'Site.daftar',

  /* URL gambar kursus */
  src(course) {
    return course.imgFile ? Auth.root + 'img/katalog/' + encodeURI(course.imgFile) : course.img || '';
  },

  /* Gambar kursus */
  thumb(course, cls = '') {
    const src = Site.src(course);
    if (!src) return `<div class="thumb ${cls}">${Icon(course.icon, 46)}</div>`;
    return `
      <div class="thumb has-img ${cls}">
        <span class="fb">${Icon(course.icon, 46)}</span>
        <img src="${src}" alt="${esc(course.name)}" loading="lazy" onerror="this.remove()">
      </div>`;
  },

  card(course, db) {
    const teacher = byId(db.teachers, course.teacherId);
    return `
      <div class="card">
        ${Site.thumb(course)}
        <span class="tag">${course.type}</span>
        <h3>${esc(course.name)}</h3>
        <p class="mut">${esc(course.desc)}</p>
        <ul class="meta">
          <li>${Icon('teacher', 16)}${teacher ? esc(teacher.name) : '-'}</li>
          <li>${Icon('clock', 16)}${esc(course.duration)}</li>
          <li>${Icon('calendar', 16)}${esc(course.schedule.split(',')[0])}</li>
        </ul>
        <div class="price">${Store.rp(course.price)}</div>
        <div class="row">
          <button class="btn out sm" onclick="Site.detail('${course.id}')">Detail</button>
          <button class="btn sm" onclick="${Site.enrollFn}('${course.id}')">Daftar Sekarang</button>
        </div>
      </div>`;
  },

  teacherCard(teacher) {
    return `
      <div class="card tc">
        <div class="av">${esc(teacher.name[0])}</div>
        <h3>${esc(teacher.name)}</h3>
        <p class="mut">${esc(teacher.subject)}</p>
      </div>`;
  },

  detail(id) {
    const db = Store.load();
    const course = byId(db.courses, id);
    const teacher = byId(db.teachers, course.teacherId) || {};
    UI.modal(
      esc(course.name),
      `${Site.src(course) ? Site.thumb(course, 'big') : ''}
       <p>${esc(course.desc)}</p>
       <div class="bill">
         <div><span>Program</span><b>${course.type}</b></div>
         <div><span>Durasi</span><b>${course.duration}</b></div>
         <div><span>Jadwal</span><b>${course.schedule}</b></div>
         <div class="tot"><span>Harga</span><span>${Store.rp(course.price)}</span></div>
       </div>
       <h4>Pengajar</h4>
       <p><b>${teacher.name || '-'}</b><br>
          <span class="mut">${teacher.subject || ''} · ${teacher.email || ''}<br>${teacher.bio || ''}</span></p>`,
      `<button class="btn out" onclick="UI.close()">Tutup</button>
       <button class="btn" onclick="${Site.enrollFn}('${course.id}')">Daftar Sekarang</button>`
    );
  },

  /* Tombol daftar di beranda */
  daftar(id) {
    sessionStorage.setItem('pe', id);
    const user = Auth.user();
    location.href = user && user.role === 'siswa' ? 'siswa/dashboard.html#kursus' : 'login.html';
  },

  /* Isi halaman beranda */
  init() {
    const db = Store.load();
    const courseCards = type => db.courses.filter(c => c.type === type).map(c => Site.card(c, db));

    /* Katalog geser */
    Carousel.mount($('#c-online'), courseCards('Kursus Online'), { interval: 8000, manual: true });
    Carousel.mount($('#c-privat'), courseCards('Les Privat'), { interval: 8000, manual: true, delay: 3000 });
    Carousel.mount($('#teachers'), db.teachers.map(Site.teacherCard), { interval: 5000, manual: false });

    const stats = [
      [db.users.filter(u => u.role === 'siswa').length + 1200, 'Siswa Terdaftar'],
      [db.courses.length, 'Program Kursus'],
      [db.teachers.length + 36, 'Guru Profesional'],
      ['4.9/5', 'Rating Siswa']
    ];
    $('#stats').innerHTML = stats.map(([n, label]) => `<div><b>${n}</b>${label}</div>`).join('');

    /* Tombol login jadi "Dashboard" jika sudah login */
    const user = Auth.user();
    const authBtn = $('#authbtn');
    if (user && authBtn) {
      authBtn.textContent = 'Dashboard';
      authBtn.href = user.role + '/dashboard.html';
    }

    hydrateIcons();
    const burger = $('#burger');
    if (burger) burger.onclick = () => $('#links').classList.toggle('open');
    document
      .querySelectorAll('#links a')
      .forEach(a => a.addEventListener('click', () => $('#links').classList.remove('open')));
  }
};
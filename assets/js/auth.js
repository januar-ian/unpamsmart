/* auth.js - Sesi login, pengecekan peran (role), dan registrasi siswa */

const SESSION_KEY = 'unpamsmart_session';

const Auth = {
  /* Awalan path ke folder utama */
  root: /\/(admin|guru|siswa)\//.test(location.pathname) ? '../' : '',

  /** Data sesi aktif */
  session() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch (e) {
      return null;
    }
  },

  /** Akun yang sedang login */
  user() {
    const session = this.session();
    if (!session) return null;
    return Store.load().users.find(u => u.id === session.id) || null;
  },

  /** Login */
  login(username, password, role) {
    if (!username || !password) return 'Username dan password wajib diisi.';

    const account = Store.load().users.find(u => u.username === username && u.password === password);
    if (!account) return 'Username atau password salah.';
    if (account.role !== role) return 'Role tidak sesuai dengan akun ini.';

    localStorage.setItem(SESSION_KEY, JSON.stringify({ id: account.id, role: account.role }));
    return null;
  },

  /** Arahkan ke login jika role tidak sesuai. */
  guard(role) {
    const user = this.user();
    if (!user || user.role !== role) {
      location.replace(this.root + 'login.html?denied=1');
      throw new Error('Akses ditolak');
    }
    return user;
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
    location.href = this.root + 'login.html';
  },

  /** Registrasi siswa baru */
  register(data) {
    const db = Store.load();
    if (db.users.some(u => u.username === data.username)) return 'Username sudah digunakan.';
    if (data.password.length < 6) return 'Password minimal 6 karakter.';

    db.users.push({ id: Store.uid('u'), role: 'siswa', ...data });
    Store.save(db);
    return null;
  }
};
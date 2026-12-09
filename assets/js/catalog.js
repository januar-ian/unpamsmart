/* Catalog - Buat simpan Gambar Katalog via Folder */
const Catalog = (() => {
  const DB = 'unpamsmart_fs', ST = 'h', MAXPX = 1600, BIG = 1.5 * 1024 * 1024;
  const supported = () => typeof window.showDirectoryPicker === 'function';
  const idb = () => new Promise((ok, no) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const kv = async (mode, fn) => { const db = await idb(); return new Promise((ok, no) => { const tx = db.transaction(ST, mode), q = fn(tx.objectStore(ST)); tx.oncomplete = () => ok(q && q.result); tx.onerror = () => no(tx.error); }); };
  let cache = null; /* handle disimpan di memori selama halaman terbuka */
  const getH = async () => cache || (cache = await kv('readonly', s => s.get('root')).catch(() => null));
  const setH = async h => { cache = h; try { await kv('readwrite', s => s.put(h, 'root')); } catch (e) { } };
  const perm = async (h, ask) => {
    if (!h) return false;
    try { let p = await h.queryPermission({ mode: 'readwrite' }); if (p === 'granted') return true; if (ask) { p = await h.requestPermission({ mode: 'readwrite' }); return p === 'granted'; } } catch (e) { }
    return false;
  };

  /* Validasi file pilihan admin */
  const check = f => {
    if (!['image/jpeg', 'image/png'].includes(f.type)) throw new Error('Format harus JPG atau PNG.');
    if (f.size > 10 * 1024 * 1024) throw new Error('Ukuran gambar maksimal 10 MB.');
  };

  /* Gambar besar (> 1,5 MB) dikecilkan */
  const prepare = f => new Promise((ok, no) => {
    const ext = f.type === 'image/png' ? 'png' : 'jpg';
    if (f.size <= BIG) return ok({ blob: f, ext });
    const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => {
      const k = Math.min(1, MAXPX / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u); c.toBlob(b => b ? ok({ blob: b, ext: 'jpg' }) : no(new Error('Gagal memproses gambar.')), 'image/jpeg', 0.85);
    };
    im.onerror = () => no(new Error('File gambar tidak dapat dibaca.')); im.src = u;
  });

  /* Hubungkan folder proyek */
  const connect = async () => {
    const h = await window.showDirectoryPicker({ mode: 'readwrite' });
    try { await h.getFileHandle('index.html'); }
    catch (e) { throw new Error('Folder yang dipilih bukan folder proyek. Pilih folder "unpamsmart" yang berisi index.html.'); }
    await setH(h); return h;
  };
  const dir = async h => (await h.getDirectoryHandle('img', { create: true })).getDirectoryHandle('katalog', { create: true });

  const status = async () => {
    if (!supported()) return 'unsupported';
    const h = await getH(); if (!h) return 'none';
    return (await perm(h, false)) ? 'ok' : 'ask';
  };

  const store = async (file, cid) => {
    const { blob, ext } = await prepare(file), name = `kursus-${cid}-${Date.now()}.${ext}`;
    if (!supported()) {
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
      return { name, mode: 'download' };
    }
    let h = await getH(); if (!(await perm(h, true))) h = await connect();
    const w = await (await (await dir(h)).getFileHandle(name, { create: true })).createWritable();
    await w.write(blob); await w.close();
    return { name, mode: 'folder' };
  };

  const remove = async name => { try { const h = await getH(); if (await perm(h, false)) await (await dir(h)).removeEntry(name); } catch (e) { } };

  /* ---------- Data bawaan: assets/js/seed-data.js ---------- */
  const seedText = () => {
    const c = JSON.parse(JSON.stringify(Store.load()));
    (c.courses || []).forEach(x => { delete x.img; }); 
    return '/* DATA BAWAAN UNPAM SMART\n   Isi awal setiap perangkat/browser baru (dan saat "Reset Data Demo").\n   Diperbarui oleh Admin pada ' + new Date().toLocaleString('id-ID') + '.\n   Gambar katalog: lihat kolom imgFile (folder img/katalog). */\nconst SEED_DATA = ' + JSON.stringify(c, null, 1) + ';\n';
  };
  const writeSeed = async h => {
    const js = await (await h.getDirectoryHandle('assets')).getDirectoryHandle('js');
    const w = await (await js.getFileHandle('seed-data.js', { create: true })).createWritable();
    await w.write(seedText()); await w.close();
  };
  const autoOn = () => localStorage.getItem('unpamsmart_autosync') !== '0';
  const setAuto = on => localStorage.setItem('unpamsmart_autosync', on ? '1' : '0');
  /* Simpan sekarang (admin): minta izin / pilih folder bila perlu */
  const syncNow = async () => {
    if (!supported()) throw new Error('Browser ini tidak bisa menulis ke folder. Gunakan tombol Unduh seed-data.js.');
    let h = await getH(); if (!(await perm(h, true))) h = await connect();
    await writeSeed(h);
  };
  /* Otomatis: tiap data berubah, seed-data.js diperbarui jika folder sudah terhubung & izin masih aktif */
  let timer = null;
  const schedule = () => {
    if (!supported() || !autoOn()) return;
    clearTimeout(timer);
    timer = setTimeout(async () => { try { const h = await getH(); if (await perm(h, false)) await writeSeed(h); } catch (e) { } }, 700);
  };
  if (typeof Store !== 'undefined') Store.onSave = schedule;
  const downloadSeed = () => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([seedText()], { type: 'text/javascript' })); a.download = 'seed-data.js';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  };

  return { supported, check, connect, status, store, remove, syncNow, downloadSeed, autoOn, setAuto };
})();
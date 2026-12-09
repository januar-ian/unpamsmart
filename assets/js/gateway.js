/* Unpam Smart Pay - simulasi payment gateway (data dummy/buatan, Gak ada transaksi nyata). */
const Gateway = (() => {
  let S = {};
  const rp = n => Store.rp(n);
  const $g = () => document.getElementById('gwm');

  /* ---------- Badge merek (bank, dompet digital, kartu) ---------- */
  const BR = {
    VISA: { t: 'VISA', bg: '#fff', fg: '#1a1f71', it: 1, bd: '#cfd6ea' },
    JCB: { t: 'JCB', bg: '#fff', fg: '#0b4ea2', bd: '#cfd6ea' },
    BCA: { t: 'BCA', bg: '#0a5da8', fg: '#fff' },
    BRI: { t: 'BRI', bg: '#0b4ea2', fg: '#ffb400' },
    MANDIRI: { t: 'mandiri', bg: '#003d79', fg: '#fcb017' },
    BNI: { t: 'BNI', bg: '#f26b21', fg: '#fff' },
    PERMATA: { t: 'PermataBank', bg: '#00a859', fg: '#fff' },
    GOPAY: { t: 'gopay', bg: '#00aed6', fg: '#fff' },
    OVO: { t: 'OVO', bg: '#4c2a86', fg: '#fff' },
    DANA: { t: 'DANA', bg: '#118eea', fg: '#fff' },
    SHOPEEPAY: { t: 'ShopeePay', bg: '#ee4d2d', fg: '#fff' },
    DOKU: { t: 'DOKU', bg: '#e31837', fg: '#fff' },
    QRIS: { t: 'QRIS', bg: '#fff', fg: '#d32027', bd: '#d32027' },
    KASIR: { t: 'Kasir', bg: '#1e2340', fg: '#fff' },
    ALFAMART: { t: 'Alfamart', bg: '#e60012', fg: '#fff' },
    INDOMARET: { t: 'Indomaret', bg: '#0033a0', fg: '#fcd116' }
  };
  const bb = k => {
    if (k === 'MASTERCARD') return '<span class="bb mc" title="Mastercard"><i></i><i></i></span>';
    const b = BR[k] || BR.KASIR;
    return `<span class="bb" style="background:${b.bg};color:${b.fg};${b.bd ? 'border:1.5px solid ' + b.bd + ';' : ''}${b.it ? 'font-style:italic;' : ''}">${b.t}</span>`;
  };

  const GROUPS = [
    { id: 'card', t: 'Kartu Kredit / Debit', sub: 'Visa, Mastercard, JCB', icon: 'card', brands: ['VISA', 'MASTERCARD', 'JCB'] },
    { id: 'va', t: 'Virtual Account', sub: 'BCA, BRI, Mandiri, BNI, Permata', icon: 'bank', brands: ['BCA', 'BRI', 'MANDIRI'] },
    { id: 'ew', t: 'E-Wallet', sub: 'GoPay, OVO, DANA, ShopeePay, DOKU', icon: 'wallet', brands: ['GOPAY', 'OVO', 'DANA'] },
    { id: 'qris', t: 'QRIS', sub: 'Scan dari e-wallet / mobile banking apa pun', icon: 'qr', brands: ['QRIS'] },
    { id: 'cash', t: 'Tunai / Gerai', sub: 'Kasir kantor, Alfamart, Indomaret', icon: 'cash', brands: ['KASIR', 'ALFAMART', 'INDOMARET'] }
  ];
  const BANKS = {
    BCA: { n: 'BCA', pre: '39358', m: 'Virtual Account BCA' },
    BRI: { n: 'BRI', pre: '88810', m: 'Virtual Account BRI' },
    MANDIRI: { n: 'Mandiri', pre: '70012', m: 'Virtual Account Mandiri' },
    BNI: { n: 'BNI', pre: '8808', m: 'Virtual Account BNI' },
    PERMATA: { n: 'Permata', pre: '8625', m: 'Virtual Account Permata' }
  };
  const WALLETS = { GOPAY: 'GoPay', OVO: 'OVO', DANA: 'DANA', SHOPEEPAY: 'ShopeePay', DOKU: 'DOKU Wallet' };
  const CASH = { KASIR: { n: 'Kasir Kantor Unpam Smart', m: 'Tunai', pre: 'UPS' }, ALFAMART: { n: 'Alfamart', m: 'Alfamart', pre: 'ALFA' }, INDOMARET: { n: 'Indomaret', m: 'Indomaret', pre: 'INDO' } };

  /* ---------- Util ---------- */
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const rng = seed => { let a = seed; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const digits = (seed, n) => { const r = rng(hash(seed)); let s = ''; while (s.length < n) s += Math.floor(r() * 10); return s; };
  const group4 = s => s.replace(/(.{4})/g, '$1 ').trim();
  const luhn = n => { let s = 0, d = false; for (let i = n.length - 1; i >= 0; i--) { let x = +n[i]; if (d) { x *= 2; if (x > 9) x -= 9; } s += x; d = !d; } return n.length >= 13 && s % 10 === 0; };
  const brandOf = n => /^4/.test(n) ? 'VISA' : /^(5[1-5]|2[2-7])/.test(n) ? 'MASTERCARD' : /^35/.test(n) ? 'JCB' : '';
  const maskPhone = p => { p = String(p || '081200000000').replace(/\D/g, ''); return p.slice(0, 4) + '****' + p.slice(-3); };
  const fmtTime = s => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(x => String(x).padStart(2, '0')).join(':');
  const err = m => UI.toast(m, 'bad');
  const copy = t => {
    const ok = () => UI.toast('Disalin ke clipboard');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, ok);
    else { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (e) { } a.remove(); ok(); }
  };

  const main = html => { const e = $g(); if (e) { e.innerHTML = html; e.scrollTop = 0; hydrateIcons(e); } };
  const back = (to = 'home') => `<button class="gw-back" onclick="Gateway.${to}()">${Icon('arrowleft', 16)} ${to === 'home' ? 'Pilih metode lain' : 'Kembali'}</button>`;
  const payBtn = (id, label = '') => `<button class="btn acc full" id="${id}">${label || 'Bayar ' + rp(S.p.amount)}</button>`;
  const demo = t => `<div class="gw-demo">${Icon('info', 16)}<span>${t}</span></div>`;

  /* ---------- Langkah-langkah ---------- */
  const home = () => {
    S.step = 'home';
    main(`<h4 class="gw-h">Pilih Metode Pembayaran</h4>` + GROUPS.map(g => `<button class="pm-item" onclick="Gateway.pick('${g.id}')"><span class="pm-ic">${Icon(g.icon, 22)}</span><span class="pm-tx"><b>${g.t}</b><small>${g.sub}</small></span><span class="pm-br">${g.brands.map(bb).join('')}</span>${Icon('arrowright', 16, 'pm-go')}</button>`).join('') +
      `<p class="gw-note">${Icon('shield', 14)} Simulasi untuk tugas kuliah. Tidak ada transaksi nyata dan tidak ada data kartu yang dikirim ke mana pun.</p>`);
  };
  const pick = g => ({ card, va, ew, qris, cash }[g])();

  /* Kartu */
  const card = () => {
    S.step = 'card';
    main(`${back()}<h4 class="gw-h">Kartu Kredit / Debit</h4>
    <div class="cc"><div class="cc-top"><span class="cc-chip"></span><span id="ccb"></span></div><div class="cc-num" id="ccn">&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;</div>
    <div class="cc-bot"><div><small>Pemilik Kartu</small><b id="ccm">NAMA LENGKAP</b></div><div><small>Berlaku s.d.</small><b id="ccx">MM/YY</b></div></div></div>
    <label class="fl">Nomor Kartu<input id="cn" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" autocomplete="off"></label>
    <label class="fl">Nama pada Kartu<input id="cm" placeholder="Sesuai yang tertera pada kartu" autocomplete="off"></label>
    <div class="two"><label class="fl">Berlaku s.d.<input id="cx" inputmode="numeric" maxlength="5" placeholder="MM/YY" autocomplete="off"></label>
    <label class="fl">CVV<input id="cv" type="password" inputmode="numeric" maxlength="4" placeholder="&bull;&bull;&bull;" autocomplete="off"></label></div>
    ${demo('Kartu uji (dummy): <b>4811 1111 1111 1114</b> (Visa) atau <b>5211 1111 1111 1117</b> (Mastercard) &middot; exp <b>12/30</b> &middot; CVV <b>123</b>')}
    ${payBtn('cpay')}`);
    const cn = $('#cn'), cm = $('#cm'), cx = $('#cx');
    const upd = () => { const v = cn.value.replace(/\D/g, ''), b = brandOf(v); $('#ccn').textContent = v ? group4(v) : '•••• •••• •••• ••••'; $('#ccb').innerHTML = b ? bb(b) : ''; $('#ccm').textContent = (cm.value || 'NAMA LENGKAP').toUpperCase(); $('#ccx').textContent = cx.value || 'MM/YY'; };
    cn.oninput = () => { cn.value = group4(cn.value.replace(/\D/g, '').slice(0, 16)); upd(); };
    cx.oninput = () => { let v = cx.value.replace(/\D/g, '').slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2); cx.value = v; upd(); };
    cm.oninput = upd;
    $('#cpay').onclick = () => {
      const n = cn.value.replace(/\D/g, ''), [mm, yy] = cx.value.split('/'), now = new Date();
      if (!luhn(n)) return err('Nomor kartu tidak valid.');
      if (!cm.value.trim()) return err('Nama pada kartu wajib diisi.');
      if (!mm || !yy || +mm < 1 || +mm > 12 || yy.length < 2 || (2000 + +yy) * 12 + +mm < now.getFullYear() * 12 + now.getMonth() + 1) return err('Masa berlaku kartu tidak valid.');
      if (($('#cv').value || '').length < 3) return err('CVV tidak valid.');
      S.card = { last4: n.slice(-4), brand: brandOf(n) || 'VISA' };
      otp();
    };
  };
  const otp = () => {
    S.step = 'otp';
    const u = Auth.user() || {};
    main(`<div class="tds"><div class="tds-h">${bb(S.card.brand)}<span>Verifikasi 3-D Secure</span></div>
    <p>Kode OTP dikirim ke nomor HP terdaftar <b>${maskPhone(u.phone)}</b>. Masukkan 6 digit kode untuk membayar <b>${rp(S.p.amount)}</b> ke <b>Unpam Smart</b> dengan kartu <b>&bull;&bull;&bull;&bull; ${S.card.last4}</b>.</p>
    <input id="otp" class="otp" inputmode="numeric" maxlength="6" placeholder="&bull; &bull; &bull; &bull; &bull; &bull;" autocomplete="off">
    <div class="gw-resend" id="otpt">Kirim ulang kode dalam 00:30</div>
    ${demo('Kode OTP demo: <b>112233</b>')}
    ${payBtn('otpgo', 'Verifikasi &amp; Bayar')}<button class="btn out full" onclick="Gateway.card()">Batal</button></div>`);
    let t = 30; const iv = setInterval(() => { const e = $('#otpt'); if (!e) return clearInterval(iv); t--; e.textContent = t > 0 ? 'Kirim ulang kode dalam 00:' + String(t).padStart(2, '0') : 'Tidak menerima kode? Kirim ulang'; if (t <= 0) clearInterval(iv); }, 1000);
    $('#otpgo').onclick = () => { if ($('#otp').value !== '112233') return err('Kode OTP salah. Gunakan 112233.'); process('Kartu Kredit/Debit', `${S.card.brand} •••• ${S.card.last4}`); };
  };

  /* Virtual Account */
  const va = () => {
    S.step = 'va';
    main(`${back()}<h4 class="gw-h">Virtual Account</h4><p class="mut">Pilih bank untuk membuat nomor Virtual Account.</p><div class="bgrid">${Object.keys(BANKS).map(k => `<button class="bpick" onclick="Gateway.vaShow('${k}')">${bb(k)}<small>Transfer ${BANKS[k].n}</small></button>`).join('')}</div>`);
  };
  const vaShow = k => {
    const b = BANKS[k], num = b.pre + digits(S.p.id + k, 16 - b.pre.length), exp = new Date(Date.now() + 864e5).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    const steps = {
      ['ATM ' + b.n]: [`Masukkan kartu ATM dan PIN ${b.n}`, 'Pilih Transaksi Lainnya &gt; Transfer &gt; ke Rekening ' + b.n + ' Virtual Account', 'Masukkan nomor Virtual Account di atas', 'Periksa nama penerima (Unpam Smart) dan nominal, lalu konfirmasi'],
      ['Mobile Banking ' + b.n]: ['Buka aplikasi dan login', 'Pilih m-Transfer / Pembayaran &gt; Virtual Account', 'Masukkan nomor Virtual Account di atas', 'Masukkan PIN untuk menyelesaikan pembayaran'],
      ['Internet Banking ' + b.n]: ['Login ke Internet Banking', 'Pilih Pembayaran / Transfer &gt; Virtual Account', 'Masukkan nomor Virtual Account dan nominal', 'Konfirmasi dengan token / kode otorisasi']
    };
    S.step = 'vashow';
    main(`${back('va')}<div class="vahead">${bb(k)}<span>Virtual Account ${b.n}</span></div>
    <div class="vanum"><small>Nomor Virtual Account</small><b>${group4(num)}</b><button class="btn sm out" onclick="Gateway.copy('${num}')">${Icon('copy', 14)} Salin</button></div>
    <div class="bill"><div><span>Nama Penerima</span><b>Unpam Smart</b></div><div><span>Bayar sebelum</span><b>${exp}</b></div><div class="tot"><span>Total</span><span>${rp(S.p.amount)}</span></div></div>
    ${Object.entries(steps).map(([t, l], i) => `<details ${i ? '' : 'open'}><summary>${t}</summary><ol>${l.map(x => `<li>${x}</li>`).join('')}</ol></details>`).join('')}
    ${demo('Pembayaran ini simulasi. Tekan tombol di bawah untuk meniru transfer berhasil.')}
    ${payBtn('vasim', 'Simulasikan Pembayaran (Demo)')}`);
    $('#vasim').onclick = () => process(b.m, group4(num));
  };

  /* E-Wallet */
  const ew = () => {
    S.step = 'ew';
    main(`${back()}<h4 class="gw-h">E-Wallet</h4><p class="mut">Pilih dompet digital Anda.</p><div class="bgrid">${Object.keys(WALLETS).map(k => `<button class="bpick" onclick="Gateway.ewForm('${k}')">${bb(k)}<small>${WALLETS[k]}</small></button>`).join('')}</div>`);
  };
  const ewForm = k => {
    const u = Auth.user() || {};
    S.step = 'ewform';
    main(`${back('ew')}<div class="vahead">${bb(k)}<span>Bayar dengan ${WALLETS[k]}</span></div>
    <label class="fl">Nomor HP yang terdaftar di ${WALLETS[k]}<input id="ewp" inputmode="tel" value="${esc(u.phone || '')}" placeholder="08xxxxxxxxxx"></label>
    <div class="bill"><div><span>Merchant</span><b>Unpam Smart</b></div><div class="tot"><span>Total</span><span>${rp(S.p.amount)}</span></div></div>
    ${payBtn('ewgo', 'Kirim Permintaan Pembayaran')}`);
    $('#ewgo').onclick = () => { const p = $('#ewp').value.replace(/\D/g, ''); if (p.length < 9) return err('Nomor HP tidak valid.'); ewApp(k, p); };
  };
  const ewApp = (k, ph) => {
    const b = BR[k]; S.step = 'ewapp';
    main(`${back('ew')}<p class="mut ctr">Notifikasi pembayaran dikirim ke <b>${maskPhone(ph)}</b>. Buka aplikasi ${WALLETS[k]} dan konfirmasi.</p>
    <div class="phone"><div class="phone-h" style="background:${b.bg};color:${b.fg}">${b.t}</div>
    <div class="phone-b"><span class="phone-bell">${Icon('bell', 26)}</span><b>Konfirmasi Pembayaran</b><p>Unpam Smart meminta pembayaran</p><div class="phone-amt">${rp(S.p.amount)}</div><small>Order ${S.p.id}</small>
    <input id="pin" type="password" inputmode="numeric" maxlength="6" class="otp" placeholder="PIN 6 digit" autocomplete="off"></div></div>
    ${demo('PIN demo: <b>123456</b>')}${payBtn('pinok', 'Konfirmasi &amp; Bayar')}`);
    $('#pinok').onclick = () => { if ($('#pin').value !== '123456') return err('PIN salah. Gunakan 123456.'); process(WALLETS[k] === 'DOKU Wallet' ? 'DOKU' : WALLETS[k], maskPhone(ph)); };
  };

  /* QRIS */
  const qris = () => {
    S.step = 'qris';
    main(`${back()}<h4 class="gw-h">QRIS</h4><div class="qrbox"><div class="qr-h">${bb('QRIS')}<span>Unpam Smart</span></div><img class="qr" src="${Auth.root}img/qr-code.png" alt="Kode QRIS contoh"><b>${rp(S.p.amount)}</b><small>NMID: ID${digits(S.p.id + 'n', 12)} &middot; A01</small></div>
    <p class="mut ctr">Scan dengan GoPay, OVO, DANA, ShopeePay, atau mobile banking apa pun. (QR contoh, bukan kode asli)</p>${payBtn('qrsim', 'Simulasikan Scan &amp; Bayar (Demo)')}`);
    $('#qrsim').onclick = () => process('QRIS', 'QRIS-' + digits(S.p.id, 8));
  };

  /* Tunai / Gerai */
  const cash = () => {
    S.step = 'cash';
    main(`${back()}<h4 class="gw-h">Tunai / Gerai</h4><p class="mut">Pilih tempat pembayaran. Anda akan mendapat kode pembayaran.</p><div class="bgrid">${Object.keys(CASH).map(k => `<button class="bpick" onclick="Gateway.cashShow('${k}')">${bb(k)}<small>${CASH[k].n}</small></button>`).join('')}</div>`);
  };
  const cashShow = k => {
    const c = CASH[k], code = c.pre + '-' + digits(S.p.id + k, 8).replace(/(.{4})/, '$1-'), exp = new Date(Date.now() + 864e5).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    S.step = 'cashshow';
    main(`${back('cash')}<div class="vahead">${bb(k)}<span>${c.n}</span></div>
    <div class="vanum"><small>Kode Pembayaran</small><b>${code}</b><button class="btn sm out" onclick="Gateway.copy('${code}')">${Icon('copy', 14)} Salin</button></div>
    <div class="bill"><div><span>Bayar sebelum</span><b>${exp}</b></div><div class="tot"><span>Total</span><span>${rp(S.p.amount)}</span></div></div>
    <ol class="gw-ol"><li>${k === 'KASIR' ? 'Datang ke kantor Unpam Smart dan temui admin' : 'Datang ke gerai ' + c.n + ' terdekat dan sebutkan "pembayaran Unpam Smart"'}</li><li>Tunjukkan kode pembayaran di atas</li><li>Bayar sesuai nominal, simpan struk</li><li>Admin akan mengonfirmasi setelah pembayaran diterima</li></ol>
    ${payBtn('cashok', 'Selesai, Saya Akan Bayar')}`);
    $('#cashok').onclick = () => finish(c.m, code, true);
  };

  /* Proses & selesai */
  const process = (method, ref) => {
    S.step = 'proc';
    main(`<div class="proc"><div class="spin"></div><b>Memproses pembayaran...</b><small>Mohon tunggu, jangan tutup halaman ini</small></div>`);
    setTimeout(() => { if ($g()) finish(method, ref, false); }, 1600);
  };
  const finish = (method, ref, later) => {
    const d = Store.load(), q = d.payments.find(x => x.id === S.p.id);
    q.method = method; q.payRef = ref; q.status = 'Menunggu Konfirmasi'; q.date = Store.today();
    Store.save(d); S.done = 1; Dash.refresh();
    main(`<div class="done"><div class="done-ic">${Icon('check', 38)}</div><h3>${later ? 'Kode Pembayaran Dibuat' : 'Pembayaran Diterima'}</h3>
    <p class="mut">${later ? 'Selesaikan pembayaran sebelum batas waktu. Admin akan mengonfirmasi setelah uang diterima.' : 'Terima kasih! Pembayaran Anda sedang menunggu verifikasi admin.'}</p>
    <div class="bill"><div><span>No. Transaksi</span><b>${q.id}</b></div><div><span>Metode</span><b>${esc(method)}</b></div><div><span>Referensi</span><b>${esc(ref)}</b></div><div class="tot"><span>Total</span><span>${rp(q.amount)}</span></div></div>
    <button class="btn full" onclick="Pay.inv('${q.id}')">${Icon('receipt', 17)} Lihat Invoice</button><button class="btn out full" onclick="UI.close()">Tutup</button></div>`);
  };

  /* ---------- Buka gateway ---------- */
  const open = id => {
    const d = Store.load(), p = d.payments.find(x => x.id === id), c = d.courses.find(x => x.id === p.courseId);
    if (p.status !== 'Belum Dibayar') { UI.toast('Pembayaran ini sudah diproses.', 'bad'); return; }
    S = { id, p, step: 'home' };
    UI.modal('Pembayaran Aman', `<div class="gw">
      <aside class="gw-sum"><div class="gw-merch">${brand()}</div>
        <small>Total Pembayaran</small><div class="gw-amt">${rp(p.amount)}</div>
        <div class="gw-rows"><div><span>No. Transaksi</span><b>${p.id}</b></div><div><span>Kursus</span><b>${esc(c.name)}</b></div><div><span>Siswa</span><b>${esc(Store.name(d, p.studentId))}</b></div></div>
        <div class="gw-timer">${Icon('clock', 16)}<span>Selesaikan dalam <b id="gwt">24:00:00</b></span></div>
        <div class="gw-sec">${Icon('lock', 14)} Pembayaran terenkripsi (simulasi)</div></aside>
      <section class="gw-main" id="gwm"></section></div>`, '');
    $('.mbox').classList.add('wide');
    let left = 86400; const iv = setInterval(() => { const e = $('#gwt'); if (!e) return clearInterval(iv); left--; e.textContent = fmtTime(left); }, 1000);
    home();
  };

  return { open, home, pick, card, va, vaShow, ew, ewForm, qris, cash, cashShow, copy };
})();
Pay.open = Gateway.open;
/* PDFLite - pembuat PDF tabel. Buat "Simpan PDF" untuk Laporan Admin. */
const PDFLite = (() => {
  const LOGO_B64 = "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", LOGO_W = 96, LOGO_H = 96;
  /* Font, Karakter, dll untuk PDF */
  const W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const clean = s => String(s ?? '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[^\x20-\x7E]/g, '?');
  const tw = (s, size, bold) => { let w = 0; for (const c of s) w += W[c.charCodeAt(0) - 32] || 556; return w * size / 1000 * (bold ? 1.06 : 1); };
  const esc = s => s.replace(/[\\()]/g, '\\$&');
  const f = n => (Math.round(n * 100) / 100).toString();
  const wrap = (txt, maxW, size, bold) => {
    const words = clean(txt).split(/\s+/).filter(Boolean), lines = []; let cur = '';
    words.forEach(w => {
      const t = cur ? cur + ' ' + w : w;
      if (tw(t, size, bold) <= maxW || !cur) { cur = t; } else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
  };

  /* opt: {title, subtitle, lines:[...], head:[...], widths:[...], rows:[[{t,color,align,bold}|string,...]], footer} */
  const build = opt => {
    const PW = 842, PH = 595, M = 36, pages = [];
    let ops = [], y = 0;
    const newPage = () => { if (ops.length) pages.push(ops.join('\n')); ops = []; y = PH - M; };
    const rect = (x, yy, w, h, rgb) => ops.push(`${rgb.join(' ')} rg ${f(x)} ${f(yy)} ${f(w)} ${f(h)} re f`);
    const line = (x1, y1, x2, y2, rgb, lw = 0.5) => ops.push(`${rgb.join(' ')} RG ${lw} w ${f(x1)} ${f(y1)} m ${f(x2)} ${f(y2)} l S`);
    const text = (s, x, yy, size, bold, rgb = [0.12, 0.14, 0.25]) => ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${rgb.join(' ')} rg ${f(x)} ${f(yy)} Td (${esc(clean(s))}) Tj ET`);
    const widths = opt.widths, total = widths.reduce((a, b) => a + b, 0);
    const header = () => {
      const h = 22; rect(M, y - h, total, h, [0.18, 0.23, 0.66]);
      let x = M; opt.head.forEach((t, i) => { const tx = x + (widths[i] - tw(clean(t), 9, true)) / 2; text(t, tx, y - 14.5, 9, true, [1, 1, 1]); x += widths[i]; });
      y -= h;
    };

    newPage();
    ops.push(`q 44 0 0 44 ${M} ${y - 44} cm /Im1 Do Q`);
    text(opt.title, M + 56, y - 20, 16, true, [0.08, 0.11, 0.37]);
    text(opt.subtitle || '', M + 56, y - 36, 9, false, [0.4, 0.44, 0.56]);
    y -= 52; rect(M, y, total, 2.5, [0.97, 0.78, 0]); y -= 10;
    (opt.lines || []).forEach(l => { text(l, M, y - 9, 9, false, [0.3, 0.33, 0.45]); y -= 13; });
    y -= 8; header();

    opt.rows.forEach((r, ri) => {
      const cells = r.map((c, i) => { const o = typeof c === 'object' ? c : { t: c }; return { ...o, lines: wrap(o.t, widths[i] - 10, 8.5, o.bold) }; });
      const rh = Math.max(...cells.map(c => c.lines.length)) * 11 + 9;
      if (y - rh < M + 22) { newPage(); header(); }
      if (ri % 2 === 0) rect(M, y - rh, total, rh, [0.955, 0.96, 1]);
      let x = M;
      cells.forEach((c, i) => {
        c.lines.forEach((ln, li) => {
          const w = tw(ln, 8.5, c.bold), tx = c.align === 'right' ? x + widths[i] - 5 - w : x + 5;
          text(ln, tx, y - 13 - li * 11, 8.5, c.bold, c.color || [0.12, 0.14, 0.25]);
        });
        x += widths[i];
      });
      line(M, y - rh, M + total, y - rh, [0.82, 0.86, 0.94]);
      y -= rh;
    });
    if (!opt.rows.length) { text('Tidak ada data transaksi untuk filter ini.', M + 8, y - 16, 9, false, [0.4, 0.44, 0.56]); }
    pages.push(ops.join('\n'));

    /* ---- susun objek PDF ---- */
    const objs = []; const add = s => { objs.push(s); return objs.length; };
    add('<< /Type /Catalog /Pages 2 0 R >>');
    add('PAGES');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const jpg = atob(LOGO_B64);
    add(`<< /Type /XObject /Subtype /Image /Width ${LOGO_W} /Height ${LOGO_H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n${jpg}\nendstream`);
    const kids = [], n = pages.length;
    pages.forEach((c, i) => {
      const body = c + `\nBT /F1 8 Tf 0.45 0.48 0.6 rg ${M} 20 Td (${esc(clean(opt.footer || 'Unpam Smart'))}) Tj ET\nBT /F1 8 Tf 0.45 0.48 0.6 rg ${PW - M - 70} 20 Td (Halaman ${i + 1} dari ${n}) Tj ET`;
      const cid = add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
      const pid = add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> /XObject << /Im1 5 0 R >> >> /Contents ${cid} 0 R >>`);
      kids.push(pid + ' 0 R');
    });
    objs[1] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${n} >>`;
    let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'; const offs = [];
    objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xr = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
    out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info << /Title (${esc(clean(opt.title))}) /Producer (Unpam Smart) >> >>\nstartxref\n${xr}\n%%EOF`;
    const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return new Blob([bytes], { type: 'application/pdf' });
  };
  return { build };
})();

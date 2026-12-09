/* carousel.js - Katalog bergeser per halaman */

const Carousel = (() => {
  const ROWS = 2;
  const colsFor = width => (width >= 1000 ? 4 : width >= 640 ? 2 : 1);
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Elemen penampung, items: array HTML kartu. opt: { interval, manual, delay } */
  const mount = (el, items, opt = {}) => {
    const { interval = 8000, manual = true, delay = 0 } = opt;
    let cols = 0;
    let page = 0;
    let pages = 1;
    let timer = null;
    let hovering = false;

    const track = () => el.querySelector('.cz-track');

    /* Pindah halaman */
    const go = n => {
      page = (n + pages) % pages;
      const t = track();
      if (!t) return;
      t.style.transform = `translateX(-${page * 100}%)`;
      t.querySelectorAll('.cz-page').forEach((p, i) => {
        p.inert = i !== page;
        p.setAttribute('aria-hidden', i !== page);
      });
      el.querySelectorAll('.cz-dot').forEach((d, i) => d.classList.toggle('on', i === page));
    };

    const stop = () => {
      clearInterval(timer);
      timer = null;
    };
    const start = () => {
      stop();
      if (pages < 2 || reducedMotion()) return;
      timer = setInterval(() => {
        if (!hovering && !document.hidden) go(page + 1);
      }, interval);
    };

    const build = () => {
      cols = colsFor(el.clientWidth || window.innerWidth);
      const perPage = cols * ROWS;
      const chunks = [];
      for (let i = 0; i < items.length; i += perPage) chunks.push(items.slice(i, i + perPage));
      pages = chunks.length;
      page = Math.min(page, Math.max(pages - 1, 0));
      el.className = 'cz';
      stop();

      if (!items.length) {
        el.innerHTML = '<p class="empty">Belum ada data.</p>';
        return;
      }
      /* Tampilkan semua kartu*/
      if (pages > 1 && reducedMotion() && !manual) {
        el.innerHTML = `<div class="cz-page" style="--cols:${cols}">${items.join('')}</div>`;
        return;
      }

      const pagesHtml = chunks.map(c => `<div class="cz-page" style="--cols:${cols}">${c.join('')}</div>`).join('');
      let html = `<div class="cz-view"><div class="cz-track">${pagesHtml}</div></div>`;
      if (pages > 1) {
        if (manual) {
          html += `
            <button class="cz-nav prev" aria-label="Sebelumnya">${Icon('arrowleft', 20)}</button>
            <button class="cz-nav next" aria-label="Berikutnya">${Icon('arrowright', 20)}</button>`;
        }
        const dots = chunks
          .map((_, i) =>
            manual
              ? `<button class="cz-dot" data-i="${i}" aria-label="Halaman ${i + 1}"></button>`
              : `<span class="cz-dot"></span>`
          )
          .join('');
        html += `<div class="cz-dots">${dots}</div>`;
      }
      el.innerHTML = html;

      if (pages > 1) {
        if (manual) {
          el.querySelector('.prev').onclick = () => { go(page - 1); start(); };
          el.querySelector('.next').onclick = () => { go(page + 1); start(); };
          el.querySelectorAll('.cz-dot').forEach(d => {
            d.onclick = () => { go(+d.dataset.i); start(); };
          });
        }
        el.onmouseenter = () => (hovering = true);
        el.onmouseleave = () => (hovering = false);
        el.onfocusin = () => (hovering = true);
        el.onfocusout = () => (hovering = false);
      }
      go(page);
      setTimeout(start, delay);
    };

    build();

    /* Jumlah kolom */
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (colsFor(el.clientWidth || window.innerWidth) !== cols) build();
      }, 200);
    });
  };

  return { mount };
})();
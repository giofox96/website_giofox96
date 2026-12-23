// Project pages: click any image to see it full screen. The viewer loads the largest
// file in the image's srcset; "Zoom" (or a click on the image) shows it at full size
// so drawings and slides can be read, and dragging or scrolling pans around it.
const dialog = document.querySelector<HTMLDialogElement>('dialog.lb');

if (dialog) {
  const stage = dialog.querySelector<HTMLElement>('.lb-stage')!;
  const big = stage.querySelector('img')!;
  const cap = dialog.querySelector<HTMLElement>('.lb-cap')!;
  const count = dialog.querySelector<HTMLElement>('.lb-count')!;
  const zoomBtn = dialog.querySelector<HTMLButtonElement>('.lb-zoom')!;
  const all = [...document.querySelectorAll<HTMLImageElement>('.p-cover img, .steps .pic img, .gallery img, .st-pic img')];
  // Boards hold a picture per theme: the viewer steps through the ones that show.
  let images = all;
  let index = 0;

  // Largest candidate across every <source> and the <img> itself.
  const largest = (img: HTMLImageElement) => {
    const sets = [img, ...(img.parentElement?.querySelectorAll('source') ?? [])].map((el) => el.getAttribute('srcset') ?? '');
    let best = img.currentSrc || img.src;
    let bestW = 0;
    for (const set of sets) {
      for (const part of set.split(',')) {
        const [u, w] = part.trim().split(/\s+/);
        const n = parseInt(w ?? '', 10);
        if (u && n > bestW) { bestW = n; best = u; }
      }
    }
    return best;
  };

  // A board holds many images, so there each one is named by its own alt text.
  const caption = (img: HTMLImageElement) =>
    (img.closest('.board') && img.alt) ||
    img.closest('figure')?.querySelector('figcaption')?.textContent?.trim() ||
    img.closest('li')?.querySelector('h3')?.textContent?.trim() ||
    img.alt;

  // Zoomed: the file's full size, and at least twice the fitted size so small files gain too.
  const setZoom = (on: boolean) => {
    const fit = big.getBoundingClientRect().width;
    dialog.classList.toggle('zoom', on);
    big.style.width = on ? `${Math.round(Math.max(big.naturalWidth, fit * 2))}px` : '';
    zoomBtn.textContent = on ? 'Fit' : 'Zoom';
  };

  const show = (i: number) => {
    index = (i + images.length) % images.length;
    const img = images[index];
    setZoom(false);
    big.src = img.currentSrc || img.src; // already loaded: shows at once
    const full = largest(img);
    if (full !== big.src) {
      const pre = new Image();
      pre.onload = () => { if (images[index] === img) big.src = full; };
      pre.src = full;
    }
    big.classList.toggle('on-dark', img.classList.contains('on-dark'));
    big.alt = img.alt;
    cap.textContent = caption(img) ?? '';
    count.textContent = `${index + 1} / ${images.length}`;
  };

  all.forEach((img) => {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    const open = () => { images = all.filter((x) => x.checkVisibility()); show(images.indexOf(img)); dialog.showModal(); };
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  // Zoom in around the clicked point.
  big.addEventListener('click', (e) => {
    if (moved) return;
    const zoomIn = !dialog.classList.contains('zoom');
    const r = big.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width;
    const fy = (e.clientY - r.top) / r.height;
    if (zoomIn) setZoom(false); // measure the fitted size
    setZoom(zoomIn);
    if (zoomIn) {
      stage.scrollLeft = fx * big.offsetWidth - stage.clientWidth / 2;
      stage.scrollTop = fy * big.offsetHeight - stage.clientHeight / 2;
    }
  });

  // Drag to pan when zoomed.
  let drag: { x: number; y: number; l: number; t: number } | null = null;
  let moved = false;
  stage.addEventListener('pointerdown', (e) => {
    moved = false;
    if (!dialog.classList.contains('zoom') || e.pointerType !== 'mouse') return;
    drag = { x: e.clientX, y: e.clientY, l: stage.scrollLeft, t: stage.scrollTop };
  });
  addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    stage.scrollLeft = drag.l - dx;
    stage.scrollTop = drag.t - dy;
  });
  addEventListener('pointerup', () => { drag = null; });

  // A click on the dark area around the image closes the viewer.
  stage.addEventListener('click', (e) => { if (e.target === stage && !moved) dialog.close(); });

  dialog.querySelector('.lb-close')!.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev')!.addEventListener('click', () => show(index - 1));
  dialog.querySelector('.lb-next')!.addEventListener('click', () => show(index + 1));
  zoomBtn.addEventListener('click', () => {
    const on = !dialog.classList.contains('zoom');
    setZoom(on);
    if (on) {
      stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2;
      stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2;
    }
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    else if (e.key === 'ArrowRight') show(index + 1);
  });
  dialog.addEventListener('close', () => { images[index]?.focus({ preventScroll: true }); });
}

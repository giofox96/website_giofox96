// Pictures and videos cannot be saved with a right click, a long press or by dragging them
// out of the page. This stops casual copying only: whatever a browser shows can still be
// screenshotted or fetched with the developer tools. The matching CSS is in global.css.
const media = 'img, picture, video, canvas, .shot, .bk-svg, .st-pic, .lb-stage';
const isMedia = (e: Event) => e.target instanceof Element && e.target.closest(media) !== null;

for (const type of ['contextmenu', 'dragstart']) {
  document.addEventListener(type, (e) => { if (isMedia(e)) e.preventDefault(); });
}

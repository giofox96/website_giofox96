// Home page: a click on a project opens it in an overlay. The overlay has its own history
// entry, so Back closes it, and Back from the full page returns to it.
const dialog = document.querySelector<HTMLDialogElement>('dialog.peek');

if (dialog) {
  const body = dialog.querySelector<HTMLElement>('.peek-body')!;
  const templates = new Map(
    [...document.querySelectorAll<HTMLTemplateElement>('template[data-peek]')].map((t) => [t.dataset.peek!, t]),
  );
  const current = (): string | undefined => history.state?.peek;

  const open = (href: string) => {
    const template = templates.get(href);
    if (!template) return;
    body.replaceChildren(document.importNode(template.content, true));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    const video = body.querySelector('video');
    if (video) {
      video.muted = true; // the attribute alone is not applied to a cloned element
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => { /* the controls are there */ });
    }
  };

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Inside the overlay the link leads to the full page.
    const link = (e.target as Element).closest('a');
    const href = link?.getAttribute('href');
    if (!link || !href || dialog.contains(link) || !templates.has(href)) return;
    e.preventDefault();
    history.pushState({ ...history.state, peek: href }, '');
    open(href);
  });

  dialog.querySelector('.peek-close')!.addEventListener('click', () => dialog.close());
  // Close on a click on the backdrop, not on a text selection that ends there.
  let pressed = false;
  dialog.addEventListener('pointerdown', (e) => { pressed = e.target === dialog; });
  dialog.addEventListener('click', (e) => { if (pressed && e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    body.replaceChildren(); // stops the video
    if (current()) history.back();
  });

  const sync = () => {
    const href = current();
    if (href) open(href);
    else if (dialog.open) dialog.close();
  };
  addEventListener('popstate', sync);
  if (current()) sync();
}

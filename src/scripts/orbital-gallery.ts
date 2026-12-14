import { projectGalleryLayout } from '../lib/layout';
import { setupProjectCarousel } from './project-carousel';

/** CSS owns the orbit/float clocks; JS handles selection, details and controls. */
export function setupOrbitalGallery(root: HTMLElement) {
  if (root.dataset.ready) return;
  const find = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const stage = find('[data-og-stage]'), list = find('.og-items');
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-og-item]'));
  const preview = find('[data-og-preview]'), art = find('[data-og-preview-art]');
  const pin = find<HTMLButtonElement>('[data-og-pin]');
  const carousel = setupProjectCarousel(root, items);
  const motion = find<HTMLButtonElement>('[data-og-motion]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const en = root.dataset.language === 'en';
  let active: HTMLElement | undefined;
  let opener: HTMLButtonElement | undefined;
  let pinned = false, restoringFocus = false, returning = false, reachedPreview = false, revision = 0;
  let animation: Animation | undefined;
  let leaveTimer: ReturnType<typeof setTimeout> | undefined;
  const trigger = (item: HTMLElement) => item.querySelector<HTMLButtonElement>('[data-og-trigger]')!;
  const face = (item: HTMLElement) => item.querySelector<HTMLElement>('[data-og-face]')!;
  const visible = () => items.filter(item => !item.hidden);
  const duration = () => reduced.matches ? 0 : 360;
  const cancelLeave = () => { clearTimeout(leaveTimer); leaveTimer = undefined; };
  const hasKeyboardFocus = () => Boolean(active?.querySelector(':focus-visible') || preview.querySelector(':focus-visible'));
  const finishSelection = () => {
    if (active) delete active.dataset.selected;
    active = undefined;
    returning = false;
    preview.hidden = true;
    delete root.dataset.active;
  };
  // The interactive anchor stays in orbit. Only its non-interactive appearance flies.
  const flightTransform = (item: HTMLElement) => {
    const from = face(item).getBoundingClientRect(), to = art.getBoundingClientRect();
    preview.style.transformOrigin = `50% ${art.offsetHeight / 2}px`;
    const x = from.left + from.width / 2 - to.left - to.width / 2;
    const y = from.top + from.height / 2 - to.top - to.height / 2;
    return `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${from.width / to.width},${from.height / to.height})`;
  };
  function clearSelection(immediate = false) {
    cancelLeave();
    if (pinned || !active) return;
    if (returning && !immediate) return;
    const current = ++revision;
    const currentTransform = getComputedStyle(preview).transform;
    animation?.cancel();
    if (immediate || !duration() || root.dataset.layout !== 'orbit') return finishSelection();
    returning = true;
    animation = preview.animate([{ transform: currentTransform }, { transform: flightTransform(active) }], { duration: duration(), easing: 'cubic-bezier(.22,.75,.25,1)', fill: 'both' });
    preview.querySelector('.og-preview-copy')?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
    animation.finished.then(() => { if (revision === current) { animation?.cancel(); finishSelection(); } }).catch(() => {});
  }
  function select(item: HTMLElement) {
    cancelLeave();
    if (pinned || root.dataset.layout !== 'orbit' || (active === item && !returning)) return;
    const interrupted = active === item && returning ? getComputedStyle(preview).transform : undefined;
    returning = false;
    ++revision;
    animation?.cancel();
    if (active) delete active.dataset.selected;
    active = item;
    reachedPreview = false;
    root.dataset.active = 'true';
    // Clone a span, never a button, link or ID.
    const clone = face(item).cloneNode(true) as HTMLElement;
    clone.querySelector('img')?.setAttribute('alt', '');
    art.replaceChildren(clone);
    find('[data-og-preview-summary]').textContent = trigger(item).dataset.summary ?? '';
    pin.setAttribute('aria-label', trigger(item).getAttribute('aria-label') ?? '');
    preview.hidden = false;
    const origin = interrupted ?? flightTransform(item);
    item.dataset.selected = 'true';
    animation = preview.animate([{ transform: origin }, { transform: 'translate(-50%,-50%) scale(1)' }], { duration: duration(), easing: 'cubic-bezier(.22,.75,.25,1)' });
    const copy = find('.og-preview-copy');
    copy.getAnimations().forEach(a => a.cancel());
    copy.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration(), delay: duration() ? 100 : 0, fill: 'both' });
  }
  const updateLayout = () => {
    const count = new Set(visible().map(item => item.dataset.project)).size;
    const layout = projectGalleryLayout(count, root.clientWidth, CSS.supports('offset-path','ellipse(40% 35% at 50% 50%)'));
    if (root.dataset.layout !== layout) {
      pinned = false;
      root.querySelectorAll<HTMLDialogElement>('[data-og-dialog][open]').forEach(dialog => dialog.close());
      clearSelection(true);
      root.dataset.layout = layout;
    } else if (active && !pinned) clearSelection(true);
    carousel.update();
  };
  const resize = new ResizeObserver(updateLayout);
  resize.observe(root);
  const visibility = new IntersectionObserver(entries => { root.dataset.visible = String(entries[0].isIntersecting && !document.hidden); }, { rootMargin: '80px' });
  visibility.observe(root);
  document.addEventListener('visibilitychange', () => { root.dataset.visible = String(!document.hidden && root.getBoundingClientRect().bottom > 0); });
  window.addEventListener('pagehide', event => {
    if (!event.persisted) { resize.disconnect(); visibility.disconnect(); animation?.cancel(); }
  });
  reduced.addEventListener('change', () => clearSelection(true));
  function showImage(dialog: HTMLDialogElement, index: string) {
    dialog.querySelectorAll<HTMLElement>('[data-og-slide]').forEach(slide => { slide.hidden = slide.dataset.ogSlide !== index; });
    dialog.querySelectorAll<HTMLButtonElement>('[data-og-thumbnail]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.ogThumbnail === index)));
  }
  async function openDetails(item: HTMLElement) {
    if (pinned) return;
    select(item);
    opener = trigger(item);
    const dialog = document.getElementById(opener.getAttribute('aria-controls')!) as HTMLDialogElement;
    showImage(dialog,'0');
    pinned = true;
    if (root.dataset.layout === 'orbit' && animation?.playState === 'running') {
      try { await animation.finished; } catch { /* Selection changed before activation. */ }
    }
    if (!pinned || item.hidden) return;
    dialog.showModal();
    opener.setAttribute('aria-expanded','true');
    if (duration()) dialog.animate([{ opacity: 0, transform: 'translateY(14px) scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.22,.75,.25,1)' });
  }
  items.forEach(item => {
    const button = trigger(item);
    button.addEventListener('pointerenter',event => { if (event.pointerType === 'mouse') select(item); });
    button.addEventListener('focus',() => { if (!restoringFocus) select(item); });
    button.addEventListener('click',() => { void openDetails(item); });
    button.addEventListener('keydown',event => {
      if (root.dataset.layout === 'carousel') return; // The carousel manages its own focus and slots.
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const shown = visible();
      const index = (shown.indexOf(item) + (event.key === 'ArrowRight' ? 1 : -1) + shown.length) % shown.length;
      trigger(shown[index]).focus({ preventScroll: true });
    });
  });
  pin.addEventListener('click',() => { if (active) void openDetails(active); });
  // Keep only the two actual cards active, with a short grace period to cross the gap.
  stage.addEventListener('pointermove',event => {
    if (!active || pinned || event.pointerType !== 'mouse') return;
    const a = face(active).getBoundingClientRect(), b = preview.getBoundingClientRect();
    const inside = (rect: DOMRect) => event.clientX >= rect.left-8 && event.clientX <= rect.right+8 && event.clientY >= rect.top-8 && event.clientY <= rect.bottom+8;
    const overPreview = inside(b);
    if (overPreview && !returning && animation?.playState !== 'running') reachedPreview = true;
    if (inside(a) || overPreview || hasKeyboardFocus()) cancelLeave();
    else if (leaveTimer === undefined) leaveTimer = setTimeout(() => clearSelection(), reachedPreview ? 120 : 450);
  });
  stage.addEventListener('pointerleave',() => { if (!hasKeyboardFocus()) clearSelection(); });
  stage.addEventListener('focusout',() => {
    setTimeout(() => { if (!pinned && !active?.contains(document.activeElement) && !preview.contains(document.activeElement)) clearSelection(); },0);
  });
  root.querySelectorAll<HTMLDialogElement>('[data-og-dialog]').forEach(dialog => {
    let closing = false;
    const close = async () => {
      if (closing) return;
      closing = true;
      if (duration()) await dialog.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(10px) scale(.98)' }], { duration: 180, easing: 'ease-in' }).finished;
      dialog.close();
      closing = false;
    };
    dialog.querySelector('[data-og-close]')?.addEventListener('click',() => { void close(); });
    dialog.addEventListener('cancel',event => { event.preventDefault(); void close(); });
    dialog.addEventListener('click',event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) void close();
    });
    dialog.addEventListener('close',() => {
      pinned = false;
      restoringFocus = true;
      opener?.setAttribute('aria-expanded','false');
      if (opener && !opener.closest<HTMLElement>('[data-og-item]')?.hidden) opener.focus({ preventScroll: true });
      clearSelection();
      queueMicrotask(() => { restoringFocus = false; });
    });
    dialog.querySelectorAll<HTMLButtonElement>('[data-og-thumbnail]').forEach(button => button.addEventListener('click',() => showImage(dialog,button.dataset.ogThumbnail!)));
  });
  root.querySelectorAll<HTMLButtonElement>('[data-og-filter]').forEach(button => button.addEventListener('click',() => {
    clearSelection(true);
    const shown = items.filter(item => {
      item.hidden = button.dataset.ogFilter !== 'all' && button.dataset.ogFilter !== item.dataset.category;
      return !item.hidden;
    });
    root.style.setProperty('--og-count',String(Math.max(1,shown.length)));
    shown.forEach((item,index) => item.style.setProperty('--og-slot',String(index)));
    root.querySelectorAll<HTMLButtonElement>('[data-og-filter]').forEach(filter => filter.setAttribute('aria-pressed',String(filter === button)));
    const count = new Set(shown.map(item => item.dataset.project)).size;
    find('[data-og-count]').textContent = en ? `${count} ${count === 1 ? 'project' : 'projects'}` : `${count} ${count === 1 ? 'projeto' : 'projetos'}`;
    find('[data-og-empty]').hidden = count > 0;
    list.scrollLeft = 0;
    if (duration()) list.animate([{ opacity: .2 }, { opacity: 1 }], { duration: 240 });
    updateLayout();
    carousel.reset();
  }));
  motion.addEventListener('click',() => {
    const paused = root.dataset.paused !== 'true';
    root.dataset.paused = String(paused);
    motion.setAttribute('aria-pressed',String(paused));
    find('[data-og-motion-label]').textContent = paused ? (en ? 'Resume motion' : 'Retomar movimento') : (en ? 'Pause motion' : 'Pausar movimento');
    find<SVGElement>('[data-og-pause-icon]').style.display = paused ? 'none' : '';
    find<SVGElement>('[data-og-play-icon]').style.display = paused ? 'block' : 'none';
  });
  updateLayout();
  root.dataset.ready = 'true';
}

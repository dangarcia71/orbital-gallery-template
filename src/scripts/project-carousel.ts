import { carouselPositions } from '../lib/carousel';

/** Layer existing category items; never clone cards or their interactive controls. */
export function setupProjectCarousel(root: HTMLElement, items: HTMLElement[]) {
  const list = root.querySelector<HTMLElement>('.og-items')!;
  const controls = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-og-step]'));
  const position = root.querySelector<HTMLElement>('[data-og-position]')!;
  const en = root.dataset.language === 'en';
  const shown = () => items.filter(item => !item.hidden);
  let current = 0;
  let pointer: { id: number; x: number; y: number } | undefined;
  let suppressClick = false;

  function update() {
    const slides = shown();
    const carousel = root.dataset.layout === 'carousel';
    current = slides.length ? ((current % slides.length) + slides.length) % slides.length : 0;
    const slots = carouselPositions(slides.length, current);
    items.forEach(item => {
      const index = slides.indexOf(item);
      if (carousel) {
        item.dataset.carouselSlot = slots[index] ?? 'away';
        item.inert = index !== current || Boolean(item.hidden);
        item.setAttribute('aria-hidden', String(item.inert));
      } else {
        delete item.dataset.carouselSlot;
        item.inert = false;
        item.removeAttribute('aria-hidden');
      }
    });
    controls.forEach(button => { button.disabled = slides.length <= 1; });
    if (!carousel) {
      delete root.dataset.carouselProject;
      return;
    }
    const active = slides[current];
    root.dataset.carouselProject = active?.dataset.project ?? '';
    root.dataset.carouselCount = String(slides.length);
    position.textContent = slides.length ? `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}` : '—';
    position.setAttribute('aria-label', active ? `${active.dataset.projectTitle}. ${en ? 'Project' : 'Projeto'} ${current + 1} ${en ? 'of' : 'de'} ${slides.length}` : (en ? 'No projects' : 'Sem projetos'));
    // Cards share a stable stage height, including titles that wrap onto two lines.
    const height = Math.max(0, ...slides.map(item => item.offsetHeight));
    list.style.setProperty('--og-carousel-height', `${Math.ceil(height + 32)}px`);
  }

  function move(direction: number, focus = false) {
    if (root.dataset.layout !== 'carousel' || shown().length <= 1) return;
    current += direction;
    update();
    if (focus) shown()[current]?.querySelector<HTMLButtonElement>('[data-og-trigger]')?.focus({ preventScroll: true });
  }
  controls.forEach(button => button.addEventListener('click', () => move(Number(button.dataset.ogStep))));
  list.addEventListener('keydown', event => {
    if (root.dataset.layout !== 'carousel') return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1, true);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      current = event.key === 'Home' ? 0 : shown().length - 1;
      update();
      shown()[current]?.querySelector<HTMLButtonElement>('[data-og-trigger]')?.focus({ preventScroll: true });
    }
  });
  list.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (root.dataset.layout !== 'carousel' || event.pointerType === 'mouse' || !event.isPrimary) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  list.addEventListener('pointerup', event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const x = event.clientX - pointer.x, y = event.clientY - pointer.y;
    pointer = undefined;
    if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y) * 1.4 && shown().length > 1) {
      suppressClick = true;
      move(x < 0 ? 1 : -1);
    }
  });
  list.addEventListener('pointercancel', () => { pointer = undefined; });
  list.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return; // Keyboard activation remains available after a swipe.
    event.preventDefault();
    event.stopImmediatePropagation();
    suppressClick = false;
  }, true);
  return { update, reset: () => {
    current = 0;
    pointer = undefined;
    root.dataset.carouselReset = 'true';
    update();
    requestAnimationFrame(() => { delete root.dataset.carouselReset; });
  } };
}

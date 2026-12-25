import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Fades content in on first scroll into view. Content stays visible without JavaScript. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('reveal', 'reveal-hidden');
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.classList.remove('reveal-hidden');
          // Drop the helper class afterwards so hover transitions behave normally.
          setTimeout(() => el.classList.remove('reveal'), 800);
          io.disconnect();
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
      io.observe(el);
      destroy.onDestroy(() => io.disconnect());
    });
  }
}

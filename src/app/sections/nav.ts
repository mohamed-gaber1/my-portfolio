import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { NAV, PROFILE } from '../portfolio.data';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
  host: {
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'onResize()',
    '(document:keydown.escape)': 'closeWithFocus()',
  },
})
export class Nav {
  protected readonly links = NAV;
  protected readonly name = PROFILE.name;
  protected readonly open = signal(false);
  protected readonly active = signal('');
  protected readonly scrolled = signal(false);
  protected readonly bar = signal({ x: 0, w: 0 });
  private readonly list = viewChild.required<ElementRef<HTMLUListElement>>('list');
  private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

  constructor() {
    let observer: ResizeObserver | undefined;
    inject(DestroyRef).onDestroy(() => observer?.disconnect());
    afterNextRender(() => {
      this.onScroll();
      // Re-measure once web fonts change the link widths.
      observer = new ResizeObserver(() => this.moveBar());
      observer.observe(this.list().nativeElement);
    });
  }

  protected onScroll(): void {
    this.scrolled.set(scrollY > 12);
    let current = '';
    for (const { id } of this.links) {
      const top = document.getElementById(id)?.getBoundingClientRect().top;
      if (top !== undefined && top < innerHeight * 0.4) current = id;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = this.links.at(-1)!.id;
    if (current !== this.active()) {
      this.active.set(current);
      this.moveBar();
    }
  }

  protected onResize(): void {
    if (innerWidth > 900) this.open.set(false);
    this.moveBar();
  }

  protected closeWithFocus(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.toggle().nativeElement.focus();
  }

  private moveBar(): void {
    const link = this.list().nativeElement.querySelector<HTMLElement>(`a[href="#${this.active()}"]`);
    this.bar.set(link ? { x: link.offsetLeft, w: link.offsetWidth } : { x: 0, w: 0 });
  }
}

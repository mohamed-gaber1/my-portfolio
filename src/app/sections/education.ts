import { Component } from '@angular/core';
import { PROFILE } from '../portfolio.data';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-education',
  imports: [Icon, Reveal],
  template: `
    <section id="education" class="section" aria-labelledby="education-title">
      <div class="wrap">
        <header class="section-head"><h2 id="education-title">Education</h2></header>
        <article class="card" appReveal>
          <span class="badge"><app-icon name="cap" /></span>
          <div>
            <h3>{{ p.university }}</h3>
            <p>{{ p.faculty }}</p>
            <p class="muted">Computer Science student</p>
          </div>
        </article>
      </div>
    </section>
  `,
  styles: `
    article { display: flex; gap: 1.75rem; align-items: center; padding: clamp(1.5rem, 4vw, 2.75rem); background: linear-gradient(110deg, rgb(91 140 255 / .12), var(--surface) 55%); }
    .badge { display: grid; place-items: center; flex: none; width: 72px; height: 72px; border-radius: 18px; background: var(--grad-deep); font-size: 1.8rem; }
    h3 { margin: 0 0 .25rem; font-size: clamp(1.4rem, 3vw, 2rem); }
    p { margin: 0; }
    .muted { color: var(--muted); }
    @media (max-width: 520px) { article { flex-direction: column; align-items: flex-start; } }
  `,
})
export class Education {
  protected readonly p = PROFILE;
}

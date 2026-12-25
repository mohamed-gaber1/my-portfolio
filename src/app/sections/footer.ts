import { Component } from '@angular/core';
import { NAV, PROFILE } from '../portfolio.data';
import { AppLink } from '../shared/app-link';

@Component({
  selector: 'app-footer',
  imports: [AppLink],
  template: `
    <footer>
      <div class="wrap">
        <div class="top">
          <div>
            <p class="name">{{ p.name }}</p>
            <p class="muted">{{ p.role }}</p>
          </div>
          <nav aria-label="Footer">
            @for (link of links; track link.id) { <a [href]="'#' + link.id">{{ link.label }}</a> }
          </nav>
          <div class="social">
            <app-link [url]="p.github" label="GitHub" icon="github" look="icon-btn" [iconOnly]="true" />
            <app-link [url]="p.linkedin" label="LinkedIn" icon="linkedin" look="icon-btn" [iconOnly]="true" />
          </div>
        </div>
        <p class="muted copy">© {{ year }} {{ p.name }}</p>
      </div>
    </footer>
  `,
  styles: `
    footer { border-top: 1px solid var(--line); padding: 3rem 0 2rem; }
    .top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1.5rem; }
    p { margin: 0; }
    .name { font: 700 1.2rem var(--display); }
    .muted { color: var(--muted); }
    nav { display: flex; flex-wrap: wrap; gap: .25rem 1.25rem; }
    nav a { color: var(--muted); text-decoration: none; padding: .25rem 0; }
    nav a:hover { color: var(--text); }
    .social { display: flex; gap: .6rem; }
    .copy { margin-top: 2rem; font-size: .88rem; }
  `,
})
export class Footer {
  protected readonly p = PROFILE;
  protected readonly links = NAV;
  protected readonly year = new Date().getFullYear();
}

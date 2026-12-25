import { Component } from '@angular/core';
import { ROLES } from '../portfolio.data';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-experience',
  imports: [Reveal],
  template: `
    <section id="experience" class="section band" aria-labelledby="experience-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="experience-title">Experience &amp; leadership</h2>
          <p>Technical leadership, mentoring and teamwork in student communities.</p>
        </header>
        <ol>
          @for (role of roles; track role.org) {
            <li appReveal>
              <div class="who">
                <h3>{{ role.title }}</h3>
                <p>{{ role.org }}</p>
              </div>
              <ul class="card">
                @for (point of role.points; track point) { <li>{{ point }}</li> }
              </ul>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    ol, ul { list-style: none; margin: 0; padding: 0; }
    ol > li { position: relative; display: grid; grid-template-columns: 260px minmax(0,1fr); gap: 2rem; padding: 0 0 2rem 2.5rem; }
    ol > li::before { content: ''; position: absolute; left: 6px; top: 8px; bottom: -8px; width: 1px; background: var(--line); }
    ol > li:last-child { padding-bottom: 0; }
    ol > li:last-child::before { display: none; }
    ol > li::after { content: ''; position: absolute; left: 0; top: 8px; width: 13px; height: 13px; border-radius: 50%; background: var(--grad); box-shadow: 0 0 0 5px rgb(91 140 255 / .14); }
    h3 { margin: 0; font-size: 1.45rem; }
    .who p { margin: .15rem 0 0; color: var(--violet); font-weight: 600; }
    ul { padding: 1.5rem 1.75rem; display: grid; gap: .7rem; }
    ul li { position: relative; padding-left: 1.25rem; color: var(--muted); }
    ul li::before { content: ''; position: absolute; left: 0; top: .72em; width: 6px; height: 1px; background: var(--blue); }
    @media (max-width: 800px) { ol > li { grid-template-columns: minmax(0,1fr); gap: 1rem; padding-left: 2rem; } ul { padding: 1.25rem; } }
  `,
})
export class Experience {
  protected readonly roles = ROLES;
}

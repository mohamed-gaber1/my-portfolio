import { Component } from '@angular/core';
import { SKILLS } from '../portfolio.data';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-skills',
  imports: [Icon, Reveal],
  template: `
    <section id="skills" class="section" aria-labelledby="skills-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="skills-title">Technical skills</h2>
          <p>Backend first, with the database, frontend and tooling knowledge to ship a whole application.</p>
        </header>
        <div class="grid">
          @for (group of groups; track group.key) {
            <article class="card" [class]="group.key" appReveal>
              <div class="head">
                <app-icon [name]="icons[group.key]" />
                <h3>{{ group.title }}</h3>
                @if (group.note) { <span>{{ group.note }}</span> }
              </div>
              <ul>
                @for (item of group.items; track item) { <li>{{ item }}</li> }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(6, minmax(0,1fr)); gap: 1rem; }
    article { padding: 1.75rem; grid-column: span 2; }
    .backend { grid-column: span 4; background: linear-gradient(135deg, rgb(91 140 255 / .14), rgb(155 123 255 / .08) 55%, var(--surface)); }
    .db { grid-column: span 2; }
    .front, .tools { grid-column: span 3; }
    .head { display: flex; align-items: center; gap: .7rem; margin-bottom: 1.25rem; }
    .head app-icon { color: var(--blue); width: 1.5rem; height: 1.5rem; }
    h3 { margin: 0; font-size: 1.25rem; }
    .head span { margin-left: auto; font-size: .85rem; color: var(--muted); }
    ul { display: flex; flex-wrap: wrap; gap: .5rem; list-style: none; margin: 0; padding: 0; }
    li { padding: .45rem .85rem; border: 1px solid var(--line); border-radius: 8px; background: rgb(11 13 18 / .55); font-size: .95rem; transition: border-color .2s; }
    li:hover { border-color: var(--blue); }
    .backend li { font-size: 1.05rem; padding: .6rem 1rem; }
    @media (max-width: 800px) { article, .backend, .db, .front, .tools { grid-column: 1 / -1; } article { padding: 1.35rem; } }
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
  protected readonly icons: Record<string, string> = { backend: 'server', db: 'database', front: 'layout', tools: 'tool' };
}

import { Component } from '@angular/core';
import { PRINCIPLES } from '../portfolio.data';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [Reveal],
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="wrap layout">
        <div appReveal>
          <h2 id="about-title">About me</h2>
          <p class="big">I'm a Computer Science student at Zagazig University with a strong interest in what happens behind the interface.</p>
          <p>Backend engineering is where I spend my curiosity: designing APIs, modeling data in databases, handling authentication, and organizing a codebase so it can grow without becoming fragile.</p>
          <p>I like learning by building real applications. A project forces the questions that tutorials skip: how the pieces connect, what happens when input is wrong, and who is allowed to do what. I also enjoy working with others, and leading in student communities keeps me explaining ideas clearly.</p>
        </div>
        <dl appReveal>
          @for (item of principles; track item.title) {
            <div>
              <dt>{{ item.title }}</dt>
              <dd>{{ item.text }}</dd>
            </div>
          }
        </dl>
      </div>
    </section>
  `,
  styles: `
    .layout { display: grid; grid-template-columns: minmax(0,1.1fr) minmax(0,.9fr); gap: clamp(2rem, 7vw, 7rem); }
    p { color: var(--muted); max-width: 62ch; }
    p.big { color: var(--text); font: 500 clamp(1.3rem, 2.4vw, 1.75rem)/1.4 var(--display); margin-bottom: 1.5rem; }
    dl { margin: 0; align-self: center; }
    dl div { padding: 1.1rem 0; border-top: 1px solid var(--line); }
    dl div:last-child { border-bottom: 1px solid var(--line); }
    dt { font-weight: 600; }
    dd { margin: .2rem 0 0; color: var(--muted); font-size: .95rem; }
    @media (max-width: 800px) { .layout { grid-template-columns: minmax(0,1fr); } }
  `,
})
export class About {
  protected readonly principles = PRINCIPLES;
}

import { Component, afterNextRender, inject } from '@angular/core';
import { Toast } from './core/toast';
import { About } from './sections/about';
import { Contact } from './sections/contact';
import { Education } from './sections/education';
import { Experience } from './sections/experience';
import { Footer } from './sections/footer';
import { Hero } from './sections/hero';
import { Nav } from './sections/nav';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';

@Component({
  selector: 'app-root',
  imports: [Nav, Hero, About, Experience, Skills, Projects, Education, Contact, Footer],
  template: `
    <a class="skip" href="#main">Skip to content</a>
    <app-nav />
    <main id="main" tabindex="-1">
      <app-hero />
      <app-about />
      <app-experience />
      <app-skills />
      <app-projects />
      <app-education />
      <app-contact />
    </main>
    <app-footer />
    <div class="toast" role="status" [class.show]="toast.message()">{{ toast.message() }}</div>
  `,
})
export class App {
  protected readonly toast = inject(Toast);

  constructor() {
    afterNextRender(() => document.getElementById('loader')?.classList.add('done'));
  }
}

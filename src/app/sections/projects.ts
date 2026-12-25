import { Component } from '@angular/core';
import { PROJECTS } from '../portfolio.data';
import { Reveal } from '../shared/reveal';
import { ProjectCard } from './project-card';

@Component({
  selector: 'app-projects',
  imports: [ProjectCard, Reveal],
  template: `
    <section id="projects" class="section band" aria-labelledby="projects-title">
      <div class="wrap">
        <header class="section-head">
          <h2 id="projects-title">Featured projects</h2>
          <p>Applications and APIs I've worked on.</p>
        </header>
        <div class="grid">
          @for (project of projects; track project.title) {
            <app-project-card [project]="project" appReveal />
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 1.25rem; }
    app-project-card:first-child { grid-column: 1 / -1; }
    @media (max-width: 760px) { .grid { grid-template-columns: minmax(0,1fr); } }
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}

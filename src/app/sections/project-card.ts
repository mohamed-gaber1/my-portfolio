import { Component, input } from '@angular/core';
import { Project } from '../portfolio.data';
import { AppLink } from '../shared/app-link';

@Component({
  selector: 'app-project-card',
  imports: [AppLink],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss',
})
export class ProjectCard {
  readonly project = input.required<Project>();
}

import { Component, inject, input } from '@angular/core';
import { Toast } from '../core/toast';
import { Icon } from './icon';

/** External link that degrades to a marked placeholder while its URL is empty. */
@Component({
  selector: 'app-link',
  imports: [Icon],
  template: `
    @if (url()) {
      <a [class]="look()" [href]="url()" target="_blank" rel="noopener noreferrer" [attr.aria-label]="iconOnly() ? label() : null">
        <app-icon [name]="icon()" />
        @if (!iconOnly()) { <span>{{ label() }}</span> }
      </a>
    } @else {
      <button type="button" [class]="look() + ' is-placeholder'" (click)="notify()"
              [attr.aria-label]="label() + ' (link not added yet)'" [title]="label() + ': link not added yet'">
        <app-icon [name]="icon()" />
        @if (!iconOnly()) { <span>{{ label() }}</span> }
      </button>
    }
  `,
  styles: ':host{display:inline-flex}',
})
export class AppLink {
  readonly url = input('');
  readonly label = input.required<string>();
  readonly icon = input('external');
  readonly look = input('btn btn-ghost');
  readonly iconOnly = input(false);
  private readonly toast = inject(Toast);

  protected notify(): void {
    this.toast.show(`The ${this.label()} link hasn't been added yet.`);
  }
}

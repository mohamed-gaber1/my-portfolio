import { Component } from '@angular/core';
import { PROFILE } from '../portfolio.data';
import { AppLink } from '../shared/app-link';
import { Icon } from '../shared/icon';
import { Reveal } from '../shared/reveal';

/** Strips the protocol so the address can be printed next to its icon. */
const printable = (url: string): string => url.replace(/^https?:\/\/(www\.)?/, '');

@Component({
  selector: 'app-contact',
  imports: [AppLink, Icon, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly p = PROFILE;
  protected readonly github = printable(PROFILE.github);
  protected readonly linkedin = printable(PROFILE.linkedin);
}

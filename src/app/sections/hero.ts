import { Component } from '@angular/core';
import { PROFILE } from '../portfolio.data';
import { AppLink } from '../shared/app-link';
import { Icon } from '../shared/icon';
import { RequestFlow } from './request-flow';

@Component({
  selector: 'app-hero',
  imports: [AppLink, Icon, RequestFlow],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly p = PROFILE;
}

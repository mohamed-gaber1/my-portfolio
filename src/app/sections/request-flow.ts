import { Component } from '@angular/core';

/** Decorative: one request travelling through a layered Express API and back. */
@Component({
  selector: 'app-request-flow',
  templateUrl: './request-flow.html',
  styleUrl: './request-flow.scss',
})
export class RequestFlow {
  protected readonly layers = [
    { y: 100, title: 'Route', hint: 'Express router' },
    { y: 184, title: 'Middleware', hint: 'auth and validation' },
    { y: 268, title: 'Controller', hint: 'business logic' },
    { y: 352, title: 'Model', hint: 'Mongoose schema' },
  ];
}

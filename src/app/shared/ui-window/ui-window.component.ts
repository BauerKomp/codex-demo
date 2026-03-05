import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-window',
  standalone: true,
  template: `
    <section class="window-card h-100">
      <h2 class="h5">{{ title() }}</h2>
      <ng-content></ng-content>
    </section>
  `
})
export class UiWindowComponent {
  readonly title = input.required<string>();
}

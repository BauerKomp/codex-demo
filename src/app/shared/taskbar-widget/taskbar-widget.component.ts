import { Component, input } from '@angular/core';

@Component({
  selector: 'app-taskbar-widget',
  standalone: true,
  template: `<span class="badge text-bg-dark">{{ label() }}: {{ value() }}</span>`
})
export class TaskbarWidgetComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string>();
}

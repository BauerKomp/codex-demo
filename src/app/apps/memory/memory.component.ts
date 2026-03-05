import { Component } from '@angular/core';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-memory',
  standalone: true,
  imports: [UiWindowComponent],
  template: `<app-ui-window title="Memory"><p>Memory-App folgt als eigener State-Store.</p></app-ui-window>`
})
export class MemoryComponent {}

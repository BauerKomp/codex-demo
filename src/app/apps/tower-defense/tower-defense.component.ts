import { Component } from '@angular/core';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-tower-defense',
  standalone: true,
  imports: [UiWindowComponent],
  template: `<app-ui-window title="TowerDefense"><p>Platzhalter für TowerDefense.</p></app-ui-window>`
})
export class TowerDefenseComponent {}

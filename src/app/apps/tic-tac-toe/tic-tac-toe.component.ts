import { Component } from '@angular/core';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-tic-tac-toe',
  standalone: true,
  imports: [UiWindowComponent],
  template: `<app-ui-window title="TicTacToe"><p>Platzhalter für TicTacToe.</p></app-ui-window>`
})
export class TicTacToeComponent {}

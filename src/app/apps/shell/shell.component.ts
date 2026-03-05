import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DesktopStateService } from '../../core/services/desktop-state.service';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [FormsModule, UiWindowComponent],
  template: `
    <app-ui-window title="Terminal">
      <div class="bg-black rounded p-2 mb-2" style="min-height: 170px; max-height:240px; overflow:auto; font-family: monospace;">
        @for (line of lines(); track $index) {<div>{{ line }}</div>}
      </div>
      <form class="d-flex gap-2" (ngSubmit)="runCommand()">
        <input class="form-control" name="command" [(ngModel)]="command" placeholder="help" />
        <button class="btn btn-primary" type="submit">Run</button>
      </form>
    </app-ui-window>
  `
})
export class ShellComponent {
  readonly state = inject(DesktopStateService);
  readonly lines = computed(() => this.state.terminalLines());
  command = '';

  runCommand(): void {
    const input = this.command.trim();
    if (!input) return;
    this.state.printLine(`$ ${input}`);
    if (input === 'help') this.state.printLine('help, clear, ls');
    else if (input === 'clear') this.state.clearTerminal();
    else if (input === 'ls') this.state.printLine(Object.keys(this.state.files()).join('  ') || '(leer)');
    else this.state.printLine('Unbekannter Befehl.');
    this.command = '';
  }
}

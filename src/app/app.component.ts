import { Component, inject } from '@angular/core';
import { BrowserComponent } from './apps/browser/browser.component';
import { FileBrowserComponent } from './apps/file-browser/file-browser.component';
import { MemoryComponent } from './apps/memory/memory.component';
import { SettingsComponent } from './apps/settings/settings.component';
import { ShellComponent } from './apps/shell/shell.component';
import { TicTacToeComponent } from './apps/tic-tac-toe/tic-tac-toe.component';
import { TowerDefenseComponent } from './apps/tower-defense/tower-defense.component';
import { DesktopStateService } from './core/services/desktop-state.service';
import { WindowManagerService } from './core/services/window-manager.service';
import { ContextMenuComponent } from './shared/context-menu/context-menu.component';
import { DialogShellComponent } from './shared/dialogs/dialog-shell.component';
import { TaskbarWidgetComponent } from './shared/taskbar-widget/taskbar-widget.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ShellComponent,
    FileBrowserComponent,
    BrowserComponent,
    SettingsComponent,
    MemoryComponent,
    TicTacToeComponent,
    TowerDefenseComponent,
    ContextMenuComponent,
    DialogShellComponent,
    TaskbarWidgetComponent
  ],
  template: `
    <header class="d-flex justify-content-between align-items-center px-3 py-2 border-bottom border-secondary">
      <strong>BrowserOS Angular</strong>
      <app-taskbar-widget label="Zeit" [value]="state.clock()" />
    </header>

    <main class="container-fluid py-3">
      <div class="row g-3">
        <div class="col-xl-4 col-md-6"><app-shell /></div>
        <div class="col-xl-4 col-md-6"><app-file-browser /></div>
        <div class="col-xl-4 col-md-6"><app-browser /></div>
        <div class="col-xl-4 col-md-6"><app-settings /></div>
        <div class="col-xl-4 col-md-6"><app-memory /></div>
        <div class="col-xl-4 col-md-6"><app-tic-tac-toe /></div>
        <div class="col-xl-4 col-md-6"><app-tower-defense /></div>
      </div>
      <div class="mt-3 d-flex gap-3">
        <app-context-menu />
        <app-dialog-shell />
      </div>
    </main>
  `
})
export class AppComponent {
  readonly state = inject(DesktopStateService);
  private readonly windows = inject(WindowManagerService);

  constructor() {
    [
      ['shell', 'Terminal', 'shell'],
      ['files', 'Dateisystem', 'file-browser'],
      ['browser', 'Browser', 'browser'],
      ['settings', 'Einstellungen', 'settings'],
      ['memory', 'Memory', 'memory'],
      ['tictactoe', 'TicTacToe', 'tic-tac-toe'],
      ['towerdefense', 'TowerDefense', 'tower-defense']
    ].forEach(([id, title, appKey]) => this.windows.registerWindow({ id, title, appKey }));
  }
}

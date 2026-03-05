import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DesktopStateService } from '../../core/services/desktop-state.service';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, UiWindowComponent],
  template: `
    <app-ui-window title="Einstellungen">
      <div class="mb-2">
        <label class="form-label">Theme</label>
        <select class="form-select" [ngModel]="state.theme()" (ngModelChange)="state.applyTheme($event)">
          <option value="dark">Dunkel</option>
          <option value="light">Hell</option>
          <option value="matrix">Matrix</option>
        </select>
      </div>
      <label class="form-label">Schriftgröße</label>
      <input class="form-range" type="range" min="14" max="22" [ngModel]="state.fontSize()" (ngModelChange)="state.applyFont($event)" />
    </app-ui-window>
  `
})
export class SettingsComponent {
  readonly state = inject(DesktopStateService);
}

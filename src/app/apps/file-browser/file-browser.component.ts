import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DesktopStateService } from '../../core/services/desktop-state.service';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-file-browser',
  standalone: true,
  imports: [FormsModule, UiWindowComponent],
  template: `
    <app-ui-window title="Dateisystem">
      <div class="d-flex gap-2 mb-2">
        <input class="form-control" [(ngModel)]="fileName" placeholder="Dateiname" />
        <button class="btn btn-outline-primary" (click)="save()">Speichern</button>
        <button class="btn btn-outline-danger" (click)="remove()">Löschen</button>
      </div>
      <textarea class="form-control mb-2" rows="4" [(ngModel)]="fileContent" placeholder="Inhalt"></textarea>
      <ul class="list-group">
        @for (name of fileNames(); track name) {
          <button class="list-group-item list-group-item-action" (click)="select(name)">{{ name }}</button>
        }
      </ul>
    </app-ui-window>
  `
})
export class FileBrowserComponent {
  readonly state = inject(DesktopStateService);
  readonly fileNames = computed(() => Object.keys(this.state.files()).sort());
  fileName = '';
  fileContent = '';

  select(name: string): void {
    this.fileName = name;
    this.fileContent = this.state.files()[name] ?? '';
  }

  save(): void {
    if (!this.fileName.trim()) return;
    this.state.upsertFile({ name: this.fileName.trim(), content: this.fileContent });
  }

  remove(): void {
    if (!this.fileName.trim()) return;
    this.state.removeFile(this.fileName.trim());
    this.fileName = '';
    this.fileContent = '';
  }
}

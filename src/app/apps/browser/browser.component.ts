import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UiWindowComponent } from '../../shared/ui-window/ui-window.component';

@Component({
  selector: 'app-browser',
  standalone: true,
  imports: [FormsModule, UiWindowComponent],
  template: `
    <app-ui-window title="Browser">
      <form class="d-flex gap-2 mb-2" (ngSubmit)="open()">
        <input class="form-control" [(ngModel)]="url" name="url" placeholder="https://example.com" />
        <button class="btn btn-primary">Öffnen</button>
      </form>
      <iframe class="w-100 border rounded" style="height: 260px" [src]="safeUrl"></iframe>
    </app-ui-window>
  `
})
export class BrowserComponent {
  url = 'https://example.com';
  safeUrl = this.url;

  open(): void {
    this.safeUrl = /^https?:\/\//.test(this.url) ? this.url : `https://${this.url}`;
  }
}

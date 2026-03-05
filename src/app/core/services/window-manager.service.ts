import { Injectable, signal } from '@angular/core';
import { DesktopWindow } from '../models/window.model';

@Injectable({ providedIn: 'root' })
export class WindowManagerService {
  readonly windows = signal<DesktopWindow[]>([]);

  registerWindow(window: DesktopWindow): void {
    if (this.windows().some((item) => item.id === window.id)) return;
    this.windows.update((items) => [...items, window]);
  }
}

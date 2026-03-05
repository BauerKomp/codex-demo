import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';
import { FileEntry } from '../models/file-entry.model';

type Theme = 'dark' | 'light' | 'matrix';

@Injectable({ providedIn: 'root' })
export class DesktopStateService {
  readonly clock = signal(new Date().toLocaleTimeString('de-DE'));
  readonly terminalLines = signal<string[]>([]);
  readonly files = signal<Record<string, string>>(this.loadJson<Record<string, string>>('browserOS.files', {}));
  readonly theme = signal<Theme>(this.loadJson<Theme>('browserOS.theme', 'dark'));
  readonly fontSize = signal<string>(this.loadJson<string>('browserOS.font', '16'));

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    setInterval(() => this.clock.set(new Date().toLocaleTimeString('de-DE')), 1000);
    this.applyTheme(this.theme());
    this.applyFont(this.fontSize());
    this.printLine("Willkommen in BrowserOS Angular. Tippe 'help' für Befehle.");
  }

  printLine(text: string): void {
    this.terminalLines.update((lines) => [...lines, text]);
  }

  clearTerminal(): void {
    this.terminalLines.set([]);
  }

  upsertFile(entry: FileEntry): void {
    this.files.update((items) => ({ ...items, [entry.name]: entry.content }));
    localStorage.setItem('browserOS.files', JSON.stringify(this.files()));
  }

  removeFile(name: string): void {
    const next = { ...this.files() };
    delete next[name];
    this.files.set(next);
    localStorage.setItem('browserOS.files', JSON.stringify(next));
  }

  applyTheme(theme: Theme): void {
    this.theme.set(theme);
    this.document.body.classList.remove('light', 'matrix');
    if (theme !== 'dark') this.document.body.classList.add(theme);
    localStorage.setItem('browserOS.theme', JSON.stringify(theme));
  }

  applyFont(size: string): void {
    this.fontSize.set(size);
    this.document.documentElement.style.setProperty('--font-size', `${size}px`);
    localStorage.setItem('browserOS.font', JSON.stringify(size));
  }

  private loadJson<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }
}

# BrowserOS Angular (Angular 20)

Dieses Repo wurde auf eine **Angular-20-Standalone-Architektur** migriert.

## Projektstruktur

- `src/app/core/` – zentrale Services/Modelle (Window-Manager, Desktop-State)
- `src/app/apps/` – Apps (`settings`, `memory`, `tic-tac-toe`, `tower-defense`, `shell`, `file-browser`, `browser`)
- `src/app/shared/` – wiederverwendbare UI-Bausteine (Window-Container, Taskbar-Widget, Dialog-/Kontextmenü-Shell)

Die alten Vanilla-Dateien wurden als Legacy-Artefakte abgelegt:

- `legacy/index.legacy.html`
- `legacy/app.legacy.js`
- `legacy/styles.legacy.css`

## Entwicklung

```bash
npm install
npm run start
```

Standardmäßig läuft die App unter `http://localhost:4200`.

## Production Build

```bash
npm run build
```

Build-Output: `dist/browseros-angular`

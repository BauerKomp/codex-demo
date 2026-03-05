# BrowserOS Demo

Ein kleines Betriebssystem-ähnliches Frontend, das komplett im Browser läuft.

## Features
- Terminal mit Befehlen (`help`, `ls`, `cat`, `touch`, `rm`, `open`, `theme` ...)
- Dateisystem auf Basis von `localStorage`
- Integrierter Browser (iframe)
- Einstellungen (Theme + Schriftgröße)
- 3 Spiele: Zahlenraten, Schere/Stein/Papier, Memory

## Start
```bash
python3 -m http.server 8000
```
Dann im Browser öffnen: `http://localhost:8000`

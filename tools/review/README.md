# Bearbeitbare Kunden-Vorschau

`editor-shell.html` legt eine Bearbeiten-Leiste über die Vorschau (claude.ai Artifact mit `db`-Capability).
Gespeicherte Textänderungen landen in der Artifact-Datenbank, Collection `edits`
(ein Dokument pro Element: `page`, `idx`, `origText`, `html`, `text`, `updatedAt`, `by`),
und werden bei der Freigabe in die Quelltexte (`src/views`, `src/data`) übernommen.

Aufbau des Bundles:

```bash
npm run build
node tools/preview-bundle.mjs <out> --standalone
# im <out>-Ordner: index.html → start.html umbenennen, href="index.html → href="start.html,
# dann tools/review/editor-shell.html als index.html dazulegen und alles veröffentlichen.
```

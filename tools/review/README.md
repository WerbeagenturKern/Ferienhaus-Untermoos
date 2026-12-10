# Bearbeitbare Kunden-Vorschau

`editor-shell.html` ist die Startseite (`index.html`) des Vorschau-Artifacts auf claude.ai.
Sie zeigt die Website in einem iframe und legt eine Bearbeiten-Leiste darüber:
Der Kunde kann Texte direkt auf der Seite ändern und speichern.

Gespeicherte Änderungen liegen in der Artifact-Datenbank, Collection `edits`,
ein Dokument pro geändertem Element (`page`, `pageTitle`, `idx`, `tag`, `origText`,
`html`, `text`, `updatedAt`, `by`). Ohne Schreibrecht bleiben Änderungen im Browser
des Kunden; er kann sie dann mit „Als Datei sichern“ als JSON-Datei exportieren.

Die Änderungen werden nicht automatisch übernommen: Sie müssen von Hand in die
Quelltexte (`src/views/*.astro`, `src/data/*.ts`) eingearbeitet werden.

## Bundle bauen und veröffentlichen

```sh
npm run build
node tools/preview-bundle.mjs <out> --standalone
```

Danach im Ordner `<out>`:

1. `index.html` in `start.html` umbenennen.
2. In allen HTML-Dateien `href="index.html` durch `href="start.html` ersetzen.
3. `tools/review/editor-shell.html` als `index.html` dazulegen.
4. Den ganzen Ordner als Artifact veröffentlichen (dieselbe URL, damit die
   gespeicherten Änderungen erhalten bleiben).

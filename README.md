# portfolio
repository for my portfolio and projects

## Struttura

- `site/` — versione pubblicabile del portfolio (sito statico, nessuna build). `index.html` è la home in inglese; i prototipi interattivi (`Proto*.dc.html`) si aprono dalla home e funzionano anche come pagine a sé.
- `portfolio-eng/` — sorgenti originali del canvas di Claude Design (`.dc.html` + `canvas.json`).
- `site/storybook/testy/` e `site/storybook/onetest/` — build statiche di Storybook (componenti di Testy e del prototipo OneTest), collegate dal caso studio Testy nella home.
- `netlify.toml` — dice a Netlify di pubblicare la cartella `site/`.

`site/support.js` è il runtime che rende le pagine `.dc.html` (include React, licenza MIT).

## Anteprima locale

```
cd site && python3 -m http.server 8000
```
poi apri http://localhost:8000

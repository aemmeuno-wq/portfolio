# OneTest · Components

Componenti React della piattaforma QA **OneTest**, ricostruiti dal prototipo del portfolio
(`site/ProtoOneTest.dc.html`) su base IBM Carbon, con Storybook.

## Avvio

```
cd onetest-components
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # sito statico in storybook-static/
```

## Contenuto

- `src/tokens.css` — token colore/spaziatura/tipografia, tema chiaro (g10) e scuro (g100) via `data-theme`
- `src/components.css` — stili dei componenti
- `src/components/index.jsx` — Button, StatusIndicator, Tag, InlineNotification, Toast, KpiTile/KpiRow,
  DataTable, SideNav, ProgressIndicator, Header, TextInput, Select, NumberInput, Toggle,
  ContentSwitcher, Checkbox/Radio, Modal
- `src/stories/` — stories per Foundations, Components e il pattern **Quality gate** interattivo

Addon: Essentials, Accessibility (axe), Themes (selettore chiaro/scuro nella toolbar).

Ricostruzione illustrativa: dati, nomi e numeri sono di esempio.

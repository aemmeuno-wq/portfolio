# OneTest · Components

React components for the **OneTest** QA platform, rebuilt from the portfolio prototype
(`site/ProtoOneTest.dc.html`) on IBM Carbon, documented in Storybook.

## Getting started

```
cd onetest-components
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
```

## Contents

- `src/tokens.css` — colour, spacing and type tokens; light (g10) and dark (g100) themes via `data-theme`
- `src/components.css` — component styles
- `src/components/index.jsx` — Button, StatusIndicator, Tag, InlineNotification, Toast, KpiTile/KpiRow,
  DataTable, SideNav, ProgressIndicator, Header, TextInput, Select, NumberInput, Toggle,
  ContentSwitcher, Checkbox/Radio, Modal
- `src/stories/` — stories for Foundations, Components and the interactive **Quality gate** pattern

Addons: Essentials, Accessibility (axe), Themes (light/dark switch in the toolbar).

Illustrative reconstruction: data, names and numbers are samples.

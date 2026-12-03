# OneTest · Components

React components for the **OneTest** QA platform, rebuilt from the portfolio prototype
(`site/ProtoOneTest.dc.html`) on the official IBM Carbon library (`@carbon/react` v11), documented in a Carbon-themed Storybook.

## Getting started

```
cd onetest-components
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # static site in storybook-static/
```

## Contents

- `src/components/index.jsx` — OneTest wrappers over Carbon: Button, StatusIndicator (Carbon IconIndicator), Tag,
  InlineNotification, Toast, KpiTile/KpiRow (Tile), DataTable, Header and SideNav (UI Shell), ProgressIndicator,
  TextInput/TextArea, Select, NumberInput, Toggle, ContentSwitcher, Checkbox, RadioGroup, Modal
- `src/ot.css` — the small OneTest layer (KPI row, row tones, page scaffolding), coloured only with Carbon tokens (`--cds-*`)
- `src/stories/` — Foundations (Carbon tokens), Components and the interactive **Quality gate** pattern
- `.storybook/preview.jsx` — wraps every story in Carbon `<Theme>`; toolbar switch between **g10** and **g100**
- `.storybook/manager.js` — Storybook interface themed in Carbon (IBM Plex, Blue 60, square corners, Gray 100 toolbar)

Addons: Essentials, Accessibility (axe).

Illustrative reconstruction: data, names and numbers are samples.

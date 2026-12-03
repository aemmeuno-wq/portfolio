import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

/* Storybook interface in IBM Carbon (g10): Plex type, Blue 60 interactive, square corners, Gray 100 toolbar. */
const carbon = create({
  base: 'light',
  brandTitle: '<span style="font-family:IBM Plex Sans,sans-serif;font-size:14px;letter-spacing:.16px;color:#161616">HCL <b style="font-weight:600">OneTest</b> · Carbon</span>',
  brandUrl: '#',
  brandTarget: '_self',

  fontBase: '"IBM Plex Sans", "Helvetica Neue", Arial, sans-serif',
  fontCode: '"IBM Plex Mono", Menlo, monospace',

  colorPrimary: '#0f62fe',
  colorSecondary: '#0f62fe',

  appBg: '#f4f4f4',
  appContentBg: '#ffffff',
  appPreviewBg: '#f4f4f4',
  appBorderColor: '#e0e0e0',
  appBorderRadius: 0,

  textColor: '#161616',
  textInverseColor: '#ffffff',
  textMutedColor: '#525252',

  barBg: '#161616',
  barTextColor: '#c6c6c6',
  barHoverColor: '#ffffff',
  barSelectedColor: '#ffffff',

  buttonBg: '#ffffff',
  buttonBorder: '#8d8d8d',
  booleanBg: '#e0e0e0',
  booleanSelectedBg: '#0f62fe',

  inputBg: '#ffffff',
  inputBorder: '#8d8d8d',
  inputTextColor: '#161616',
  inputBorderRadius: 0,
});

addons.setConfig({ theme: carbon, sidebar: { showRoots: true } });

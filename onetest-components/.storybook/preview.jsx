import React, { useEffect } from 'react';
import { Theme } from '@carbon/react';
import '@carbon/styles/css/styles.css';
import '../src/ot.css';

const CARBON = { light: 'g10', dark: 'g100' };

/** Wraps every story in the Carbon theme chosen in the toolbar (g10 light / g100 dark). */
function withCarbonTheme(Story, context) {
  const key = context.globals.theme === 'dark' ? 'dark' : 'light';
  const theme = CARBON[key];
  useEffect(() => {
    document.documentElement.setAttribute('data-carbon-theme', theme);
    document.body.style.background = key === 'dark' ? '#161616' : '#f4f4f4';
  }, [theme, key]);
  const full = context.parameters.layout === 'fullscreen';
  return (
    <Theme theme={theme} className={full ? 'ot-canvas ot-canvas--fullscreen' : 'ot-canvas'}>
      <Story />
    </Theme>
  );
}

/** @type { import('@storybook/react').Preview } */
const preview = {
  globalTypes: {
    theme: {
      description: 'Carbon theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          { value: 'light', title: 'Light (g10)' },
          { value: 'dark', title: 'Dark (g100)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i } },
    options: { storySort: { order: ['Intro', 'Foundations', 'Components', 'Patterns'] } },
  },
  decorators: [withCarbonTheme],
};
export default preview;

import React from 'react';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import '../src/tokens.css';
import '../src/components.css';

/** @type { import('@storybook/react').Preview } */
const preview = {
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { matchers: { color: /(background|color)$/i } },
    options: { storySort: { order: ['Intro', 'Foundations', 'Components', 'Patterns'] } },
  },
  decorators: [
    withThemeByDataAttribute({ themes: { light: 'light', dark: 'dark' }, defaultTheme: 'light', attributeName: 'data-theme' }),
    (Story) => (
      <div className="ot-root" style={{ padding: 24, minHeight: '100vh', margin: -16 }}>
        <Story />
      </div>
    ),
  ],
};
export default preview;

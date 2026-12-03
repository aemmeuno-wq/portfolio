import React from 'react';

export default { title: 'Foundations/Carbon tokens' };

const groups = {
  Background: ['--cds-background', '--cds-layer-01', '--cds-layer-02', '--cds-field-01', '--cds-layer-selected-01'],
  Text: ['--cds-text-primary', '--cds-text-secondary', '--cds-text-helper', '--cds-link-primary', '--cds-text-error'],
  Interactive: ['--cds-button-primary', '--cds-button-primary-hover', '--cds-button-secondary', '--cds-focus', '--cds-interactive'],
  Support: ['--cds-support-success', '--cds-support-warning', '--cds-support-error', '--cds-support-info'],
  'Notification backgrounds': ['--cds-notification-background-success', '--cds-notification-background-warning', '--cds-notification-background-error', '--cds-notification-background-info'],
  Tags: ['--cds-tag-background-red', '--cds-tag-background-green', '--cds-tag-background-blue', '--cds-tag-background-gray'],
};

const Swatch = ({ v }) => (
  <div style={{ background: 'var(--cds-layer-01)', border: '1px solid var(--cds-border-subtle-01)' }}>
    <div style={{ height: 56, background: `var(${v})`, borderBottom: '1px solid var(--cds-border-subtle-01)' }} />
    <code style={{ display: 'block', padding: 8, fontFamily: 'IBM Plex Mono, monospace', fontSize: 12 }}>{v}</code>
  </div>
);

export const Colors = () => (
  <div style={{ display: 'grid', gap: 32 }}>
    {Object.entries(groups).map(([g, list]) => (
      <section key={g}>
        <h2 style={{ fontWeight: 400, fontSize: 20, margin: '0 0 12px' }}>{g}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {list.map((v) => <Swatch key={v} v={v} />)}
        </div>
      </section>
    ))}
  </div>
);

const SPACING = [['01', '0.125rem', 2], ['02', '0.25rem', 4], ['03', '0.5rem', 8], ['04', '0.75rem', 12], ['05', '1rem', 16], ['06', '1.5rem', 24], ['07', '2rem', 32], ['08', '2.5rem', 40], ['09', '3rem', 48], ['10', '4rem', 64]];

export const Spacing = () => (
  <div style={{ display: 'grid', gap: 8 }}>
    {SPACING.map(([n, rem, px]) => (
      <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <code style={{ width: 200, fontFamily: 'IBM Plex Mono, monospace', fontSize: 12 }}>spacing-{n} · {rem} · {px}px</code>
        <div style={{ height: 16, width: px, background: 'var(--cds-interactive)' }} />
      </div>
    ))}
  </div>
);

const TYPE = [
  ['heading-05', 32, 40, 400, 0, 'Release v4.2.0'],
  ['heading-04', 28, 36, 400, 0, 'Quality gate'],
  ['heading-03', 20, 28, 400, 0, 'Quality gate criteria'],
  ['heading-02', 16, 24, 600, 0, 'Release decision'],
  ['heading-01', 14, 20, 600, 0.16, 'Suite name'],
  ['body-01', 14, 20, 400, 0.16, 'No response after 20 s from the 3DS authentication page.'],
  ['label-01', 12, 16, 400, 0.32, 'Visible to the whole QA team.'],
  ['code-02', 14, 20, 400, 0.32, 'TC-0055 · 860 ms'],
];

export const Typography = () => (
  <div style={{ display: 'grid', gap: 16 }}>
    {TYPE.map(([token, size, lh, w, ls, text]) => (
      <p key={token} style={{ margin: 0, fontSize: size, lineHeight: lh + 'px', fontWeight: w, letterSpacing: ls, fontFamily: token.startsWith('code') ? 'IBM Plex Mono, monospace' : undefined }}>
        <code style={{ display: 'inline-block', width: 220, fontFamily: 'IBM Plex Mono, monospace', fontSize: 12, fontWeight: 400, letterSpacing: 0, color: 'var(--cds-text-secondary)' }}>{token} · {size}/{lh}</code>
        {text}
      </p>
    ))}
  </div>
);

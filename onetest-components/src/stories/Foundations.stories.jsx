import React from 'react';

export default { title: 'Foundations/Tokens' };

const groups = {
  Background: ['--ot-bg', '--ot-layer', '--ot-layer-2', '--ot-field', '--ot-selected'],
  Text: ['--ot-text', '--ot-text-2', '--ot-text-3', '--ot-link'],
  Interactive: ['--ot-interactive', '--ot-interactive-hover', '--ot-secondary', '--ot-focus'],
  Support: ['--ot-success', '--ot-warning', '--ot-error', '--ot-success-bg', '--ot-warning-bg', '--ot-error-bg'],
  Tags: ['--ot-tag-red-bg', '--ot-tag-green-bg', '--ot-tag-blue-bg', '--ot-tag-gray-bg'],
};

export const Colors = () => (
  <div style={{ display: 'grid', gap: 32 }}>
    {Object.entries(groups).map(([g, list]) => (
      <section key={g}>
        <h3 style={{ fontWeight: 400, fontSize: 20, margin: '0 0 12px' }}>{g}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 12 }}>
          {list.map((v) => (
            <div key={v} style={{ background: 'var(--ot-layer)', border: '1px solid var(--ot-border)' }}>
              <div style={{ height: 56, background: `var(${v})`, borderBottom: '1px solid var(--ot-border)' }} />
              <code style={{ display: 'block', padding: 8, fontFamily: 'var(--ot-mono)', fontSize: 12 }}>{v}</code>
            </div>
          ))}
        </div>
      </section>
    ))}
  </div>
);

export const Spacing = () => (
  <div style={{ display: 'grid', gap: 8 }}>
    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
      <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <code style={{ width: 120, fontFamily: 'var(--ot-mono)', fontSize: 12 }}>--ot-space-{n}</code>
        <div style={{ height: 16, width: `var(--ot-space-${n})`, background: 'var(--ot-interactive)' }} />
      </div>
    ))}
  </div>
);

export const Typography = () => (
  <div style={{ display: 'grid', gap: 16 }}>
    <p style={{ margin: 0, fontSize: 28, lineHeight: '36px' }}>Heading 04 · 28/36 · Release v4.2.0</p>
    <p style={{ margin: 0, fontSize: 20, lineHeight: '28px' }}>Heading 03 · 20/28 · Quality gate criteria</p>
    <p style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Heading 01 · 14/18 semibold · Suite name</p>
    <p style={{ margin: 0, fontSize: 14 }}>Body 01 · 14/20 · No response after 20 s from the 3DS authentication page.</p>
    <p style={{ margin: 0, fontSize: 12, letterSpacing: 0.32 }}>Label 01 · 12/16 · Visible to the whole QA team.</p>
    <p style={{ margin: 0, fontFamily: 'var(--ot-mono)' }}>Code 02 · IBM Plex Mono · TC-0055 · 860 ms</p>
  </div>
);

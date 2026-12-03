import React, { useState } from 'react';
import { TextInput, Select, NumberInput, Toggle, ContentSwitcher, Checkbox } from '../components';

export default { title: 'Components/Forms' };

export const Text = {
  args: { label: 'Suite name', placeholder: 'For example Checkout · Regression', helper: '', error: '' },
  render: (a) => <div style={{ maxWidth: 400 }}><TextInput {...a} /></div>,
};
export const TextError = {
  ...Text,
  args: { ...Text.args, error: 'Enter a name for the suite.' },
};
export const TextArea = () => (
  <div style={{ maxWidth: 400 }}>
    <TextInput multiline label="Description (optional)" placeholder="What this suite is for" helper="Visible to the whole QA team." />
  </div>
);
export const Dropdown = () => (
  <div style={{ maxWidth: 400 }}>
    <Select label="Environment" options={['Staging · EU-West-01', 'Staging · US-East-02', 'Pre-prod · EU-West-01']} />
  </div>
);
export const Stepper = () => {
  const [v, setV] = useState(4);
  return <NumberInput label="Parallel agents" value={v} onChange={setV} />;
};
export const Switch = () => {
  const [on, setOn] = useState(true);
  return <Toggle label="Notify the QA Lead when done" checked={on} onChange={setOn} />;
};
export const Segmented = () => {
  const [v, setV] = useState('reg');
  return (
    <ContentSwitcher
      label="Test type"
      value={v}
      onChange={setV}
      options={[{ value: 'fun', label: 'Functional' }, { value: 'reg', label: 'Regression' }, { value: 'e2e', label: 'End to end' }]}
    />
  );
};
export const CheckboxesAndRadios = () => {
  const [c, setC] = useState({ a: true, b: false });
  const [r, setR] = useState('merge');
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="ot-label">Shared library · Checkout</legend>
        <Checkbox label="TC-0041 · Add to cart" checked={c.a} onChange={(v) => setC({ ...c, a: v })} />
        <Checkbox label="TC-0042 · Guest checkout" checked={c.b} onChange={(v) => setC({ ...c, b: v })} />
      </fieldset>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="ot-label">Trigger</legend>
        {[['merge', 'On every merge to main'], ['night', 'Nightly at 02:00'], ['manual', 'Manual only']].map(([k, l]) => (
          <Checkbox key={k} radio name="trigger" label={l} checked={r === k} onChange={() => setR(k)} />
        ))}
      </fieldset>
    </div>
  );
};

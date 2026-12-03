import React from 'react';
import { fn } from '@storybook/test';
import { Add, Download, Renew } from '@carbon/icons-react';
import { Button } from '../components';

export default {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Approve as QA Lead', kind: 'primary', size: 'lg', disabled: false, onClick: fn() },
  argTypes: {
    kind: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
  },
};

export const Primary = {};
export const Secondary = { args: { kind: 'secondary', children: 'Export report' } };
export const Tertiary = { args: { kind: 'tertiary', children: 'Rerun the test' } };
export const Ghost = { args: { kind: 'ghost', children: 'See results' } };
export const Danger = { args: { kind: 'danger', children: 'Delete suite' } };
export const Disabled = { args: { disabled: true } };

export const WithIcons = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
    <Button renderIcon={Add}>New suite</Button>
    <Button kind="secondary" renderIcon={Download}>Export report</Button>
    <Button kind="tertiary" renderIcon={Renew}>Rerun the test</Button>
  </div>
);

export const AllKinds = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
    <Button>New suite</Button>
    <Button kind="secondary">Export report</Button>
    <Button kind="tertiary">Rerun the test</Button>
    <Button kind="ghost">See results</Button>
    <Button kind="danger">Delete suite</Button>
    <Button disabled>Approve as QA Lead</Button>
  </div>
);

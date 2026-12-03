import React from 'react';
import { StatusIndicator, Tag, STATUS_LABELS } from '../components';

export default {
  title: 'Components/Status & Tag',
  component: StatusIndicator,
  args: { status: 'fail', lang: 'en' },
  argTypes: {
    status: { control: 'select', options: Object.keys(STATUS_LABELS.en) },
    lang: { control: 'inline-radio', options: ['en', 'it'] },
  },
};

export const Indicator = {};

export const AllStatuses = (args) => (
  <div style={{ display: 'grid', gap: 12 }}>
    {Object.keys(STATUS_LABELS.en).map((k) => <StatusIndicator key={k} status={k} lang={args.lang} />)}
  </div>
);

export const Tags = () => (
  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <Tag type="red">Blocked</Tag>
    <Tag type="blue">Ready for approval</Tag>
    <Tag type="green">Approved</Tag>
    <Tag type="gray">Staging · EU-West-01</Tag>
    <Tag type="purple">Regression</Tag>
    <Tag type="cool-gray">AGENT-3</Tag>
  </div>
);

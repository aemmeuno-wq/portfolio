import React, { useState } from 'react';
import { SideNav, ProgressIndicator, Header } from '../components';

export default { title: 'Components/Navigation' };

export const NAV = [
  { head: true, label: 'Release' },
  { id: 'overview', label: 'Release overview', icon: 'M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z' },
  { id: 'gate', label: 'Quality gate', icon: 'M8 1.5l5.5 2v4c0 3.2-2.3 5.6-5.5 7-3.2-1.4-5.5-3.8-5.5-7v-4zM5.5 8l1.8 1.8L10.8 6.3' },
  { head: true, label: 'Test types' },
  { id: 'manual', label: 'Manual', icon: 'M3 2h10v12H3zM5.5 5h5M5.5 8h5M5.5 11h3' },
  { id: 'auto', label: 'Automation', icon: 'M5 3l8 5-8 5z' },
  { id: 'perf', label: 'Performance', icon: 'M2 13l4-4 3 2 5-6M10 5h4v4' },
  { id: 'sec', label: 'Security', icon: 'M4 7V5a4 4 0 0 1 8 0v2M3 7h10v7H3z' },
  { id: 'api', label: 'API', icon: 'M5 4L1.5 8 5 12M11 4l3.5 4-3.5 4M9.5 3l-3 10' },
];

export const SideNavigation = () => {
  const [cur, setCur] = useState('gate');
  return <SideNav items={NAV} current={cur} onSelect={setCur} />;
};

export const Progress = {
  args: { current: 2 },
  argTypes: { current: { control: { type: 'range', min: 1, max: 4 } } },
  render: (args) => <ProgressIndicator steps={['Setup', 'Test cases', 'Schedule']} current={args.current} />,
};

export const ShellHeader = () => (
  <Header>
    <button type="button" className="ot-header__action" aria-label="Switch light or dark theme">
      <svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><circle cx="8" cy="8" r="5.5" /><path d="M8 2.5v11A5.5 5.5 0 0 0 8 2.5z" fill="currentColor" /></svg>
    </button>
  </Header>
);

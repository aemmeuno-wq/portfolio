import React, { useState } from 'react';
import { HeaderGlobalAction } from '@carbon/react';
import { Notification, UserAvatar, Switcher } from '@carbon/icons-react';
import { SideNav, ProgressIndicator, Header } from '../components';
import { NAV } from './data';

export default { title: 'Components/Navigation' };

export const SideNavigation = () => {
  const [cur, setCur] = useState('gate');
  return (
    <div style={{ height: 480, display: 'flex' }}>
      <SideNav items={NAV} current={cur} onSelect={setCur} />
    </div>
  );
};

export const Progress = {
  args: { current: 2 },
  argTypes: { current: { control: { type: 'range', min: 1, max: 4 } } },
  render: (args) => <ProgressIndicator steps={['Setup', 'Test cases', 'Schedule']} current={args.current} />,
};

export const ShellHeader = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <Header>
      <HeaderGlobalAction aria-label="Notifications"><Notification size={20} /></HeaderGlobalAction>
      <HeaderGlobalAction aria-label="Account"><UserAvatar size={20} /></HeaderGlobalAction>
      <HeaderGlobalAction aria-label="All products" tooltipAlignment="end"><Switcher size={20} /></HeaderGlobalAction>
    </Header>
  ),
};

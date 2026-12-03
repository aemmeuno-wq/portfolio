import { Dashboard, Security, Document, Play, Analytics, Locked, Api } from '@carbon/icons-react';

export const NAV = [
  { head: true, label: 'Release' },
  { id: 'overview', label: 'Release overview', icon: Dashboard },
  { id: 'gate', label: 'Quality gate', icon: Security },
  { head: true, label: 'Test types' },
  { id: 'manual', label: 'Manual', icon: Document },
  { id: 'auto', label: 'Automation', icon: Play },
  { id: 'perf', label: 'Performance', icon: Analytics },
  { id: 'sec', label: 'Security', icon: Locked },
  { id: 'api', label: 'API', icon: Api },
];

import React, { useState } from 'react';
import { InlineNotification, Toast, Button } from '../components';

export default { title: 'Components/Notifications' };

export const InlineError = () => (
  <InlineNotification kind="error" title="1 blocking criterion not met.">
    The release stays on hold until the 3DS Payments suite passes.
  </InlineNotification>
);
export const InlineSuccess = () => (
  <InlineNotification kind="success" title="All blocking criteria are met.">Only the QA Lead approval is missing.</InlineNotification>
);
export const InlineWarning = () => (
  <InlineNotification kind="warning" title="p95 response time 860 ms">Above the 800 ms threshold. Non-blocking.</InlineNotification>
);
export const InlineInfo = () => (
  <InlineNotification kind="info" title="New suite queued">First run on the next merge to main.</InlineNotification>
);

export const ToastMessage = () => {
  const [open, setOpen] = useState(true);
  return open ? (
    <Toast title="Defect DEF-1042 created" onClose={() => setOpen(false)}>Log, screenshot and trace attached.</Toast>
  ) : (
    <Button kind="tertiary" onClick={() => setOpen(true)}>Show toast</Button>
  );
};

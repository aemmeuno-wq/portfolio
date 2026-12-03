import React, { useState } from 'react';
import { Stack } from '@carbon/react';
import { Modal, Button, TextInput, RadioGroup } from '../components';

export default { title: 'Components/Modal', parameters: { layout: 'fullscreen' } };

export const ApproveRelease = () => {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ padding: 32 }}>
      <Button onClick={() => setOpen(true)}>Approve as QA Lead</Button>
      <Modal open={open} kicker="Release v4.2.0" title="Approve the release?" primaryLabel="Approve" onPrimary={() => setOpen(false)} onClose={() => setOpen(false)}>
        The gate is met. One non-blocking warning remains: p95 response time is 860 ms, above the 800 ms threshold. Approving hands the release to the Release manager.
      </Modal>
    </div>
  );
};

export const NewDefect = () => {
  const [open, setOpen] = useState(true);
  const [sev, setSev] = useState('high');
  return (
    <div style={{ padding: 32 }}>
      <Button kind="tertiary" onClick={() => setOpen(true)}>Open defect</Button>
      <Modal open={open} size="md" kicker="TC-0055 · 3DS Payments" title="New defect" primaryLabel="Create defect" onPrimary={() => setOpen(false)} onClose={() => setOpen(false)}>
        <Stack gap={6}>
          <TextInput label="Title" defaultValue="Timeout on 3DS authentication" data-modal-primary-focus />
          <RadioGroup legend="Severity" name="severity" orientation="horizontal" value={sev} onChange={setSev}
            options={[{ value: 'high', label: 'High' }, { value: 'med', label: 'Medium' }, { value: 'low', label: 'Low' }]} />
        </Stack>
      </Modal>
    </div>
  );
};

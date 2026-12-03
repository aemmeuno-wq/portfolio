import React, { useState } from 'react';
import { Header, SideNav, DataTable, StatusIndicator, Tag, InlineNotification, Button, Modal, Toast, KpiRow } from '../components';
import { NAV } from './Navigation.stories';

export default { title: 'Patterns/Quality gate', parameters: { layout: 'fullscreen' } };

export const ReleaseDecision = () => {
  const [fixed, setFixed] = useState(false);
  const [approved, setApproved] = useState(false);
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(null);
  const state = approved ? 'approved' : fixed ? 'ready' : 'blocked';
  const rows = [
    { id: 1, name: 'Blocking suites passed', th: 'All', v: fixed ? '11 / 11' : '10 / 11', k: fixed ? 'met' : 'notmet' },
    { id: 2, name: 'Code coverage', th: '≥ 85%', v: '87%', k: 'met' },
    { id: 3, name: 'Critical vulnerabilities', th: '0', v: '0', k: 'met' },
    { id: 4, name: 'p95 response time', th: '≤ 800 ms', v: '860 ms', k: 'warn' },
    { id: 5, name: 'Manual tests completed', th: '100%', v: '340 / 340', k: 'met' },
    { id: 6, name: 'QA Lead approval', th: 'Required', v: approved ? 'A. Donati' : '—', k: approved ? 'approved' : 'wait' },
  ].map((r) => ({ ...r, tone: r.k === 'notmet' ? 'error' : undefined }));
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <div style={{ display: 'flex', flex: 1 }}>
        <SideNav items={NAV} current="gate" />
        <main style={{ flex: 1, padding: 32, display: 'grid', gap: 24, alignContent: 'start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <h1 style={{ margin: 0, fontWeight: 400, fontSize: 28 }}>Release v4.2.0 · Quality gate</h1>
            <Tag type={state === 'blocked' ? 'red' : state === 'approved' ? 'green' : 'blue'}>
              {state === 'blocked' ? 'Blocked' : state === 'approved' ? 'Approved' : 'Ready for approval'}
            </Tag>
          </div>
          {state === 'blocked' ? (
            <InlineNotification kind="error" title="1 blocking criterion not met.">The release stays on hold until the 3DS Payments suite passes.</InlineNotification>
          ) : (
            <InlineNotification kind="success" title={approved ? 'Release approved.' : 'All blocking criteria are met.'}>
              {approved ? 'The Release manager has received the publish request.' : 'Only the QA Lead approval is missing.'}
            </InlineNotification>
          )}
          <KpiRow items={[
            { label: 'Met', value: String(3 + (fixed ? 1 : 0) + (approved ? 1 : 0)) },
            { label: 'Warnings', value: '1' },
            { label: 'Not met', value: fixed ? '0' : '1', danger: !fixed },
            { label: 'Pending', value: approved ? '0' : '1' },
          ]} />
          <DataTable
            title="Quality gate criteria"
            rows={rows}
            columns={[
              { key: 'name', header: 'Criterion' },
              { key: 'th', header: 'Threshold', numeric: true },
              { key: 'v', header: 'Value', numeric: true },
              { key: 'k', header: 'Result', render: (r) => <StatusIndicator status={r.k} /> },
            ]}
          />
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            {!fixed && <Button kind="tertiary" onClick={() => { setFixed(true); setToast('TC-0055 passed. Quality gate updated.'); }}>Rerun 3DS Payments</Button>}
            <Button disabled={state !== 'ready'} onClick={() => setModal(true)}>{approved ? 'Release approved' : 'Approve as QA Lead'}</Button>
            <span className="ot-helper">
              {state === 'blocked' ? 'Available once every blocking criterion is met.' : state === 'ready' ? 'The p95 warning does not block the release.' : 'Approved by A. Donati.'}
            </span>
          </div>
        </main>
      </div>
      <Modal open={modal} kicker="Release v4.2.0" title="Approve the release?" primaryLabel="Approve"
        onPrimary={() => { setApproved(true); setModal(false); setToast('Release v4.2.0 approved as QA Lead.'); }} onClose={() => setModal(false)}>
        The gate is met. One non-blocking warning remains: p95 response time is 860 ms, above the 800 ms threshold.
      </Modal>
      {toast && <div style={{ position: 'fixed', right: 24, bottom: 24 }}><Toast onClose={() => setToast(null)}>{toast}</Toast></div>}
    </div>
  );
};

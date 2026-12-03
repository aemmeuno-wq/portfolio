import React, { useState } from 'react';
import { DataTable, KpiRow, StatusIndicator, Button } from '../components';

export default { title: 'Components/Data display' };

const suites = [
  { id: 1, name: 'Manual tests', tests: '340', time: '2h 14m', st: 'pass' },
  { id: 2, name: 'Functional automation', tests: '1,204', time: '38m', st: 'pass' },
  { id: 3, name: 'Performance', tests: '12', time: '1h 02m', st: 'warn' },
  { id: 4, name: 'Security scan', tests: '88', time: '22m', st: 'pass' },
  { id: 5, name: '3DS Payments', tests: '46', time: '9m', st: 'fail', tone: 'error', open: true },
  { id: 6, name: 'Checkout · Regression', tests: '3', time: '—', st: 'queued', tone: 'new' },
];

export const Kpis = () => (
  <KpiRow
    items={[
      { label: 'Suites passed', value: '8 / 11' },
      { label: 'Warnings', value: '2' },
      { label: 'Blocking', value: '1', danger: true },
      { label: 'Coverage', value: '87%' },
    ]}
  />
);

export const SuitesTable = () => (
  <DataTable
    title="Release suites"
    description="Release v4.2.0 · Staging · EU-West-01"
    rows={suites}
    columns={[
      { key: 'name', header: 'Suite' },
      { key: 'tests', header: 'Test cases', numeric: true },
      { key: 'time', header: 'Duration', numeric: true },
      { key: 'st', header: 'Status', render: (r) => <StatusIndicator status={r.st} /> },
      { key: 'act', header: <span className="cds--visually-hidden">Actions</span>, render: (r) => (r.open ? <Button kind="ghost" size="sm">See results</Button> : null) },
    ]}
  />
);

export const SelectableRows = () => {
  const [sel, setSel] = useState('TC-0055');
  const cases = [
    { id: 'TC-0050', name: 'Open payment', time: '6 s', st: 'pass' },
    { id: 'TC-0051', name: 'Visa card 3DS v2', time: '14 s', st: 'pass' },
    { id: 'TC-0055', name: '3DS challenge authentication', time: '22 s', st: 'fail' },
    { id: 'TC-0057', name: 'Bank decline', time: '9 s', st: 'pass' },
  ].map((c) => ({ ...c, selected: c.id === sel, tone: c.st === 'fail' && c.id !== sel ? 'error' : undefined }));
  return (
    <DataTable
      title="3DS Payments · run 128"
      rows={cases}
      onRowSelect={(r) => setSel(r.id)}
      columns={[
        { key: 'id', header: 'ID', numeric: true, render: (r) => <button type="button" className="ot-link-btn" onClick={() => setSel(r.id)} aria-pressed={r.selected}>{r.id}</button> },
        { key: 'name', header: 'Test case' },
        { key: 'time', header: 'Time', numeric: true },
        { key: 'st', header: 'Status', render: (r) => <StatusIndicator status={r.st} /> },
      ]}
    />
  );
};

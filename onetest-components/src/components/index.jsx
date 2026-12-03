/*
 * OneTest components, built on IBM Carbon (@carbon/react v11).
 * Each export is a thin OneTest wrapper: Carbon does the rendering, accessibility and theming;
 * the wrapper fixes OneTest defaults, sample-friendly props and the QA status vocabulary.
 */
import React from 'react';
import {
  Button as CdsButton,
  Tag as CdsTag,
  InlineNotification as CdsInlineNotification,
  ToastNotification,
  Tile,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  Header as CdsHeader,
  HeaderName,
  HeaderGlobalBar,
  SideNav as CdsSideNav,
  SideNavItems,
  SideNavLink,
  ProgressIndicator as CdsProgressIndicator,
  ProgressStep,
  TextInput as CdsTextInput,
  TextArea,
  Select as CdsSelect,
  SelectItem,
  NumberInput as CdsNumberInput,
  Toggle as CdsToggle,
  ContentSwitcher as CdsContentSwitcher,
  Switch,
  Checkbox as CdsCheckbox,
  RadioButtonGroup,
  RadioButton,
  Modal as CdsModal,
  unstable__IconIndicator as IconIndicator,
} from '@carbon/react';
import '@carbon/styles/css/styles.css';
import '../ot.css';

let uid = 0;
const useId = (prefix) => {
  const ref = React.useRef();
  if (!ref.current) ref.current = `${prefix}-${++uid}`;
  return ref.current;
};

/* ---------- Actions ---------- */

/** Carbon Button. kind: primary | secondary | tertiary | ghost | danger. */
export function Button({ kind = 'primary', size = 'lg', children, ...rest }) {
  return (
    <CdsButton kind={kind} size={size} {...rest}>
      {children}
    </CdsButton>
  );
}

/* ---------- Status ---------- */

/** OneTest QA status -> Carbon IconIndicator kind (icon + colour + text, never colour alone). */
export const STATUS_KINDS = {
  pass: 'succeeded',
  met: 'succeeded',
  approved: 'succeeded',
  fail: 'failed',
  notmet: 'failed',
  warn: 'caution-minor',
  wait: 'pending',
  queued: 'not-started',
  running: 'in-progress',
};

export const STATUS_LABELS = {
  en: { pass: 'Passed', warn: 'Warning', fail: 'Failed', notmet: 'Not met', wait: 'Pending', queued: 'Queued', running: 'Running', approved: 'Approved', met: 'Met' },
  it: { pass: 'Superato', warn: 'Avviso', fail: 'Fallito', notmet: 'Non superato', wait: 'In attesa', queued: 'In coda', running: 'In esecuzione', approved: 'Approvato', met: 'Superato' },
};

export function StatusIndicator({ status = 'pass', label, lang = 'en' }) {
  return <IconIndicator kind={STATUS_KINDS[status]} label={label ?? STATUS_LABELS[lang][status]} size={16} />;
}

/** Carbon Tag. type: red | green | blue | gray | ... */
export function Tag({ type = 'gray', size = 'md', children }) {
  return (
    <CdsTag type={type} size={size}>
      {children}
    </CdsTag>
  );
}

/* ---------- Notifications ---------- */

export function InlineNotification({ kind = 'error', title, children, lowContrast = true }) {
  return <CdsInlineNotification kind={kind} title={title} subtitle={children} lowContrast={lowContrast} hideCloseButton />;
}

export function Toast({ kind = 'success', title, children, onClose, timeout = 0 }) {
  return (
    <ToastNotification
      kind={kind}
      title={title ?? children}
      subtitle={title ? children : undefined}
      onCloseButtonClick={onClose}
      timeout={timeout}
      role="status"
    />
  );
}

/* ---------- Data display ---------- */

export function KpiTile({ label, value, danger = false }) {
  return (
    <Tile className="ot-kpi">
      <p className="ot-kpi__label">{label}</p>
      <p className={danger ? 'ot-kpi__value ot-kpi__value--danger' : 'ot-kpi__value'}>{value}</p>
    </Tile>
  );
}

export function KpiRow({ items }) {
  return (
    <div className="ot-kpi-row">
      {items.map((k) => (
        <KpiTile key={k.label} {...k} />
      ))}
    </div>
  );
}

/**
 * Carbon data table (static primitives).
 * columns: [{ key, header, numeric, render }]; rows may carry tone ('error' | 'new') and selected.
 * The title is a real heading (titleAs, default h2) so page heading order stays valid.
 */
export function DataTable({ title, titleAs: TitleTag = 'h2', description, columns, rows, getRowKey = (r, i) => r.id ?? i, onRowSelect, size = 'lg' }) {
  return (
    <TableContainer>
      {title && (
        <div className="cds--data-table-header">
          <TitleTag className="cds--data-table-header__title">{title}</TitleTag>
          {description && <p className="cds--data-table-header__description">{description}</p>}
        </div>
      )}
      <Table size={size} useZebraStyles={false}>
        <TableHead>
          <TableRow>
            {columns.map((c) => (
              <TableHeader key={c.key}>{c.header}</TableHeader>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r, i) => (
            <TableRow
              key={getRowKey(r, i)}
              isSelected={!!r.selected}
              aria-selected={onRowSelect ? (r.selected ? 'true' : 'false') : undefined}
              className={r.tone ? `ot-row--${r.tone}` : undefined}
              onClick={onRowSelect ? () => onRowSelect(r) : undefined}
            >
              {columns.map((c) => (
                <TableCell key={c.key} className={c.numeric ? 'ot-num' : undefined}>
                  {c.render ? c.render(r) : r[c.key]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

/* ---------- Navigation ---------- */

/** Carbon UI shell header (rendered in-flow, not fixed, so it can sit inside a story). */
export function Header({ prefix = 'HCL', product = 'OneTest', label = 'OneTest', children }) {
  return (
    <CdsHeader aria-label={label} className="ot-shell-header">
      <HeaderName href="#" prefix={prefix} onClick={(e) => e.preventDefault()}>
        {product}
      </HeaderName>
      {children && <HeaderGlobalBar>{children}</HeaderGlobalBar>}
    </CdsHeader>
  );
}

/** Carbon UI shell side nav. items: [{ head: true, label } | { id, label, icon: CarbonIconComponent }] */
export function SideNav({ items, current, onSelect, label = 'OneTest modules' }) {
  return (
    <CdsSideNav aria-label={label} expanded isFixedNav isChildOfHeader={false} className="ot-shell-sidenav">
      <SideNavItems>
        {items.map((it, i) =>
          it.head ? (
            <li key={'h' + i} className="ot-sidenav-head">
              {it.label}
            </li>
          ) : (
            <SideNavLink
              key={it.id}
              href="#"
              renderIcon={it.icon}
              isActive={it.id === current}
              aria-current={it.id === current ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onSelect && onSelect(it.id);
              }}
            >
              {it.label}
            </SideNavLink>
          )
        )}
      </SideNavItems>
    </CdsSideNav>
  );
}

/** Carbon progress indicator. current is 1-based. */
export function ProgressIndicator({ steps, current = 1, spaceEqually = true }) {
  return (
    <CdsProgressIndicator currentIndex={current - 1} spaceEqually={spaceEqually}>
      {steps.map((s) => (
        <ProgressStep key={s} label={s} />
      ))}
    </CdsProgressIndicator>
  );
}

/* ---------- Forms ---------- */

export function TextInput({ label, helper, error, multiline = false, id, ...rest }) {
  const autoId = useId('ot-in');
  const fieldId = id ?? autoId;
  const props = {
    id: fieldId,
    labelText: label,
    helperText: helper || undefined,
    invalid: !!error,
    invalidText: error || undefined,
    // Carbon links the error with aria-errormessage only; also describe the field by it so it is announced.
    'aria-describedby': error ? `${fieldId}-error-msg` : undefined,
    ...rest,
  };
  return multiline ? <TextArea {...props} rows={3} /> : <CdsTextInput {...props} />;
}

export function Select({ label, options, id, ...rest }) {
  const autoId = useId('ot-sel');
  return (
    <CdsSelect id={id ?? autoId} labelText={label} {...rest}>
      {options.map((o) => (
        <SelectItem key={o} value={o} text={o} />
      ))}
    </CdsSelect>
  );
}

export function NumberInput({ label, value, min = 1, max = 8, onChange, helper, id }) {
  const autoId = useId('ot-num');
  return (
    <CdsNumberInput
      id={id ?? autoId}
      label={label}
      helperText={helper}
      value={value}
      min={min}
      max={max}
      step={1}
      onChange={(_e, state) => onChange && onChange(Number(state?.value ?? value))}
    />
  );
}

export function Toggle({ label, checked, onChange, onText = 'On', offText = 'Off', id }) {
  const autoId = useId('ot-tog');
  return <CdsToggle id={id ?? autoId} labelText={label} labelA={offText} labelB={onText} toggled={checked} onToggle={(v) => onChange(v)} />;
}

/** Carbon content switcher. options: [{ value, label }] */
export function ContentSwitcher({ options, value, onChange, size = 'md' }) {
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <CdsContentSwitcher selectedIndex={index} size={size} onChange={({ index: i }) => onChange(options[i].value)}>
      {options.map((o) => (
        <Switch key={o.value} name={o.value} text={o.label} />
      ))}
    </CdsContentSwitcher>
  );
}

export function Checkbox({ label, checked, onChange, id }) {
  const autoId = useId('ot-cb');
  return <CdsCheckbox id={id ?? autoId} labelText={label} checked={checked} onChange={(_e, { checked: c }) => onChange(c)} />;
}

/** Carbon radio group. options: [{ value, label }] */
export function RadioGroup({ legend, name, options, value, onChange, orientation = 'vertical' }) {
  return (
    <RadioButtonGroup legendText={legend} name={name} valueSelected={value} onChange={(v) => onChange(v)} orientation={orientation}>
      {options.map((o) => (
        <RadioButton key={o.value} id={`${name}-${o.value}`} labelText={o.label} value={o.value} />
      ))}
    </RadioButtonGroup>
  );
}

/* ---------- Dialogs ---------- */

/** Carbon modal: focus trap, Esc to close and focus return come from Carbon. */
export function Modal({ open, kicker, title, children, primaryLabel, secondaryLabel = 'Cancel', danger = false, onPrimary, onClose, size = 'sm' }) {
  return (
    <CdsModal
      open={open}
      size={size}
      modalLabel={kicker}
      modalHeading={title}
      primaryButtonText={primaryLabel}
      secondaryButtonText={secondaryLabel}
      danger={danger}
      onRequestSubmit={onPrimary}
      onRequestClose={onClose}
      onSecondarySubmit={onClose}
      preventCloseOnClickOutside={false}
    >
      {typeof children === 'string' ? <p>{children}</p> : children}
    </CdsModal>
  );
}

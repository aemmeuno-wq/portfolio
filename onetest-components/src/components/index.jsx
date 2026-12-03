import React, { useEffect, useRef } from 'react';
import '../tokens.css';
import '../components.css';

const cx = (...a) => a.filter(Boolean).join(' ');

/* Button — Carbon button kinds used in OneTest */
export function Button({ kind = 'primary', size = 'lg', disabled = false, icon, iconOnly = false, children, className, onClick, ...rest }) {
  return (
    <button
      type="button"
      className={cx('ot-btn', `ot-btn--${kind}`, size !== 'lg' && `ot-btn--${size}`, iconOnly && 'ot-btn--icon-only', className)}
      aria-disabled={disabled ? 'true' : undefined}
      onClick={disabled ? undefined : onClick}
      {...rest}
    >
      {iconOnly ? <span className="ot-visually-hidden">{children}</span> : children}
      {icon}
    </button>
  );
}

/* StatusIndicator — shape + colour + text, never colour alone (WCAG 1.4.1) */
export const STATUS_LABELS = {
  it: { pass: 'Superato', warn: 'Avviso', fail: 'Fallito', notmet: 'Non superato', wait: 'In attesa', queued: 'In coda', running: 'In esecuzione', approved: 'Approvato', met: 'Superato' },
  en: { pass: 'Passed', warn: 'Warning', fail: 'Failed', notmet: 'Not met', wait: 'Pending', queued: 'Queued', running: 'Running', approved: 'Approved', met: 'Met' },
};
export function StatusIndicator({ status = 'pass', label, lang = 'en' }) {
  return (
    <span className={cx('ot-status', `ot-status--${status}`)} role={status === 'running' ? 'status' : undefined}>
      <span className="ot-status__shape" aria-hidden="true" />
      {label ?? STATUS_LABELS[lang][status]}
    </span>
  );
}

export function Tag({ type = 'gray', children }) {
  return <span className={cx('ot-tag', `ot-tag--${type}`)}>{children}</span>;
}

export function InlineNotification({ kind = 'error', title, children }) {
  const icon = { error: '!', success: '✓', warning: '!' }[kind];
  return (
    <div className={cx('ot-notif', `ot-notif--${kind}`)} role={kind === 'error' ? 'alert' : 'status'}>
      <span className="ot-notif__icon" aria-hidden="true">{icon}</span>
      <div>
        {title && <p className="ot-notif__title">{title}</p>}
        {children && <p className="ot-notif__body">{children}</p>}
      </div>
    </div>
  );
}

export function Toast({ children, onClose, closeLabel = 'Close' }) {
  return (
    <div className="ot-toast" role="status" aria-live="polite">
      <p className="ot-toast__msg">{children}</p>
      {onClose && (
        <button type="button" className="ot-toast__close" onClick={onClose} aria-label={closeLabel}>×</button>
      )}
    </div>
  );
}

export function KpiTile({ label, value, danger = false }) {
  return (
    <div className={cx('ot-kpi', danger && 'ot-kpi--danger')}>
      <p className="ot-kpi__label">{label}</p>
      <p className="ot-kpi__value">{value}</p>
    </div>
  );
}
export function KpiRow({ items }) {
  return <div className="ot-kpi-row">{items.map((k) => <KpiTile key={k.label} {...k} />)}</div>;
}

/* DataTable — columns: [{ key, header, numeric, render }] ; rows may carry tone ('error'|'new') and selected */
export function DataTable({ title, titleAs: TitleTag = 'h2', columns, rows, getRowKey = (r, i) => r.id ?? i, onRowSelect }) {
  return (
    <div className="ot-table-wrap">
      {title && <TitleTag className="ot-table-title">{title}</TitleTag>}
      <table className="ot-table">
        <thead>
          <tr>{columns.map((c) => <th key={c.key} scope="col">{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={getRowKey(r, i)}
              data-tone={r.tone}
              aria-selected={onRowSelect ? (r.selected ? 'true' : 'false') : undefined}
              onClick={onRowSelect ? () => onRowSelect(r) : undefined}
            >
              {columns.map((c) => (
                <td key={c.key} className={c.numeric ? 'ot-num' : undefined}>{c.render ? c.render(r) : r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* SideNav — items: [{ head:true, label } | { id, label, icon (svg path) }] */
export function SideNav({ items, current, onSelect, label = 'OneTest modules' }) {
  return (
    <nav className="ot-sidenav" aria-label={label}>
      {items.map((it, i) =>
        it.head ? (
          <span key={'h' + i} className="ot-sidenav__head">{it.label}</span>
        ) : (
          <button
            key={it.id}
            type="button"
            className="ot-sidenav__item"
            aria-current={it.id === current ? 'page' : undefined}
            onClick={() => onSelect && onSelect(it.id)}
          >
            {it.icon && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={it.icon} />
              </svg>
            )}
            {it.label}
          </button>
        )
      )}
    </nav>
  );
}

export function ProgressIndicator({ steps, current = 1, label = 'Progress' }) {
  return (
    <ol className="ot-progress" aria-label={label}>
      {steps.map((s, i) => {
        const k = i + 1;
        const state = k < current ? 'complete' : k === current ? 'current' : 'incomplete';
        return (
          <li key={s} className="ot-progress__step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="ot-progress__dot" aria-hidden="true">{state === 'complete' ? '✓' : ''}</span>
            <span className="ot-progress__label">{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

let uid = 0;
const useId = (p) => {
  const r = useRef();
  if (!r.current) r.current = `${p}-${++uid}`;
  return r.current;
};

export function TextInput({ label, helper, error, multiline = false, ...rest }) {
  const id = useId('ot-in');
  const msg = id + '-msg';
  const Tag = multiline ? 'textarea' : 'input';
  return (
    <div className="ot-field">
      <label className="ot-label" htmlFor={id}>{label}</label>
      <Tag
        id={id}
        className={cx('ot-input', multiline && 'ot-textarea')}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error || helper ? msg : undefined}
        {...rest}
      />
      {error ? <span id={msg} className="ot-error-text">{error}</span> : helper ? <span id={msg} className="ot-helper">{helper}</span> : null}
    </div>
  );
}

export function Select({ label, options, ...rest }) {
  const id = useId('ot-sel');
  return (
    <div className="ot-field">
      <label className="ot-label" htmlFor={id}>{label}</label>
      <select id={id} className="ot-select" {...rest}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

export function NumberInput({ label, value, min = 1, max = 8, onChange, decLabel = 'Decrease', incLabel = 'Increase' }) {
  const id = useId('ot-num');
  return (
    <div className="ot-field">
      <span className="ot-label" id={id}>{label}</span>
      <div className="ot-number" role="group" aria-labelledby={id}>
        <button type="button" className="ot-number__btn" aria-label={decLabel} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <output className="ot-number__value" aria-live="polite">{value}</output>
        <button type="button" className="ot-number__btn" aria-label={incLabel} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
    </div>
  );
}

export function Toggle({ label, checked, onChange, onText = 'On', offText = 'Off' }) {
  return (
    <button type="button" role="switch" aria-checked={checked ? 'true' : 'false'} className="ot-toggle" onClick={() => onChange(!checked)}>
      <span className="ot-toggle__track" aria-hidden="true"><span className="ot-toggle__knob" /></span>
      <span>{label}</span>
      <span className="ot-helper" aria-hidden="true">{checked ? onText : offText}</span>
    </button>
  );
}

export function ContentSwitcher({ label, options, value, onChange }) {
  return (
    <div className="ot-switcher" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value ? 'true' : 'false'} className="ot-switcher__btn" onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Checkbox({ label, checked, onChange, radio = false, name }) {
  return (
    <label className={cx('ot-check', radio && 'ot-check--radio')}>
      <input type={radio ? 'radio' : 'checkbox'} name={name} checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="ot-check__box" aria-hidden="true">{!radio && checked ? '✓' : ''}</span>
      <span>{label}</span>
    </label>
  );
}

/* Modal — focus moves in on open, Esc closes, focus returns to the opener */
export function Modal({ open, kicker, title, children, primaryLabel, secondaryLabel = 'Cancel', danger = false, onPrimary, onClose, closeLabel = 'Close' }) {
  const ref = useRef(null);
  const titleId = useId('ot-modal');
  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const node = ref.current;
    node?.querySelector('button, input, select, textarea')?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'Tab' && node) {
        const f = node.querySelectorAll('button, input, select, textarea, [href]');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); opener?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="ot-modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose?.()}>
      <div ref={ref} className="ot-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className="ot-modal__header">
          {kicker && <p className="ot-modal__kicker">{kicker}</p>}
          <h2 id={titleId} className="ot-modal__title">{title}</h2>
          <button type="button" className="ot-modal__close" aria-label={closeLabel} onClick={onClose}>×</button>
        </div>
        <div className="ot-modal__body">{children}</div>
        <div className="ot-modal__footer">
          <Button kind="secondary" onClick={onClose}>{secondaryLabel}</Button>
          <Button kind={danger ? 'danger' : 'primary'} onClick={onPrimary}>{primaryLabel}</Button>
        </div>
      </div>
    </div>
  );
}

export function Header({ product = 'OneTest', prefix = 'HCL', children }) {
  return (
    <header className="ot-header">
      <span className="ot-header__name">{prefix} <strong>{product}</strong></span>
      <span className="ot-header__spacer" />
      {children}
    </header>
  );
}

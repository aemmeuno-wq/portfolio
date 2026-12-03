import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{r}from"./index-B0WjJBI_.js";import"./ot-nnQNizOW.js";import{H as y,N as f}from"./data-CKXB7MGm.js";import{H as x,e as A,g as N,h as R,I as p,K as T,D as j,S as _,B as c,M as S,T as w}from"./index-7svELAbF.js";import{R as C}from"./bucket-16-SOSOy8sj.js";import"./_commonjsHelpers-CqkleIqs.js";import"./bucket-6-DWIaj0EZ.js";import"./index-B453ruxQ.js";import"./index-Dif16jpf.js";const G={title:"Patterns/Quality gate",parameters:{layout:"fullscreen"}},o=()=>{const[s,h]=r.useState(!1),[a,k]=r.useState(!1),[g,l]=r.useState(!1),[d,n]=r.useState(null),t=a?"approved":s?"ready":"blocked",b=[{id:1,name:"Blocking suites passed",th:"All",v:s?"11 / 11":"10 / 11",k:s?"met":"notmet"},{id:2,name:"Code coverage",th:"≥ 85%",v:"87%",k:"met"},{id:3,name:"Critical vulnerabilities",th:"0",v:"0",k:"met"},{id:4,name:"p95 response time",th:"≤ 800 ms",v:"860 ms",k:"warn"},{id:5,name:"Manual tests completed",th:"100%",v:"340 / 340",k:"met"},{id:6,name:"QA Lead approval",th:"Required",v:a?"A. Donati":"—",k:a?"approved":"wait"}].map(i=>({...i,tone:i.k==="notmet"?"error":void 0}));return e.jsxs("div",{className:"ot-page",children:[e.jsx(x,{children:e.jsx(y,{"aria-label":"Notifications",children:e.jsx(A,{size:20})})}),e.jsxs("div",{className:"ot-page__body",children:[e.jsx(N,{items:f,current:"gate"}),e.jsxs("main",{className:"ot-page__main",children:[e.jsxs("div",{className:"ot-page__titlebar",children:[e.jsx("h1",{className:"ot-page__title",children:"Release v4.2.0 · Quality gate"}),e.jsx(R,{type:t==="blocked"?"red":t==="approved"?"green":"blue",children:t==="blocked"?"Blocked":t==="approved"?"Approved":"Ready for approval"})]}),t==="blocked"?e.jsx(p,{kind:"error",title:"1 blocking criterion not met.",children:"The release stays on hold until the 3DS Payments suite passes."}):e.jsx(p,{kind:"success",title:a?"Release approved.":"All blocking criteria are met.",children:a?"The Release manager has received the publish request.":"Only the QA Lead approval is missing."}),e.jsx(T,{items:[{label:"Met",value:String(3+(s?1:0)+(a?1:0))},{label:"Warnings",value:"1"},{label:"Not met",value:s?"0":"1",danger:!s},{label:"Pending",value:a?"0":"1"}]}),e.jsx(j,{title:"Quality gate criteria",rows:b,columns:[{key:"name",header:"Criterion"},{key:"th",header:"Threshold",numeric:!0},{key:"v",header:"Value",numeric:!0},{key:"k",header:"Result",render:i=>e.jsx(_,{status:i.k})}]}),e.jsxs("div",{className:"ot-actions",children:[!s&&e.jsx(c,{kind:"tertiary",renderIcon:C,onClick:()=>{h(!0),n("TC-0055 passed. Quality gate updated.")},children:"Rerun 3DS Payments"}),e.jsx(c,{disabled:t!=="ready",onClick:()=>l(!0),children:a?"Release approved":"Approve as QA Lead"}),e.jsx("span",{className:"ot-helper",children:t==="blocked"?"Available once every blocking criterion is met.":t==="ready"?"The p95 warning does not block the release.":"Approved by A. Donati."})]})]})]}),e.jsx(S,{open:g,kicker:"Release v4.2.0",title:"Approve the release?",primaryLabel:"Approve",onPrimary:()=>{k(!0),l(!1),n("Release v4.2.0 approved as QA Lead.")},onClose:()=>l(!1),children:"The gate is met. One non-blocking warning remains: p95 response time is 860 ms, above the 800 ms threshold."}),d&&e.jsx("div",{className:"ot-toast-dock",children:e.jsx(w,{onClose:()=>n(null),children:d})})]})};o.__docgenInfo={description:"",methods:[],displayName:"ReleaseDecision"};var m,v,u;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`() => {
  const [fixed, setFixed] = useState(false);
  const [approved, setApproved] = useState(false);
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState(null);
  const state = approved ? 'approved' : fixed ? 'ready' : 'blocked';
  const rows = [{
    id: 1,
    name: 'Blocking suites passed',
    th: 'All',
    v: fixed ? '11 / 11' : '10 / 11',
    k: fixed ? 'met' : 'notmet'
  }, {
    id: 2,
    name: 'Code coverage',
    th: '≥ 85%',
    v: '87%',
    k: 'met'
  }, {
    id: 3,
    name: 'Critical vulnerabilities',
    th: '0',
    v: '0',
    k: 'met'
  }, {
    id: 4,
    name: 'p95 response time',
    th: '≤ 800 ms',
    v: '860 ms',
    k: 'warn'
  }, {
    id: 5,
    name: 'Manual tests completed',
    th: '100%',
    v: '340 / 340',
    k: 'met'
  }, {
    id: 6,
    name: 'QA Lead approval',
    th: 'Required',
    v: approved ? 'A. Donati' : '—',
    k: approved ? 'approved' : 'wait'
  }].map(r => ({
    ...r,
    tone: r.k === 'notmet' ? 'error' : undefined
  }));
  return <div className="ot-page">
      <Header>
        <HeaderGlobalAction aria-label="Notifications"><Notification size={20} /></HeaderGlobalAction>
      </Header>
      <div className="ot-page__body">
        <SideNav items={NAV} current="gate" />
        <main className="ot-page__main">
          <div className="ot-page__titlebar">
            <h1 className="ot-page__title">Release v4.2.0 · Quality gate</h1>
            <Tag type={state === 'blocked' ? 'red' : state === 'approved' ? 'green' : 'blue'}>
              {state === 'blocked' ? 'Blocked' : state === 'approved' ? 'Approved' : 'Ready for approval'}
            </Tag>
          </div>
          {state === 'blocked' ? <InlineNotification kind="error" title="1 blocking criterion not met.">The release stays on hold until the 3DS Payments suite passes.</InlineNotification> : <InlineNotification kind="success" title={approved ? 'Release approved.' : 'All blocking criteria are met.'}>
              {approved ? 'The Release manager has received the publish request.' : 'Only the QA Lead approval is missing.'}
            </InlineNotification>}
          <KpiRow items={[{
          label: 'Met',
          value: String(3 + (fixed ? 1 : 0) + (approved ? 1 : 0))
        }, {
          label: 'Warnings',
          value: '1'
        }, {
          label: 'Not met',
          value: fixed ? '0' : '1',
          danger: !fixed
        }, {
          label: 'Pending',
          value: approved ? '0' : '1'
        }]} />
          <DataTable title="Quality gate criteria" rows={rows} columns={[{
          key: 'name',
          header: 'Criterion'
        }, {
          key: 'th',
          header: 'Threshold',
          numeric: true
        }, {
          key: 'v',
          header: 'Value',
          numeric: true
        }, {
          key: 'k',
          header: 'Result',
          render: r => <StatusIndicator status={r.k} />
        }]} />
          <div className="ot-actions">
            {!fixed && <Button kind="tertiary" renderIcon={Renew} onClick={() => {
            setFixed(true);
            setToast('TC-0055 passed. Quality gate updated.');
          }}>Rerun 3DS Payments</Button>}
            <Button disabled={state !== 'ready'} onClick={() => setModal(true)}>{approved ? 'Release approved' : 'Approve as QA Lead'}</Button>
            <span className="ot-helper">
              {state === 'blocked' ? 'Available once every blocking criterion is met.' : state === 'ready' ? 'The p95 warning does not block the release.' : 'Approved by A. Donati.'}
            </span>
          </div>
        </main>
      </div>
      <Modal open={modal} kicker="Release v4.2.0" title="Approve the release?" primaryLabel="Approve" onPrimary={() => {
      setApproved(true);
      setModal(false);
      setToast('Release v4.2.0 approved as QA Lead.');
    }} onClose={() => setModal(false)}>
        The gate is met. One non-blocking warning remains: p95 response time is 860 ms, above the 800 ms threshold.
      </Modal>
      {toast && <div className="ot-toast-dock"><Toast onClose={() => setToast(null)}>{toast}</Toast></div>}
    </div>;
}`,...(u=(v=o.parameters)==null?void 0:v.docs)==null?void 0:u.source}}};const V=["ReleaseDecision"];export{o as ReleaseDecision,V as __namedExportsOrder,G as default};

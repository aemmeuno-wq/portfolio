import{j as s}from"./jsx-runtime-DSvmvvsx.js";import{r as g}from"./index-B0WjJBI_.js";import{K as T,D as y,S as k,B as v}from"./index-7svELAbF.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ot-nnQNizOW.js";import"./index-B453ruxQ.js";import"./index-Dif16jpf.js";const B={title:"Components/Data display"},D=[{id:1,name:"Manual tests",tests:"340",time:"2h 14m",st:"pass"},{id:2,name:"Functional automation",tests:"1,204",time:"38m",st:"pass"},{id:3,name:"Performance",tests:"12",time:"1h 02m",st:"warn"},{id:4,name:"Security scan",tests:"88",time:"22m",st:"pass"},{id:5,name:"3DS Payments",tests:"46",time:"9m",st:"fail",tone:"error",open:!0},{id:6,name:"Checkout · Regression",tests:"3",time:"—",st:"queued",tone:"new"}],a=()=>s.jsx(T,{items:[{label:"Suites passed",value:"8 / 11"},{label:"Warnings",value:"2"},{label:"Blocking",value:"1",danger:!0},{label:"Coverage",value:"87%"}]}),r=()=>s.jsx(y,{title:"Release suites",description:"Release v4.2.0 · Staging · EU-West-01",rows:D,columns:[{key:"name",header:"Suite"},{key:"tests",header:"Test cases",numeric:!0},{key:"time",header:"Duration",numeric:!0},{key:"st",header:"Status",render:t=>s.jsx(k,{status:t.st})},{key:"act",header:s.jsx("span",{className:"cds--visually-hidden",children:"Actions"}),render:t=>t.open?s.jsx(v,{kind:"ghost",size:"sm",children:"See results"}):null}]}),n=()=>{const[t,i]=g.useState("TC-0055"),b=[{id:"TC-0050",name:"Open payment",time:"6 s",st:"pass"},{id:"TC-0051",name:"Visa card 3DS v2",time:"14 s",st:"pass"},{id:"TC-0055",name:"3DS challenge authentication",time:"22 s",st:"fail"},{id:"TC-0057",name:"Bank decline",time:"9 s",st:"pass"}].map(e=>({...e,selected:e.id===t,tone:e.st==="fail"&&e.id!==t?"error":void 0}));return s.jsx(y,{title:"3DS Payments · run 128",rows:b,onRowSelect:e=>i(e.id),columns:[{key:"id",header:"ID",numeric:!0,render:e=>s.jsx("button",{type:"button",className:"ot-link-btn",onClick:()=>i(e.id),"aria-pressed":e.selected,children:e.id})},{key:"name",header:"Test case"},{key:"time",header:"Time",numeric:!0},{key:"st",header:"Status",render:e=>s.jsx(k,{status:e.st})}]})};a.__docgenInfo={description:"",methods:[],displayName:"Kpis"};r.__docgenInfo={description:"",methods:[],displayName:"SuitesTable"};n.__docgenInfo={description:"",methods:[],displayName:"SelectableRows"};var o,d,l;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`() => <KpiRow items={[{
  label: 'Suites passed',
  value: '8 / 11'
}, {
  label: 'Warnings',
  value: '2'
}, {
  label: 'Blocking',
  value: '1',
  danger: true
}, {
  label: 'Coverage',
  value: '87%'
}]} />`,...(l=(d=a.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var m,c,u;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`() => <DataTable title="Release suites" description="Release v4.2.0 · Staging · EU-West-01" rows={suites} columns={[{
  key: 'name',
  header: 'Suite'
}, {
  key: 'tests',
  header: 'Test cases',
  numeric: true
}, {
  key: 'time',
  header: 'Duration',
  numeric: true
}, {
  key: 'st',
  header: 'Status',
  render: r => <StatusIndicator status={r.st} />
}, {
  key: 'act',
  header: <span className="cds--visually-hidden">Actions</span>,
  render: r => r.open ? <Button kind="ghost" size="sm">See results</Button> : null
}]} />`,...(u=(c=r.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var p,S,h;n.parameters={...n.parameters,docs:{...(p=n.parameters)==null?void 0:p.docs,source:{originalSource:`() => {
  const [sel, setSel] = useState('TC-0055');
  const cases = [{
    id: 'TC-0050',
    name: 'Open payment',
    time: '6 s',
    st: 'pass'
  }, {
    id: 'TC-0051',
    name: 'Visa card 3DS v2',
    time: '14 s',
    st: 'pass'
  }, {
    id: 'TC-0055',
    name: '3DS challenge authentication',
    time: '22 s',
    st: 'fail'
  }, {
    id: 'TC-0057',
    name: 'Bank decline',
    time: '9 s',
    st: 'pass'
  }].map(c => ({
    ...c,
    selected: c.id === sel,
    tone: c.st === 'fail' && c.id !== sel ? 'error' : undefined
  }));
  return <DataTable title="3DS Payments · run 128" rows={cases} onRowSelect={r => setSel(r.id)} columns={[{
    key: 'id',
    header: 'ID',
    numeric: true,
    render: r => <button type="button" className="ot-link-btn" onClick={() => setSel(r.id)} aria-pressed={r.selected}>{r.id}</button>
  }, {
    key: 'name',
    header: 'Test case'
  }, {
    key: 'time',
    header: 'Time',
    numeric: true
  }, {
    key: 'st',
    header: 'Status',
    render: r => <StatusIndicator status={r.st} />
  }]} />;
}`,...(h=(S=n.parameters)==null?void 0:S.docs)==null?void 0:h.source}}};const I=["Kpis","SuitesTable","SelectableRows"];export{a as Kpis,n as SelectableRows,r as SuitesTable,I as __namedExportsOrder,B as default};

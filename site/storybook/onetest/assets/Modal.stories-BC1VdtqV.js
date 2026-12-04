import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{r}from"./index-B0WjJBI_.js";import"./ot-nnQNizOW.js";import{S as g}from"./Stack-_pPm9mlh.js";import{B as c,M as u,d as f,R as y}from"./index-7svELAbF.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-B453ruxQ.js";import"./index-Dif16jpf.js";const w={title:"Components/Modal",parameters:{layout:"fullscreen"}},a=()=>{const[s,t]=r.useState(!0);return e.jsxs("div",{style:{padding:32},children:[e.jsx(c,{onClick:()=>t(!0),children:"Approve as QA Lead"}),e.jsx(u,{open:s,kicker:"Release v4.2.0",title:"Approve the release?",primaryLabel:"Approve",onPrimary:()=>t(!1),onClose:()=>t(!1),children:"The gate is met. One non-blocking warning remains: p95 response time is 860 ms, above the 800 ms threshold. Approving hands the release to the Release manager."})]})},o=()=>{const[s,t]=r.useState(!0),[h,v]=r.useState("high");return e.jsxs("div",{style:{padding:32},children:[e.jsx(c,{kind:"tertiary",onClick:()=>t(!0),children:"Open defect"}),e.jsx(u,{open:s,size:"md",kicker:"TC-0055 · 3DS Payments",title:"New defect",primaryLabel:"Create defect",onPrimary:()=>t(!1),onClose:()=>t(!1),children:e.jsxs(g,{gap:6,children:[e.jsx(f,{label:"Title",defaultValue:"Timeout on 3DS authentication","data-modal-primary-focus":!0}),e.jsx(y,{legend:"Severity",name:"severity",orientation:"horizontal",value:h,onChange:v,options:[{value:"high",label:"High"},{value:"med",label:"Medium"},{value:"low",label:"Low"}]})]})})]})};a.__docgenInfo={description:"",methods:[],displayName:"ApproveRelease"};o.__docgenInfo={description:"",methods:[],displayName:"NewDefect"};var n,i,l;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState(true);
  return <div style={{
    padding: 32
  }}>
      <Button onClick={() => setOpen(true)}>Approve as QA Lead</Button>
      <Modal open={open} kicker="Release v4.2.0" title="Approve the release?" primaryLabel="Approve" onPrimary={() => setOpen(false)} onClose={() => setOpen(false)}>
        The gate is met. One non-blocking warning remains: p95 response time is 860 ms, above the 800 ms threshold. Approving hands the release to the Release manager.
      </Modal>
    </div>;
}`,...(l=(i=a.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var p,d,m;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState(true);
  const [sev, setSev] = useState('high');
  return <div style={{
    padding: 32
  }}>
      <Button kind="tertiary" onClick={() => setOpen(true)}>Open defect</Button>
      <Modal open={open} size="md" kicker="TC-0055 · 3DS Payments" title="New defect" primaryLabel="Create defect" onPrimary={() => setOpen(false)} onClose={() => setOpen(false)}>
        <Stack gap={6}>
          <TextInput label="Title" defaultValue="Timeout on 3DS authentication" data-modal-primary-focus />
          <RadioGroup legend="Severity" name="severity" orientation="horizontal" value={sev} onChange={setSev} options={[{
          value: 'high',
          label: 'High'
        }, {
          value: 'med',
          label: 'Medium'
        }, {
          value: 'low',
          label: 'Low'
        }]} />
        </Stack>
      </Modal>
    </div>;
}`,...(m=(d=o.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};const R=["ApproveRelease","NewDefect"];export{a as ApproveRelease,o as NewDefect,R as __namedExportsOrder,w as default};

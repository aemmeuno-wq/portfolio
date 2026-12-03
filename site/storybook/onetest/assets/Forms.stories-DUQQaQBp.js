import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{r as d}from"./index-B0WjJBI_.js";import"./ot-nnQNizOW.js";import{S as Q}from"./Stack-_pPm9mlh.js";import{C as p,R as L,a as M,b as q,N as z,c as B,d as D}from"./index-7svELAbF.js";import"./_commonjsHelpers-CqkleIqs.js";import"./index-B453ruxQ.js";import"./index-Dif16jpf.js";const te={title:"Components/Forms"},r={args:{label:"Suite name",placeholder:"For example Checkout · Regression",helper:"",error:""},render:t=>e.jsx("div",{style:{maxWidth:400},children:e.jsx(D,{...t})})},m={...r,args:{...r.args,error:"Enter a name for the suite."}},s=()=>e.jsx("div",{style:{maxWidth:400},children:e.jsx(D,{multiline:!0,label:"Description (optional)",placeholder:"What this suite is for",helper:"Visible to the whole QA team."})}),n=()=>e.jsx("div",{style:{maxWidth:400},children:e.jsx(M,{label:"Environment",options:["Staging · EU-West-01","Staging · US-East-02","Pre-prod · EU-West-01"]})}),o=()=>{const[t,a]=d.useState(4);return e.jsx("div",{style:{maxWidth:240},children:e.jsx(z,{label:"Parallel agents",value:t,onChange:a,helper:"From 1 to 8 agents."})})},l=()=>{const[t,a]=d.useState(!0);return e.jsx(B,{label:"Notify the QA Lead when done",checked:t,onChange:a})},c=()=>{const[t,a]=d.useState("reg");return e.jsx("div",{style:{maxWidth:480},children:e.jsx(q,{value:t,onChange:a,options:[{value:"fun",label:"Functional"},{value:"reg",label:"Regression"},{value:"e2e",label:"End to end"}]})})},i=()=>{const[t,a]=d.useState({a:!0,b:!1}),[G,P]=d.useState("merge");return e.jsxs(Q,{gap:7,children:[e.jsxs("fieldset",{className:"cds--fieldset",children:[e.jsx("legend",{className:"cds--label",children:"Shared library · Checkout"}),e.jsx(p,{label:"TC-0041 · Add to cart",checked:t.a,onChange:u=>a({...t,a:u})}),e.jsx(p,{label:"TC-0042 · Guest checkout",checked:t.b,onChange:u=>a({...t,b:u})})]}),e.jsx(L,{legend:"Trigger",name:"trigger",value:G,onChange:P,options:[{value:"merge",label:"On every merge to main"},{value:"night",label:"Nightly at 02:00"},{value:"manual",label:"Manual only"}]})]})};s.__docgenInfo={description:"",methods:[],displayName:"TextArea"};n.__docgenInfo={description:"",methods:[],displayName:"Dropdown"};o.__docgenInfo={description:"",methods:[],displayName:"Stepper"};l.__docgenInfo={description:"",methods:[],displayName:"Switch"};c.__docgenInfo={description:"",methods:[],displayName:"Segmented"};i.__docgenInfo={description:"",methods:[],displayName:"CheckboxesAndRadios"};var h,g,x;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    label: 'Suite name',
    placeholder: 'For example Checkout · Regression',
    helper: '',
    error: ''
  },
  render: a => <div style={{
    maxWidth: 400
  }}><TextInput {...a} /></div>
}`,...(x=(g=r.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var b,v,S;m.parameters={...m.parameters,docs:{...(b=m.parameters)==null?void 0:b.docs,source:{originalSource:`{
  ...Text,
  args: {
    ...Text.args,
    error: 'Enter a name for the suite.'
  }
}`,...(S=(v=m.parameters)==null?void 0:v.docs)==null?void 0:S.source}}};var C,f,y;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`() => <div style={{
  maxWidth: 400
}}>
    <TextInput multiline label="Description (optional)" placeholder="What this suite is for" helper="Visible to the whole QA team." />
  </div>`,...(y=(f=s.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var k,T,j;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`() => <div style={{
  maxWidth: 400
}}>
    <Select label="Environment" options={['Staging · EU-West-01', 'Staging · US-East-02', 'Pre-prod · EU-West-01']} />
  </div>`,...(j=(T=n.parameters)==null?void 0:T.docs)==null?void 0:j.source}}};var E,N,W;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`() => {
  const [v, setV] = useState(4);
  return <div style={{
    maxWidth: 240
  }}><NumberInput label="Parallel agents" value={v} onChange={setV} helper="From 1 to 8 agents." /></div>;
}`,...(W=(N=o.parameters)==null?void 0:N.docs)==null?void 0:W.source}}};var _,R,w;l.parameters={...l.parameters,docs:{...(_=l.parameters)==null?void 0:_.docs,source:{originalSource:`() => {
  const [on, setOn] = useState(true);
  return <Toggle label="Notify the QA Lead when done" checked={on} onChange={setOn} />;
}`,...(w=(R=l.parameters)==null?void 0:R.docs)==null?void 0:w.source}}};var A,I,F;c.parameters={...c.parameters,docs:{...(A=c.parameters)==null?void 0:A.docs,source:{originalSource:`() => {
  const [v, setV] = useState('reg');
  return <div style={{
    maxWidth: 480
  }}>
      <ContentSwitcher value={v} onChange={setV} options={[{
      value: 'fun',
      label: 'Functional'
    }, {
      value: 'reg',
      label: 'Regression'
    }, {
      value: 'e2e',
      label: 'End to end'
    }]} />
    </div>;
}`,...(F=(I=c.parameters)==null?void 0:I.docs)==null?void 0:F.source}}};var V,O,U;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`() => {
  const [c, setC] = useState({
    a: true,
    b: false
  });
  const [r, setR] = useState('merge');
  return <Stack gap={7}>
      <fieldset className="cds--fieldset">
        <legend className="cds--label">Shared library · Checkout</legend>
        <Checkbox label="TC-0041 · Add to cart" checked={c.a} onChange={v => setC({
        ...c,
        a: v
      })} />
        <Checkbox label="TC-0042 · Guest checkout" checked={c.b} onChange={v => setC({
        ...c,
        b: v
      })} />
      </fieldset>
      <RadioGroup legend="Trigger" name="trigger" value={r} onChange={setR} options={[{
      value: 'merge',
      label: 'On every merge to main'
    }, {
      value: 'night',
      label: 'Nightly at 02:00'
    }, {
      value: 'manual',
      label: 'Manual only'
    }]} />
    </Stack>;
}`,...(U=(O=i.parameters)==null?void 0:O.docs)==null?void 0:U.source}}};const ae=["Text","TextError","TextArea","Dropdown","Stepper","Switch","Segmented","CheckboxesAndRadios"];export{i as CheckboxesAndRadios,n as Dropdown,c as Segmented,o as Stepper,l as Switch,r as Text,s as TextArea,m as TextError,ae as __namedExportsOrder,te as default};

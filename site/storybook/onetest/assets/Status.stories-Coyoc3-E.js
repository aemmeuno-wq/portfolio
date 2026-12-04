import{j as e}from"./jsx-runtime-DSvmvvsx.js";import"./index-B0WjJBI_.js";import{S as u,j as T,h as a}from"./index-7svELAbF.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ot-nnQNizOW.js";import"./index-B453ruxQ.js";import"./index-Dif16jpf.js";const k={title:"Components/Status & Tag",component:u,args:{status:"fail",lang:"en"},argTypes:{status:{control:"select",options:Object.keys(T.en)},lang:{control:"inline-radio",options:["en","it"]}}},t={},s=S=>e.jsx("div",{style:{display:"grid",gap:12},children:Object.keys(T.en).map(o=>e.jsx(u,{status:o,lang:S.lang},o))}),r=()=>e.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[e.jsx(a,{type:"red",children:"Blocked"}),e.jsx(a,{type:"blue",children:"Ready for approval"}),e.jsx(a,{type:"green",children:"Approved"}),e.jsx(a,{type:"gray",children:"Staging · EU-West-01"}),e.jsx(a,{type:"purple",children:"Regression"}),e.jsx(a,{type:"cool-gray",children:"AGENT-3"})]});s.__docgenInfo={description:"",methods:[],displayName:"AllStatuses"};r.__docgenInfo={description:"",methods:[],displayName:"Tags"};var p,n,i;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};var l,d,c;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`args => <div style={{
  display: 'grid',
  gap: 12
}}>
    {Object.keys(STATUS_LABELS.en).map(k => <StatusIndicator key={k} status={k} lang={args.lang} />)}
  </div>`,...(c=(d=s.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var g,y,m;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`() => <div style={{
  display: 'flex',
  gap: 8,
  flexWrap: 'wrap'
}}>
    <Tag type="red">Blocked</Tag>
    <Tag type="blue">Ready for approval</Tag>
    <Tag type="green">Approved</Tag>
    <Tag type="gray">Staging · EU-West-01</Tag>
    <Tag type="purple">Regression</Tag>
    <Tag type="cool-gray">AGENT-3</Tag>
  </div>`,...(m=(y=r.parameters)==null?void 0:y.docs)==null?void 0:m.source}}};const E=["Indicator","AllStatuses","Tags"];export{s as AllStatuses,t as Indicator,r as Tags,E as __namedExportsOrder,k as default};

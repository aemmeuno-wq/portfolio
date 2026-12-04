import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{R as h}from"./ReliabilityTag-BZKgDs8n.js";import"./index-yBjzXJbu.js";const N={title:"Componenti/ReliabilityTag",component:h,parameters:{docs:{description:{component:"Livello di affidabilità di ogni dato (guardrail G2). Un problema con affidabilità “giudizio” non può essere Critico o Alto."}}},args:{reliability:"misurato",showDefinition:!1}},i={},e={args:{reliability:"dedotto"}},r={name:"Non verificato",args:{reliability:"non verificato"}},o={args:{reliability:"giudizio"}},a={render:()=>t.jsx("ul",{style:{listStyle:"none",padding:0,margin:0,display:"grid",gap:8},children:["misurato","dedotto","non verificato","giudizio"].map(s=>t.jsx("li",{children:t.jsx(h,{reliability:s,showDefinition:!0})},s))})};var n,d,l;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:"{}",...(l=(d=i.parameters)==null?void 0:d.docs)==null?void 0:l.source}}};var c,m,p;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    reliability: 'dedotto'
  }
}`,...(p=(m=e.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var u,g,f;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Non verificato',
  args: {
    reliability: 'non verificato'
  }
}`,...(f=(g=r.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};var y,b,v;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    reliability: 'giudizio'
  }
}`,...(v=(b=o.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var x,z,S;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <ul style={{
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'grid',
    gap: 8
  }}>
      {(['misurato', 'dedotto', 'non verificato', 'giudizio'] as const).map(r => <li key={r}>
          <ReliabilityTag reliability={r} showDefinition />
        </li>)}
    </ul>
}`,...(S=(z=a.parameters)==null?void 0:z.docs)==null?void 0:S.source}}};const w=["Misurato","Dedotto","NonVerificato","Giudizio","Legenda"];export{e as Dedotto,o as Giudizio,a as Legenda,i as Misurato,r as NonVerificato,w as __namedExportsOrder,N as default};

import{j as c}from"./jsx-runtime-Cf8x2fCZ.js";import{S as n}from"./SeverityBadge-KXAVLRPe.js";import"./index-yBjzXJbu.js";const k={title:"Componenti/SeverityBadge",component:n,parameters:{docs:{description:{component:"Gravità di un problema. Ogni livello ha forma, colore e testo diversi: l’informazione non dipende solo dal colore (WCAG 1.4.1). Mappatura: impeccable P0–P3 e Nielsen 4–1 → Critico, Alto, Medio, Basso."}}},args:{severity:"alto",size:"m"}},s={},r={args:{severity:"critico"}},a={args:{severity:"medio"}},o={args:{severity:"basso"}},i={name:"Tutti i livelli",render:e=>c.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"},children:["critico","alto","medio","basso"].map(p=>c.jsx(n,{severity:p,size:e.size},p))})},t={render:()=>c.jsx("div",{style:{display:"flex",gap:8},children:["critico","alto","medio","basso"].map(e=>c.jsx(n,{severity:e,size:"s"},e))})};var d,l,m;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(m=(l=s.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var v,g,u;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    severity: 'critico'
  }
}`,...(u=(g=r.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var y,x,f;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    severity: 'medio'
  }
}`,...(f=(x=a.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var S,b,z;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    severity: 'basso'
  }
}`,...(z=(b=o.parameters)==null?void 0:b.docs)==null?void 0:z.source}}};var B,C,j;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Tutti i livelli',
  render: args => <div style={{
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
    alignItems: 'center'
  }}>
      {(['critico', 'alto', 'medio', 'basso'] as const).map(s => <SeverityBadge key={s} severity={s} size={args.size} />)}
    </div>
}`,...(j=(C=i.parameters)==null?void 0:C.docs)==null?void 0:j.source}}};var A,I,M;t.parameters={...t.parameters,docs:{...(A=t.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 8
  }}>
      {(['critico', 'alto', 'medio', 'basso'] as const).map(s => <SeverityBadge key={s} severity={s} size="s" />)}
    </div>
}`,...(M=(I=t.parameters)==null?void 0:I.docs)==null?void 0:M.source}}};const w=["Alto","Critico","Medio","Basso","TuttiIlivelli","Compatto"];export{s as Alto,o as Basso,t as Compatto,r as Critico,a as Medio,i as TuttiIlivelli,w as __namedExportsOrder,k as default};

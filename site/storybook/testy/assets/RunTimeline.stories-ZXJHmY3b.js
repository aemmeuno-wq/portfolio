import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{r}from"./sample-BVXA0hba.js";import{R as b}from"./RunTimeline-D_gHuTLD.js";import"./index-yBjzXJbu.js";const z={title:"Componenti/RunTimeline",component:b,parameters:{layout:"fullscreen",docs:{description:{component:'I sette passi di un’esecuzione: brief, inventario, analisi parallela, preparazione, fusione e report, conferme, applicazione. Il passo attivo ha aria-current="step" e ogni stato è scritto, non solo colorato.'}}},decorators:[e=>n.jsx("div",{style:{padding:24},children:n.jsx(e,{})})],args:{steps:r}},s={name:"In attesa di conferme"},a={args:{steps:r.map((e,o)=>({...e,status:o===0?"in corso":"in attesa"}))}},t={name:"Bloccato (fonte irraggiungibile)",args:{steps:r.map((e,o)=>({...e,status:o<1?"fatto":o===1?"bloccato":"in attesa",description:o===1?"Browser non raggiungibile, sito bloccato dal proxy":e.description}))}};var i,c,p;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  name: 'In attesa di conferme'
}`,...(p=(c=s.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var m,l,u;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    steps: runSteps.map((s, i) => ({
      ...s,
      status: i === 0 ? 'in corso' : 'in attesa'
    }))
  }
}`,...(u=(l=a.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,g,f;t.parameters={...t.parameters,docs:{...(d=t.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: 'Bloccato (fonte irraggiungibile)',
  args: {
    steps: runSteps.map((s, i) => ({
      ...s,
      status: i < 1 ? 'fatto' : i === 1 ? 'bloccato' : 'in attesa',
      description: i === 1 ? 'Browser non raggiungibile, sito bloccato dal proxy' : s.description
    }))
  }
}`,...(f=(g=t.parameters)==null?void 0:g.docs)==null?void 0:f.source}}};const j=["InAttesaDiConferme","Inizio","Bloccato"];export{t as Bloccato,s as InAttesaDiConferme,a as Inizio,j as __namedExportsOrder,z as default};

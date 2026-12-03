import{j as l}from"./jsx-runtime-Cf8x2fCZ.js";import{within as c,userEvent as x,expect as s}from"./dist-DH-M5T-F.js";import{f as B}from"./sample-BVXA0hba.js";import{F as A}from"./FindingsTable-BuHw93dz.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ReliabilityTag-BZKgDs8n.js";import"./SeverityBadge-KXAVLRPe.js";const C={title:"Componenti/FindingsTable",component:A,parameters:{layout:"fullscreen",docs:{description:{component:"Tabella dei problemi: intestazioni con scope, ordinamento annunciato con aria-sort, filtro per gravità, numero di righe annunciato con aria-live, scorrimento orizzontale nel suo contenitore (WCAG 1.4.10)."}}},decorators:[o=>l.jsx("div",{style:{padding:24},children:l.jsx(o,{})})],args:{findings:B,caption:"Problemi trovati · canvas Portfolio"}},a={name:"Report completo"},n={name:"Stato vuoto",args:{findings:[],caption:"Problemi trovati"}},t={name:"Interazione · ordina per occorrenze",play:async({canvasElement:o})=>{const e=c(o);await x.click(e.getByRole("button",{name:/occorrenze/i}));const i=e.getByRole("columnheader",{name:/occorrenze/i});await s(i).toHaveAttribute("aria-sort","ascending");const z=e.getAllByRole("row")[1];await s(c(z).getByRole("rowheader")).toHaveTextContent("UX-001")}},r={name:"Interazione · solo Alto",play:async({canvasElement:o})=>{const e=c(o);for(const i of[/critico/i,/medio/i,/basso/i])await x.click(e.getByRole("checkbox",{name:i}));await s(e.getAllByRole("row")).toHaveLength(3)}};var m,p,d;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Report completo'
}`,...(d=(p=a.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,v,g;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Stato vuoto',
  args: {
    findings: [],
    caption: 'Problemi trovati'
  }
}`,...(g=(v=n.parameters)==null?void 0:v.docs)==null?void 0:g.source}}};var w,y,f;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Interazione · ordina per occorrenze',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: /occorrenze/i
    }));
    const th = canvas.getByRole('columnheader', {
      name: /occorrenze/i
    });
    await expect(th).toHaveAttribute('aria-sort', 'ascending');
    const firstRow = canvas.getAllByRole('row')[1];
    await expect(within(firstRow).getByRole('rowheader')).toHaveTextContent('UX-001');
  }
}`,...(f=(y=t.parameters)==null?void 0:y.docs)==null?void 0:f.source}}};var R,h,b;r.parameters={...r.parameters,docs:{...(R=r.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Interazione · solo Alto',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const name of [/critico/i, /medio/i, /basso/i]) {
      await userEvent.click(canvas.getByRole('checkbox', {
        name
      }));
    }
    await expect(canvas.getAllByRole('row')).toHaveLength(3);
  }
}`,...(b=(h=r.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};const I=["Default","Vuota","OrdinaPerOccorrenze","FiltraSoloAlti"];export{a as Default,r as FiltraSoloAlti,t as OrdinaPerOccorrenze,n as Vuota,I as __namedExportsOrder,C as default};

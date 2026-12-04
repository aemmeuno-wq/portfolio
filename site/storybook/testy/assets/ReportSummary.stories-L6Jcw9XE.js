import{j as b}from"./jsx-runtime-Cf8x2fCZ.js";import{m as h}from"./sample-BVXA0hba.js";import{R as v,S as f}from"./ReportSummary-3qSn98bF.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const x={title:"Componenti/ReportSummary",component:v,parameters:{docs:{description:{component:"Sintesi del report unico: stato complessivo (calcolato solo sui problemi misurati, osservati o dedotti), copertura dichiarata (G2), numeri chiave e le tre azioni più importanti."}}},args:{status:"da migliorare",source:"Canvas “Portfolio Andrea Donati” · moduli A e B",date:"27/11/2026",analyzed:1837,total:2162,unit:"testi",highlights:["Nessun problema critico; 2 alti, 4 medi, 2 bassi.","Base di accessibilità solida: skip link, focus visibile, movimento riducibile.","325 testi non verificati: il colore dipende dal tema e il runtime non era raggiungibile."],topActions:["Scurire il blu dei bottoni primari di IndustraLink (A11Y-001).","Gestire focus ed Esc nelle modali dei prototipi (A11Y-002).","Estrarre token semantici dai colori letterali (DS-001)."]}},e={name:"Da migliorare"},i={args:{status:"sano",analyzed:412,total:412,unit:"nodi",highlights:["Nessuna violazione rilevata nei controlli eseguiti.","Restano da fare i controlli manuali con screen reader."],topActions:["Salvare questo audit come baseline.","Pianificare il controllo settimanale delle regressioni.","Eseguire il test con NVDA e VoiceOver."]}},r={args:{status:"critico",highlights:["1 problema critico: l’azione “Approva pagamento” non è raggiungibile da tastiera.","Segnalato subito, prima del report completo (G6)."]}},a={name:"Scorecard",render:()=>b.jsx(f,{metrics:h})};var o,t,s;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Da migliorare'
}`,...(s=(t=e.parameters)==null?void 0:t.docs)==null?void 0:s.source}}};var n,c,l;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    status: 'sano',
    analyzed: 412,
    total: 412,
    unit: 'nodi',
    highlights: ['Nessuna violazione rilevata nei controlli eseguiti.', 'Restano da fare i controlli manuali con screen reader.'],
    topActions: ['Salvare questo audit come baseline.', 'Pianificare il controllo settimanale delle regressioni.', 'Eseguire il test con NVDA e VoiceOver.']
  }
}`,...(l=(c=i.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var m,d,p;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    status: 'critico',
    highlights: ['1 problema critico: l’azione “Approva pagamento” non è raggiungibile da tastiera.', 'Segnalato subito, prima del report completo (G6).']
  }
}`,...(p=(d=r.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var u,g,S;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Scorecard',
  render: () => <Scorecard metrics={metrics} />
}`,...(S=(g=a.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};const N=["DaMigliorare","Sano","Critico","ScorecardStory"];export{r as Critico,e as DaMigliorare,i as Sano,a as ScorecardStory,N as __namedExportsOrder,x as default};

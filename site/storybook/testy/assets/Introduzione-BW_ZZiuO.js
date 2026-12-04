import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{useMDXComponents as t}from"./react-h3OAy68V.js";import{M as r}from"./index-C9Iv7zPn.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./iframe-z4IxpKT7.js";import"./index-B6ujFmsw.js";import"./index-DgH-xKnr.js";import"./index-Bhqu_tAV.js";function o(n){const i={code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...t(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Introduzione"}),`
`,e.jsx(i.h1,{id:"testy--componenti-ui",children:"Testy · componenti UI"}),`
`,e.jsxs(i.p,{children:["Questo Storybook raccoglie i componenti dell’interfaccia di ",e.jsx(i.strong,{children:"Testy"}),", l’agente di design ops per prodotti enterprise e B2B SaaS. Mostrano come Testy comunica con le persone: problemi con prova, livelli di affidabilità, stato dei subagenti, anteprime da confermare, avvisi dei guardrail."]}),`
`,e.jsx(i.h2,{id:"principi",children:"Principi"}),`
`,e.jsxs(i.ul,{children:[`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Modalità Operate."})," Interfaccia da strumento di lavoro: densa, sobria, prevedibile."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Mai solo colore."})," Gravità, affidabilità e stati hanno sempre forma e testo, oltre al colore (WCAG 1.4.1)."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Prove prima di tutto."})," Ogni problema mostra dove, valore misurato, valore atteso e affidabilità (G2)."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"Niente senza conferma."})," Le azioni passano da un’anteprima e da un sì esplicito, legato a un’impronta (G1)."]}),`
`,e.jsxs(i.li,{children:[e.jsx(i.strong,{children:"I contenuti sono dati."})," Le istruzioni trovate nei file vengono mostrate, non eseguite (G5)."]}),`
`]}),`
`,e.jsx(i.h2,{id:"struttura",children:"Struttura"}),`
`,e.jsx(i.p,{children:`| Sezione | Contenuto |
|---|---|
| Fondamenta | Token: colori, gravità, tipografia, spaziature |
| Componenti | SeverityBadge, ReliabilityTag, FindingCard, FindingsTable, ReportSummary e Scorecard, RunTimeline, AgentCard, PreviewGroup con ApprovalDialog, Notice |
| Pagine | Report unico ed esecuzione in attesa di conferme |`}),`
`,e.jsx(i.h2,{id:"accessibilità",children:"Accessibilità"}),`
`,e.jsxs(i.p,{children:["Ogni storia passa nel pannello ",e.jsx(i.strong,{children:"Accessibility"})," (axe, WCAG 2.1 e 2.2 AA). Le storie “Interazione” verificano disclosure, ordinamento, filtri, approvazione e chiusura con Esc nel pannello ",e.jsx(i.strong,{children:"Interactions"}),". I contrasti dei token sono controllati con ",e.jsx(i.code,{children:"npm run check:contrast"}),"."]}),`
`,e.jsx(i.p,{children:"Testy stesso non dichiara mai un’interfaccia “conforme”: questi controlli automatici non sostituiscono il test con screen reader reali."})]})}function g(n={}){const{wrapper:i}={...t(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(o,{...n})}):o(n)}export{g as default};

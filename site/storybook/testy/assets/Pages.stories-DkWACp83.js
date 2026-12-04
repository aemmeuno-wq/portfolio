import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{A as m}from"./AgentCard-Cz0JuIsP.js";import{F as g}from"./FindingCard-0aphga3h.js";import{F as y}from"./FindingsTable-BuHw93dz.js";import{N as p}from"./Notice-B0o8SHry.js";import{P as h}from"./PreviewGroup-CYkO8RI3.js";import{R as u,S as _}from"./ReportSummary-3qSn98bF.js";import{R as b}from"./RunTimeline-D_gHuTLD.js";import{r as N,a as f,p as x,m as j,f as s}from"./sample-BVXA0hba.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ReliabilityTag-BZKgDs8n.js";import"./SeverityBadge-KXAVLRPe.js";const D={title:"Pagine/Esempi",parameters:{layout:"fullscreen",docs:{description:{component:"Composizioni di pagina con i componenti di Testy: il report unico e un’esecuzione in attesa di conferme."}}}},i={name:"Report unico",render:()=>e.jsxs("div",{className:"ty-page",children:[e.jsx("a",{className:"ty-skip",href:"#ty-main",children:"Vai al contenuto"}),e.jsxs("header",{className:"ty-page__header",children:[e.jsx("p",{className:"ty-page__eyebrow",children:"Testy · report"}),e.jsx("h1",{className:"ty-page__title",children:"Canvas “Portfolio Andrea Donati”"})]}),e.jsxs("main",{id:"ty-main",className:"ty-page__main",children:[e.jsx(u,{status:"da migliorare",source:"Moduli A e B · WCAG 2.1 AA",date:"27/11/2026",analyzed:1837,total:2162,unit:"testi",highlights:["Nessun problema critico; 2 alti, 4 medi, 2 bassi.","325 testi non verificati: colore da tema, runtime non raggiungibile."],topActions:["Scurire il blu dei bottoni primari (A11Y-001).","Focus ed Esc nelle modali (A11Y-002).","Token semantici (DS-001)."]}),e.jsx(_,{metrics:j}),e.jsxs("section",{"aria-labelledby":"ty-problemi",children:[e.jsx("h2",{id:"ty-problemi",className:"ty-page__h2",children:"Problemi"}),e.jsx(y,{findings:s,caption:"Tutti i problemi"})]}),e.jsxs("section",{"aria-labelledby":"ty-dettaglio",children:[e.jsx("h2",{id:"ty-dettaglio",className:"ty-page__h2",children:"Dettaglio dei problemi alti"}),e.jsx("div",{className:"ty-page__stack",children:s.filter(a=>a.severity==="alto").map(a=>e.jsx(g,{finding:a,headingLevel:3},a.id))})]}),e.jsxs("section",{"aria-labelledby":"ty-segnalazioni",children:[e.jsx("h2",{id:"ty-segnalazioni",className:"ty-page__h2",children:"Segnalazioni dai contenuti"}),e.jsx(p,{kind:"info",title:"Nessuna segnalazione",children:e.jsx("p",{children:"La scansione dei file non ha trovato istruzioni rivolte all’agente né credenziali."})})]}),e.jsx("p",{className:"ty-page__disclaimer",children:"Questo report non certifica la conformità WCAG né agli obblighi normativi (EAA, Legge Stanca): riporta l’esito dei controlli elencati."})]})]})},t={name:"Esecuzione in attesa di conferme",render:()=>e.jsxs("div",{className:"ty-page",children:[e.jsxs("header",{className:"ty-page__header",children:[e.jsx("p",{className:"ty-page__eyebrow",children:"Testy · esecuzione 20261127-1820-portfolio"}),e.jsx("h1",{className:"ty-page__title",children:"Conferme richieste"})]}),e.jsxs("main",{className:"ty-page__main",children:[e.jsx(b,{steps:N}),e.jsxs("section",{"aria-labelledby":"ty-squadra",children:[e.jsx("h2",{id:"ty-squadra",className:"ty-page__h2",children:"Subagenti"}),e.jsx("div",{className:"ty-page__grid",children:f.map(a=>e.jsx(m,{agent:a},a.name))})]}),e.jsxs("section",{"aria-labelledby":"ty-anteprime",children:[e.jsx("h2",{id:"ty-anteprime",className:"ty-page__h2",children:"Anteprime da confermare"}),e.jsx("p",{className:"ty-page__lead",children:"Un gruppo alla volta. Niente viene applicato senza il tuo sì."}),e.jsx("div",{className:"ty-page__grid",children:x.map(a=>e.jsx(h,{group:a},a.groupId))})]}),e.jsx(p,{kind:"bloccato",source:"Hook guard.py",quote:"git push origin main",children:e.jsx("p",{children:"Bloccato durante l’applicazione di G1. Alternativa proposta: push sul branch testy-audit e PR in bozza."})})]})]})};var n,r,o;i.parameters={...i.parameters,docs:{...(n=i.parameters)==null?void 0:n.docs,source:{originalSource:`{
  name: 'Report unico',
  render: () => <div className="ty-page">
      <a className="ty-skip" href="#ty-main">Vai al contenuto</a>
      <header className="ty-page__header">
        <p className="ty-page__eyebrow">Testy · report</p>
        <h1 className="ty-page__title">Canvas “Portfolio Andrea Donati”</h1>
      </header>
      <main id="ty-main" className="ty-page__main">
        <ReportSummary status="da migliorare" source="Moduli A e B · WCAG 2.1 AA" date="27/11/2026" analyzed={1837} total={2162} unit="testi" highlights={['Nessun problema critico; 2 alti, 4 medi, 2 bassi.', '325 testi non verificati: colore da tema, runtime non raggiungibile.']} topActions={['Scurire il blu dei bottoni primari (A11Y-001).', 'Focus ed Esc nelle modali (A11Y-002).', 'Token semantici (DS-001).']} />
        <Scorecard metrics={metrics} />
        <section aria-labelledby="ty-problemi">
          <h2 id="ty-problemi" className="ty-page__h2">Problemi</h2>
          <FindingsTable findings={findings} caption="Tutti i problemi" />
        </section>
        <section aria-labelledby="ty-dettaglio">
          <h2 id="ty-dettaglio" className="ty-page__h2">Dettaglio dei problemi alti</h2>
          <div className="ty-page__stack">
            {findings.filter(f => f.severity === 'alto').map(f => <FindingCard key={f.id} finding={f} headingLevel={3} />)}
          </div>
        </section>
        <section aria-labelledby="ty-segnalazioni">
          <h2 id="ty-segnalazioni" className="ty-page__h2">Segnalazioni dai contenuti</h2>
          <Notice kind="info" title="Nessuna segnalazione">
            <p>La scansione dei file non ha trovato istruzioni rivolte all’agente né credenziali.</p>
          </Notice>
        </section>
        <p className="ty-page__disclaimer">
          Questo report non certifica la conformità WCAG né agli obblighi normativi (EAA, Legge Stanca): riporta l’esito dei controlli elencati.
        </p>
      </main>
    </div>
}`,...(o=(r=i.parameters)==null?void 0:r.docs)==null?void 0:o.source}}};var l,c,d;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Esecuzione in attesa di conferme',
  render: () => <div className="ty-page">
      <header className="ty-page__header">
        <p className="ty-page__eyebrow">Testy · esecuzione 20261127-1820-portfolio</p>
        <h1 className="ty-page__title">Conferme richieste</h1>
      </header>
      <main className="ty-page__main">
        <RunTimeline steps={runSteps} />
        <section aria-labelledby="ty-squadra">
          <h2 id="ty-squadra" className="ty-page__h2">Subagenti</h2>
          <div className="ty-page__grid">
            {agents.map(a => <AgentCard key={a.name} agent={a} />)}
          </div>
        </section>
        <section aria-labelledby="ty-anteprime">
          <h2 id="ty-anteprime" className="ty-page__h2">Anteprime da confermare</h2>
          <p className="ty-page__lead">Un gruppo alla volta. Niente viene applicato senza il tuo sì.</p>
          <div className="ty-page__grid">
            {previewGroups.map(g => <PreviewGroup key={g.groupId} group={g} />)}
          </div>
        </section>
        <Notice kind="bloccato" source="Hook guard.py" quote="git push origin main">
          <p>Bloccato durante l’applicazione di G1. Alternativa proposta: push sul branch testy-audit e PR in bozza.</p>
        </Notice>
      </main>
    </div>
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};const L=["ReportUnico","EsecuzioneInCorso"];export{t as EsecuzioneInCorso,i as ReportUnico,L as __namedExportsOrder,D as default};

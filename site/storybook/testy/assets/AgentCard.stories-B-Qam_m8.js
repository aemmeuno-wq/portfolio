import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{a}from"./sample-BVXA0hba.js";import{A as E}from"./AgentCard-Cz0JuIsP.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const F={title:"Componenti/AgentCard",component:E,parameters:{docs:{description:{component:'Stato di un subagente (testy-design, testy-access, testy-delivery). Lo stato è in una regione role="status", così il cambio viene annunciato. I blocchi (G6) sono sempre visibili.'}}},args:{agent:a[0]}},e={},s={args:{agent:a[1]}},r={name:"In attesa",args:{agent:a[2]}},t={name:"In corso",args:{agent:{...a[0],status:"in corso",summary:"Scansione Figma: 1.240 nodi su 4.800"}}},o={args:{agent:{...a[1],status:"bloccato",summary:"Nessun risultato prodotto",blockers:["Playwright ha fallito due volte su staging.miaapp.it","Contesto d’uso mancante per il modulo E"]}}},n={name:"La squadra",render:()=>i.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:16},children:a.map(m=>i.jsx(E,{agent:m},m.name))})};var c,p,d;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:"{}",...(d=(p=e.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,g,l;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    agent: agents[1]
  }
}`,...(l=(g=s.parameters)==null?void 0:g.docs)==null?void 0:l.source}}};var y,C,S;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'In attesa',
  args: {
    agent: agents[2]
  }
}`,...(S=(C=r.parameters)==null?void 0:C.docs)==null?void 0:S.source}}};var f,x,I;t.parameters={...t.parameters,docs:{...(f=t.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'In corso',
  args: {
    agent: {
      ...agents[0],
      status: 'in corso',
      summary: 'Scansione Figma: 1.240 nodi su 4.800'
    }
  }
}`,...(I=(x=t.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var b,v,h;o.parameters={...o.parameters,docs:{...(b=o.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    agent: {
      ...agents[1],
      status: 'bloccato',
      summary: 'Nessun risultato prodotto',
      blockers: ['Playwright ha fallito due volte su staging.miaapp.it', 'Contesto d’uso mancante per il modulo E']
    }
  }
}`,...(h=(v=o.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var A,j,q;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'La squadra',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 16
  }}>
      {agents.map(a => <AgentCard key={a.name} agent={a} />)}
    </div>
}`,...(q=(j=n.parameters)==null?void 0:j.docs)==null?void 0:q.source}}};const N=["Completato","Parziale","InAttesa","InCorso","Bloccato","Squadra"];export{o as Bloccato,e as Completato,r as InAttesa,t as InCorso,s as Parziale,n as Squadra,N as __namedExportsOrder,F as default};

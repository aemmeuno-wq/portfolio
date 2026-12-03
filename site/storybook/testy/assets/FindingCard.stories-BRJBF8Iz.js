import{within as T,expect as l,userEvent as F}from"./dist-DH-M5T-F.js";import{f as e}from"./sample-BVXA0hba.js";import{F as L}from"./FindingCard-0aphga3h.js";import"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";import"./ReliabilityTag-BZKgDs8n.js";import"./SeverityBadge-KXAVLRPe.js";const O={title:"Componenti/FindingCard",component:L,parameters:{docs:{description:{component:"Un problema del report unico: ID, gravità, modulo, prova (dove, misurato, atteso), affidabilità, correzione con livello di permesso (G1) e sforzo. I dettagli si aprono con un disclosure accessibile (aria-expanded)."}}},args:{finding:e[0],headingLevel:3}},a={name:"Accessibilità · Alto (misurato)"},i={name:"Accessibilità · Alto (dedotto)",args:{finding:e[1]}},t={name:"Design system · Medio",args:{finding:e[2]}},n={name:"Usabilità · Giudizio",args:{finding:e[4]}},o={name:"Design system · Basso",args:{finding:e[5]}},s={name:"Caso limite · testo lungo",args:{finding:{...e[0],id:"A11Y-014",title:"Il messaggio di conferma della riconciliazione automatica delle fatture non viene annunciato agli screen reader quando l’agente completa il lavoro in background",where:"Inspect › Console di riconciliazione › Pannello laterale “Attività dell’agente” › Notifica di completamento (toast) dopo l’elaborazione di più di 500 fatture"}}},r={name:"Interazione · apri i dettagli",play:async({canvasElement:H})=>{const d=T(H),c=d.getByRole("button",{name:/mostra dettagli/i});await l(c).toHaveAttribute("aria-expanded","false"),await F.click(c),await l(c).toHaveAttribute("aria-expanded","true"),await l(d.getByText(/chi è colpito/i)).toBeVisible()}};var m,g,p;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Accessibilità · Alto (misurato)'
}`,...(p=(g=a.parameters)==null?void 0:g.docs)==null?void 0:p.source}}};var u,f,v;i.parameters={...i.parameters,docs:{...(u=i.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: 'Accessibilità · Alto (dedotto)',
  args: {
    finding: findings[1]
  }
}`,...(v=(f=i.parameters)==null?void 0:f.docs)==null?void 0:v.source}}};var b,A,x;t.parameters={...t.parameters,docs:{...(b=t.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: 'Design system · Medio',
  args: {
    finding: findings[2]
  }
}`,...(x=(A=t.parameters)==null?void 0:A.docs)==null?void 0:x.source}}};var y,z,w;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Usabilità · Giudizio',
  args: {
    finding: findings[4]
  }
}`,...(w=(z=n.parameters)==null?void 0:z.docs)==null?void 0:w.source}}};var D,B,S;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Design system · Basso',
  args: {
    finding: findings[5]
  }
}`,...(S=(B=o.parameters)==null?void 0:B.docs)==null?void 0:S.source}}};var I,h,C;s.parameters={...s.parameters,docs:{...(I=s.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Caso limite · testo lungo',
  args: {
    finding: {
      ...findings[0],
      id: 'A11Y-014',
      title: 'Il messaggio di conferma della riconciliazione automatica delle fatture non viene annunciato agli screen reader quando l’agente completa il lavoro in background',
      where: 'Inspect › Console di riconciliazione › Pannello laterale “Attività dell’agente” › Notifica di completamento (toast) dopo l’elaborazione di più di 500 fatture'
    }
  }
}`,...(C=(h=s.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var E,G,k;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Interazione · apri i dettagli',
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', {
      name: /mostra dettagli/i
    });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText(/chi è colpito/i)).toBeVisible();
  }
}`,...(k=(G=r.parameters)==null?void 0:G.docs)==null?void 0:k.source}}};const j=["AccessibilitaAlto","Dedotto","DesignSystem","Giudizio","Basso","TestoLungo","ApriDettagli"];export{a as AccessibilitaAlto,r as ApriDettagli,o as Basso,i as Dedotto,t as DesignSystem,n as Giudizio,s as TestoLungo,j as __namedExportsOrder,O as default};

import{within as a,userEvent as t,waitFor as G,expect as e,fn as w}from"./dist-DH-M5T-F.js";import{p as P}from"./sample-BVXA0hba.js";import{P as _}from"./PreviewGroup-CYkO8RI3.js";import"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";import"./index-G8LIXM5I.js";import"./_commonjsHelpers-CqkleIqs.js";const M={title:"Componenti/PreviewGroup",component:_,parameters:{docs:{description:{component:"Anteprima di un gruppo di azioni preparato da testy-delivery (G1). Niente si applica senza conferma: il dialog nativo intrappola il focus, si chiude con Esc, restituisce il focus al bottone e abilita “Approva” solo dopo aver spuntato la revisione. L’impronta lega l’approvazione all’elenco esatto mostrato."}}},args:{group:P[0],onApprove:w(),onDiscard:w()}},i={name:"Annotazioni Figma · in attesa"},s={args:{group:P[1]}},c={args:{initialState:"approvato"}},p={args:{initialState:"scartato"}},l={name:"Interazione · approva un gruppo",play:async({canvasElement:o,args:u})=>{const n=a(o),d=a(o.ownerDocument.body),r=n.getByRole("button",{name:/rivedi e approva/i});await t.click(r);const g=await d.findByRole("dialog",{name:/approvare il gruppo g1/i}),v=a(g).getByRole("button",{name:/approva g1/i});await e(v).toBeDisabled(),await t.click(a(g).getByRole("checkbox",{name:/ho rivisto/i})),await e(v).toBeEnabled(),await t.click(v),await e(u.onApprove).toHaveBeenCalledTimes(1),await G(()=>e(n.getByRole("status")).toHaveTextContent("Approvato"))}},m={name:"Interazione · Esc chiude e restituisce il focus",play:async({canvasElement:o,args:u})=>{const n=a(o),d=a(o.ownerDocument.body),r=n.getByRole("button",{name:/rivedi e approva/i});await t.click(r),await d.findByRole("dialog"),await t.keyboard("{Escape}"),await G(()=>e(r).toHaveFocus()),await e(u.onApprove).not.toHaveBeenCalled()}};var y,b,E;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Annotazioni Figma · in attesa'
}`,...(E=(b=i.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};var B,A,h;s.parameters={...s.parameters,docs:{...(B=s.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    group: previewGroups[1]
  }
}`,...(h=(A=s.parameters)==null?void 0:A.docs)==null?void 0:h.source}}};var R,f,k;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    initialState: 'approvato'
  }
}`,...(k=(f=c.parameters)==null?void 0:f.docs)==null?void 0:k.source}}};var x,F,z;p.parameters={...p.parameters,docs:{...(x=p.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    initialState: 'scartato'
  }
}`,...(z=(F=p.parameters)==null?void 0:F.docs)==null?void 0:z.source}}};var S,C,D;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Interazione · approva un gruppo',
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: /rivedi e approva/i
    });
    await userEvent.click(trigger);
    const dialog = await body.findByRole('dialog', {
      name: /approvare il gruppo g1/i
    });
    const approve = within(dialog).getByRole('button', {
      name: /approva g1/i
    });
    await expect(approve).toBeDisabled();
    await userEvent.click(within(dialog).getByRole('checkbox', {
      name: /ho rivisto/i
    }));
    await expect(approve).toBeEnabled();
    await userEvent.click(approve);
    await expect(args.onApprove).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Approvato'));
  }
}`,...(D=(C=l.parameters)==null?void 0:C.docs)==null?void 0:D.source}}};var H,I,T;m.parameters={...m.parameters,docs:{...(H=m.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Interazione · Esc chiude e restituisce il focus',
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', {
      name: /rivedi e approva/i
    });
    await userEvent.click(trigger);
    await body.findByRole('dialog');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
    await expect(args.onApprove).not.toHaveBeenCalled();
  }
}`,...(T=(I=m.parameters)==null?void 0:I.docs)==null?void 0:T.source}}};const Q=["AnnotazioniFigma","Ticket","Approvato","Scartato","FlussoDiApprovazione","EscChiudeERestituisceIlFocus"];export{i as AnnotazioniFigma,c as Approvato,m as EscChiudeERestituisceIlFocus,l as FlussoDiApprovazione,p as Scartato,s as Ticket,Q as __namedExportsOrder,M as default};

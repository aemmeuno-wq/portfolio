import{j as e}from"./jsx-runtime-DSvmvvsx.js";import"./index-B0WjJBI_.js";import"./_commonjsHelpers-CqkleIqs.js";const w={title:"Foundations/Carbon tokens"},v={Background:["--cds-background","--cds-layer-01","--cds-layer-02","--cds-field-01","--cds-layer-selected-01"],Text:["--cds-text-primary","--cds-text-secondary","--cds-text-helper","--cds-link-primary","--cds-text-error"],Interactive:["--cds-button-primary","--cds-button-primary-hover","--cds-button-secondary","--cds-focus","--cds-interactive"],Support:["--cds-support-success","--cds-support-warning","--cds-support-error","--cds-support-info"],"Notification backgrounds":["--cds-notification-background-success","--cds-notification-background-warning","--cds-notification-background-error","--cds-notification-background-info"],Tags:["--cds-tag-background-red","--cds-tag-background-green","--cds-tag-background-blue","--cds-tag-background-gray"]},b=({v:n})=>e.jsxs("div",{style:{background:"var(--cds-layer-01)",border:"1px solid var(--cds-border-subtle-01)"},children:[e.jsx("div",{style:{height:56,background:`var(${n})`,borderBottom:"1px solid var(--cds-border-subtle-01)"}}),e.jsx("code",{style:{display:"block",padding:8,fontFamily:"IBM Plex Mono, monospace",fontSize:12},children:n})]}),o=()=>e.jsx("div",{style:{display:"grid",gap:32},children:Object.entries(v).map(([n,t])=>e.jsxs("section",{children:[e.jsx("h2",{style:{fontWeight:400,fontSize:20,margin:"0 0 12px"},children:n}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:12},children:t.map(s=>e.jsx(b,{v:s},s))})]},n))}),k=[["01","0.125rem",2],["02","0.25rem",4],["03","0.5rem",8],["04","0.75rem",12],["05","1rem",16],["06","1.5rem",24],["07","2rem",32],["08","2.5rem",40],["09","3rem",48],["10","4rem",64]],i=()=>e.jsx("div",{style:{display:"grid",gap:8},children:k.map(([n,t,s])=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[e.jsxs("code",{style:{width:200,fontFamily:"IBM Plex Mono, monospace",fontSize:12},children:["spacing-",n," · ",t," · ",s,"px"]}),e.jsx("div",{style:{height:16,width:s,background:"var(--cds-interactive)"}})]},n))}),S=[["heading-05",32,40,400,0,"Release v4.2.0"],["heading-04",28,36,400,0,"Quality gate"],["heading-03",20,28,400,0,"Quality gate criteria"],["heading-02",16,24,600,0,"Release decision"],["heading-01",14,20,600,.16,"Suite name"],["body-01",14,20,400,.16,"No response after 20 s from the 3DS authentication page."],["label-01",12,16,400,.32,"Visible to the whole QA team."],["code-02",14,20,400,.32,"TC-0055 · 860 ms"]],r=()=>e.jsx("div",{style:{display:"grid",gap:16},children:S.map(([n,t,s,u,x,f])=>e.jsxs("p",{style:{margin:0,fontSize:t,lineHeight:s+"px",fontWeight:u,letterSpacing:x,fontFamily:n.startsWith("code")?"IBM Plex Mono, monospace":void 0},children:[e.jsxs("code",{style:{display:"inline-block",width:220,fontFamily:"IBM Plex Mono, monospace",fontSize:12,fontWeight:400,letterSpacing:0,color:"var(--cds-text-secondary)"},children:[n," · ",t,"/",s]}),f]},n))});o.__docgenInfo={description:"",methods:[],displayName:"Colors"};i.__docgenInfo={description:"",methods:[],displayName:"Spacing"};r.__docgenInfo={description:"",methods:[],displayName:"Typography"};var a,d,c;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`() => <div style={{
  display: 'grid',
  gap: 32
}}>
    {Object.entries(groups).map(([g, list]) => <section key={g}>
        <h2 style={{
      fontWeight: 400,
      fontSize: 20,
      margin: '0 0 12px'
    }}>{g}</h2>
        <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      gap: 12
    }}>
          {list.map(v => <Swatch key={v} v={v} />)}
        </div>
      </section>)}
  </div>`,...(c=(d=o.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var l,p,g;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:`() => <div style={{
  display: 'grid',
  gap: 8
}}>
    {SPACING.map(([n, rem, px]) => <div key={n} style={{
    display: 'flex',
    alignItems: 'center',
    gap: 16
  }}>
        <code style={{
      width: 200,
      fontFamily: 'IBM Plex Mono, monospace',
      fontSize: 12
    }}>spacing-{n} · {rem} · {px}px</code>
        <div style={{
      height: 16,
      width: px,
      background: 'var(--cds-interactive)'
    }} />
      </div>)}
  </div>`,...(g=(p=i.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var m,y,h;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`() => <div style={{
  display: 'grid',
  gap: 16
}}>
    {TYPE.map(([token, size, lh, w, ls, text]) => <p key={token} style={{
    margin: 0,
    fontSize: size,
    lineHeight: lh + 'px',
    fontWeight: w,
    letterSpacing: ls,
    fontFamily: token.startsWith('code') ? 'IBM Plex Mono, monospace' : undefined
  }}>
        <code style={{
      display: 'inline-block',
      width: 220,
      fontFamily: 'IBM Plex Mono, monospace',
      fontSize: 12,
      fontWeight: 400,
      letterSpacing: 0,
      color: 'var(--cds-text-secondary)'
    }}>{token} · {size}/{lh}</code>
        {text}
      </p>)}
  </div>`,...(h=(y=r.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};const z=["Colors","Spacing","Typography"];export{o as Colors,i as Spacing,r as Typography,z as __namedExportsOrder,w as default};

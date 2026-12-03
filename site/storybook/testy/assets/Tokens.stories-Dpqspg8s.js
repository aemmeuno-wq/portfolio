import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import"./index-yBjzXJbu.js";const b={title:"Fondamenta/Token",parameters:{docs:{description:{component:"Token di Testy definiti in src/styles/tokens.css. I rapporti di contrasto sono calcolati con scripts/check-contrast.mjs."}}}},v=[["--ty-color-bg","Sfondo app"],["--ty-color-surface","Superficie"],["--ty-color-surface-sunken","Superficie incassata"],["--ty-color-text","Testo"],["--ty-color-text-secondary","Testo secondario"],["--ty-color-border","Bordo decorativo"],["--ty-color-border-strong","Bordo funzionale"],["--ty-color-interactive","Interattivo / focus"]],o={render:()=>r.jsx("ul",{style:{listStyle:"none",padding:0,margin:0,display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:16},children:v.map(([e,s])=>r.jsxs("li",{style:{border:"1px solid var(--ty-color-border)",borderRadius:8,overflow:"hidden",background:"var(--ty-color-surface)"},children:[r.jsx("div",{style:{height:56,background:`var(${e})`,borderBottom:"1px solid var(--ty-color-border)"}}),r.jsxs("div",{style:{padding:12},children:[r.jsx("strong",{style:{display:"block",fontSize:14},children:s}),r.jsx("code",{style:{fontSize:12},children:e})]})]},e))})},x=["critico","alto","medio","basso"],t={name:"Gravità",render:()=>r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(200px, 1fr))",gap:16},children:x.map(e=>r.jsxs("div",{style:{padding:16,borderRadius:8,border:`1px solid var(--ty-sev-${e}-border)`,background:`var(--ty-sev-${e}-bg)`,color:`var(--ty-sev-${e}-fg)`},children:[r.jsx("strong",{style:{textTransform:"capitalize"},children:e}),r.jsx("div",{style:{fontSize:12},children:r.jsxs("code",{children:["--ty-sev-",e,"-fg / -bg / -border"]})})]},e))})},n={render:()=>r.jsx("div",{style:{display:"grid",gap:8},children:[["2xl","Titolo pagina"],["xl","Titolo sezione"],["lg","Titolo card"],["md","Corpo del testo"],["sm","Testo di supporto e tabelle"],["xs","Metadati"]].map(([e,s])=>r.jsxs("p",{style:{margin:0,fontSize:`var(--ty-text-${e})`},children:[s," ",r.jsxs("code",{style:{fontSize:12},children:["--ty-text-",e]})]},e))})};var a,i,d;o.parameters={...o.parameters,docs:{...(a=o.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => <ul style={{
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: 16
  }}>
      {swatches.map(([v, label]) => <li key={v} style={{
      border: '1px solid var(--ty-color-border)',
      borderRadius: 8,
      overflow: 'hidden',
      background: 'var(--ty-color-surface)'
    }}>
          <div style={{
        height: 56,
        background: \`var(\${v})\`,
        borderBottom: '1px solid var(--ty-color-border)'
      }} />
          <div style={{
        padding: 12
      }}>
            <strong style={{
          display: 'block',
          fontSize: 14
        }}>{label}</strong>
            <code style={{
          fontSize: 12
        }}>{v}</code>
          </div>
        </li>)}
    </ul>
}`,...(d=(i=o.parameters)==null?void 0:i.docs)==null?void 0:d.source}}};var l,c,p;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: 'Gravità',
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: 16
  }}>
      {sev.map(s => <div key={s} style={{
      padding: 16,
      borderRadius: 8,
      border: \`1px solid var(--ty-sev-\${s}-border)\`,
      background: \`var(--ty-sev-\${s}-bg)\`,
      color: \`var(--ty-sev-\${s}-fg)\`
    }}>
          <strong style={{
        textTransform: 'capitalize'
      }}>{s}</strong>
          <div style={{
        fontSize: 12
      }}><code>--ty-sev-{s}-fg / -bg / -border</code></div>
        </div>)}
    </div>
}`,...(p=(c=t.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var y,g,m;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gap: 8
  }}>
      {[['2xl', 'Titolo pagina'], ['xl', 'Titolo sezione'], ['lg', 'Titolo card'], ['md', 'Corpo del testo'], ['sm', 'Testo di supporto e tabelle'], ['xs', 'Metadati']].map(([k, l]) => <p key={k} style={{
      margin: 0,
      fontSize: \`var(--ty-text-\${k})\`
    }}>
          {l} <code style={{
        fontSize: 12
      }}>--ty-text-{k}</code>
        </p>)}
    </div>
}`,...(m=(g=n.parameters)==null?void 0:g.docs)==null?void 0:m.source}}};const h=["Colori","Gravita","Tipografia"];export{o as Colori,t as Gravita,n as Tipografia,h as __namedExportsOrder,b as default};

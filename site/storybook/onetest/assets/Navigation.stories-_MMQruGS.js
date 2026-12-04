import{j as e}from"./jsx-runtime-DSvmvvsx.js";import{r as x}from"./index-B0WjJBI_.js";import"./ot-nnQNizOW.js";import{H as o,N as A}from"./data-CKXB7MGm.js";import{P as h,H as f,e as N,U as H,f as b,g as j}from"./index-7svELAbF.js";import"./_commonjsHelpers-CqkleIqs.js";import"./bucket-6-DWIaj0EZ.js";import"./index-B453ruxQ.js";import"./index-Dif16jpf.js";const I={title:"Components/Navigation"},r=()=>{const[s,S]=x.useState("gate");return e.jsx("div",{style:{height:480,display:"flex"},children:e.jsx(j,{items:A,current:s,onSelect:S})})},a={args:{current:2},argTypes:{current:{control:{type:"range",min:1,max:4}}},render:s=>e.jsx(h,{steps:["Setup","Test cases","Schedule"],current:s.current})},t={parameters:{layout:"fullscreen"},render:()=>e.jsxs(f,{children:[e.jsx(o,{"aria-label":"Notifications",children:e.jsx(N,{size:20})}),e.jsx(o,{"aria-label":"Account",children:e.jsx(H,{size:20})}),e.jsx(o,{"aria-label":"All products",tooltipAlignment:"end",children:e.jsx(b,{size:20})})]})};r.__docgenInfo={description:"",methods:[],displayName:"SideNavigation"};var n,i,c;r.parameters={...r.parameters,docs:{...(n=r.parameters)==null?void 0:n.docs,source:{originalSource:`() => {
  const [cur, setCur] = useState('gate');
  return <div style={{
    height: 480,
    display: 'flex'
  }}>
      <SideNav items={NAV} current={cur} onSelect={setCur} />
    </div>;
}`,...(c=(i=r.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,d,p;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    current: 2
  },
  argTypes: {
    current: {
      control: {
        type: 'range',
        min: 1,
        max: 4
      }
    }
  },
  render: args => <ProgressIndicator steps={['Setup', 'Test cases', 'Schedule']} current={args.current} />
}`,...(p=(d=a.parameters)==null?void 0:d.docs)==null?void 0:p.source}}};var u,m,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <Header>
      <HeaderGlobalAction aria-label="Notifications"><Notification size={20} /></HeaderGlobalAction>
      <HeaderGlobalAction aria-label="Account"><UserAvatar size={20} /></HeaderGlobalAction>
      <HeaderGlobalAction aria-label="All products" tooltipAlignment="end"><Switcher size={20} /></HeaderGlobalAction>
    </Header>
}`,...(g=(m=t.parameters)==null?void 0:m.docs)==null?void 0:g.source}}};const U=["SideNavigation","Progress","ShellHeader"];export{a as Progress,t as ShellHeader,r as SideNavigation,U as __namedExportsOrder,I as default};

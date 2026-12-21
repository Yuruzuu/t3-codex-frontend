import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{VR as t,WR as n,XH as r,YH as i,Z as a,ZH as o,nU as s,rU as c,sU as l,tU as u}from"./ownerWindow-D8Ib5isf.js";import{t as d}from"./previewHtml-C0-ppLqd.js";import{o as f}from"./fileSurfaceChrome-bLGUYWQi.js";var p=e(u(),1),m=n(),h=`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'none'; font-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
    />
    <style>
      @font-face {
        font-family: preview;
        src: url("__font__");
      }
      html {
        color-scheme: __theme__;
        background: __background__;
        color: __foreground__;
      }
      __css__
    </style>
  </head>
  <body>
    <h1>__heading__</h1>
    <p>
      ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 !?&amp;@#%(){}[]
    </p>
    <p class="size-12"><small>12 px</small>__sample__</p>
    <p class="size-16"><small>16 px</small>__sample__</p>
    <p><small>24 px</small>__sample__</p>
    <p class="size-40"><small>40 px</small>__sample__</p>
    <p class="size-64"><small>64 px</small>__sample__</p>
  </body>
</html>
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(s(),1),v=0xa00000;async function y(e,t){let n=await c(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(l(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(l(`Font previews are limited to 10 MB.`)));let i=r.body?.getReader();if(!i)throw Error(n(l(`The font is unavailable.`)));let a=[],o=0;try{for(;;){let{done:e,value:t}=await i.read();if(e)break;if(o+=t.length,o>v)throw Error(n(l(`Font previews are limited to 10 MB.`)));a.push(t)}}finally{await i.cancel()}let s=new Blob(a);return await new FontFace(`file-preview`,await s.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(l(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(s)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let n=(0,m.c)(28),s=i(),c;n[0]===s?c=n[1]:(c=()=>s,n[0]=s,n[1]=c);let u=(0,p.useEffectEvent)(c),v=r(),{theme:x,resolvedTheme:C,themeHalves:w}=a(),[T,E]=(0,p.useState)(b),[D,O]=T,k;n[2]===Symbol.for(`react.memo_cache_sentinel`)?(k=()=>{E(b())},n[2]=k):k=n[2];let A;n[3]!==C||n[4]!==x||n[5]!==w?(A=[x,C,w],n[3]=C,n[4]=x,n[5]=w,n[6]=A):A=n[6],(0,p.useEffect)(k,A);let[j,M]=(0,p.useState)(null),[N,P]=(0,p.useState)(null),F;n[7]!==e.src||n[8]!==u?(F=()=>{let n=new AbortController,r=setTimeout(()=>{P(u()(l(`The font took too long to load.`))),n.abort()},3e4);return y(e.src,n.signal).then(e=>{n.signal.aborted||M(e)}).catch(e=>{n.signal.aborted||P(t(e,u())??u()(l(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(r)),()=>{n.abort(),clearTimeout(r)}},n[7]=e.src,n[8]=u,n[9]=F):F=n[9];let I;if(n[10]===e.src?I=n[11]:(I=[e.src],n[10]=e.src,n[11]=I),(0,p.useEffect)(F,I),N){let e;n[12]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(`p`,{className:`text-sm font-medium`,children:(0,_.jsx)(o,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),n[12]=e):e=n[12];let t;n[13]!==N||n[14]!==v?(t=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:N}),n[13]=N,n[14]=v,n[15]=t):t=n[15];let r;return n[16]===t?r=n[17]:(r=(0,_.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,(0,_.jsx)(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:t})]}),n[16]=t,n[17]=r),r}if(!j){let e;return n[18]===Symbol.for(`react.memo_cache_sentinel`)?(e=(0,_.jsx)(f,{}),n[18]=e):e=n[18],e}let L=S,R;n[19]!==D||n[20]!==j||n[21]!==O||n[22]!==v||n[23]!==C?(R=d(h,{css:g,font:j,theme:C,background:D,foreground:O,heading:L(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:L(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),n[19]=D,n[20]=j,n[21]=O,n[22]=v,n[23]=C,n[24]=R):R=n[24];let z=R,B;return n[25]!==e.name||n[26]!==z?(B=(0,_.jsx)(`iframe`,{title:e.name,srcDoc:z,sandbox:``,className:`min-h-0 flex-1 border-0`}),n[25]=e.name,n[26]=z,n[27]=B):B=n[27],B}function S(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};
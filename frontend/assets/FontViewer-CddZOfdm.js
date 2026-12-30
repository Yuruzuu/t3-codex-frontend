import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$ as t,OW as n,_Y as r,dY as i,eY as a,fY as o,nY as s,tY as c,uY as l,wW as u}from"./ownerWindow-DFsXR5GQ.js";import{t as d}from"./previewHtml-CEvPNfyC.js";import{o as f}from"./fileSurfaceChrome-Cj4EHfQd.js";var p=e(l(),1),m=n(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(i(),1),v=0xa00000;async function y(e,t){let n=await o(),i=await fetch(e,{signal:t});if(!i.ok)throw Error(n(r(`The font could not be loaded.`)));if(Number(i.headers.get(`content-length`))>v)throw Error(n(r(`Font previews are limited to 10 MB.`)));let a=i.body?.getReader();if(!a)throw Error(n(r(`The font is unavailable.`)));let s=[],c=0;try{for(;;){let{done:e,value:t}=await a.read();if(e)break;if((c+=t.length)>v)throw Error(n(r(`Font previews are limited to 10 MB.`)));s.push(t)}}finally{await a.cancel()}let l=new Blob(s);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let i=new FileReader;i.addEventListener(`load`,()=>e(String(i.result)),{once:!0}),i.addEventListener(`error`,()=>t(Error(n(r(`The font could not be decoded.`)))),{once:!0}),i.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let n=m.c(31),r=a(),i;n[0]===r?i=n[1]:(i=function(e){return()=>e}(r),n[0]=r,n[1]=i);let o=p.useEffectEvent(i),l;n[2]===e?l=n[3]:(l=function(e){return()=>e.onLoad?.()}(e),n[2]=e,n[3]=l);let u=p.useEffectEvent(l),v=c(),{theme:y,resolvedTheme:x,themeHalves:w}=t(),[T,E]=p.useState(b),[D,O]=T,k,A;n[4]===Symbol.for(`react.memo_cache_sentinel`)?(k=function(e){return()=>{e(b())}}(E),n[4]=k):k=n[4],n[5]!==x||n[6]!==y||n[7]!==w?(A=[y,x,w],n[5]=x,n[6]=y,n[7]=w,n[8]=A):A=n[8],p.useEffect(k,A);let[j,M]=p.useState(null),[N,P]=p.useState(null),F,I;if(n[9]!==u||n[10]!==e.src||n[11]!==o?(F=S(e,P,o,M,u),n[9]=u,n[10]=e.src,n[11]=o,n[12]=F):F=n[12],n[13]===e.src?I=n[14]:(I=[e.src],n[13]=e.src,n[14]=I),p.useEffect(F,I),N){let e,t,r;return n[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=_.jsx(`p`,{className:`text-sm font-medium`,children:_.jsx(s,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),n[15]=e):e=n[15],n[16]!==N||n[17]!==v?(t=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:N}),n[16]=N,n[17]=v,n[18]=t):t=n[18],n[19]===t?r=n[20]:(r=_.jsxs(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,_.jsx(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:t})]}),n[19]=t,n[20]=r),r}if(!j){let e;return n[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=_.jsx(f,{}),n[21]=e):e=n[21],e}let L=C,R;n[22]!==D||n[23]!==j||n[24]!==O||n[25]!==v||n[26]!==x?(R=d(h,{css:g,font:j,theme:x,background:D,foreground:O,heading:L(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:L(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),n[22]=D,n[23]=j,n[24]=O,n[25]=v,n[26]=x,n[27]=R):R=n[27];let z=R,B;return n[28]!==e.name||n[29]!==z?(B=_.jsx(`iframe`,{title:e.name,srcDoc:z,sandbox:``,className:`min-h-0 flex-1 border-0`}),n[28]=e.name,n[29]=z,n[30]=B):B=n[30],B}function S(e,t,n,i,a){return()=>{let o=new AbortController,s=setTimeout(()=>{t(n()(r(`The font took too long to load.`))),o.abort()},3e4);return y(e.src,o.signal).then(e=>{o.signal.aborted||(i(e),a())}).catch(e=>{o.signal.aborted||t(u(e,n())??n()(r(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(s)),()=>{o.abort(),clearTimeout(s)}}}function C(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};
//# sourceMappingURL=FontViewer-CddZOfdm.js.map
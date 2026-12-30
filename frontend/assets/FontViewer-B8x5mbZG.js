import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$ as t,$J as n,CW as r,DW as i,dY as a,eY as o,gY as s,lY as c,tY as l,uY as u}from"./ownerWindow-CwCwmmvl.js";import{t as d}from"./previewHtml-CEvPNfyC.js";import{o as f}from"./fileSurfaceChrome-D8vOqT4S.js";var p=e(c(),1),m=i(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(u(),1),v=0xa00000;async function y(e,t){let n=await a(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(s(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));let i=r.body?.getReader();if(!i)throw Error(n(s(`The font is unavailable.`)));let o=[],c=0;try{for(;;){let{done:e,value:t}=await i.read();if(e)break;if((c+=t.length)>v)throw Error(n(s(`Font previews are limited to 10 MB.`)));o.push(t)}}finally{await i.cancel()}let l=new Blob(o);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(s(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let r=m.c(31),i=n(),a;r[0]===i?a=r[1]:(a=function(e){return()=>e}(i),r[0]=i,r[1]=a);let s=p.useEffectEvent(a),c;r[2]===e?c=r[3]:(c=function(e){return()=>e.onLoad?.()}(e),r[2]=e,r[3]=c);let u=p.useEffectEvent(c),v=o(),{theme:y,resolvedTheme:x,themeHalves:w}=t(),[T,E]=p.useState(b),[D,O]=T,k,A;r[4]===Symbol.for(`react.memo_cache_sentinel`)?(k=function(e){return()=>{e(b())}}(E),r[4]=k):k=r[4],r[5]!==x||r[6]!==y||r[7]!==w?(A=[y,x,w],r[5]=x,r[6]=y,r[7]=w,r[8]=A):A=r[8],p.useEffect(k,A);let[j,M]=p.useState(null),[N,P]=p.useState(null),F,I;if(r[9]!==u||r[10]!==e.src||r[11]!==s?(F=S(e,P,s,M,u),r[9]=u,r[10]=e.src,r[11]=s,r[12]=F):F=r[12],r[13]===e.src?I=r[14]:(I=[e.src],r[13]=e.src,r[14]=I),p.useEffect(F,I),N){let e,t,n;return r[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=_.jsx(`p`,{className:`text-sm font-medium`,children:_.jsx(l,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),r[15]=e):e=r[15],r[16]!==N||r[17]!==v?(t=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:N}),r[16]=N,r[17]=v,r[18]=t):t=r[18],r[19]===t?n=r[20]:(n=_.jsxs(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,_.jsx(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:t})]}),r[19]=t,r[20]=n),n}if(!j){let e;return r[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=_.jsx(f,{}),r[21]=e):e=r[21],e}let L=C,R;r[22]!==D||r[23]!==j||r[24]!==O||r[25]!==v||r[26]!==x?(R=d(h,{css:g,font:j,theme:x,background:D,foreground:O,heading:L(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:L(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),r[22]=D,r[23]=j,r[24]=O,r[25]=v,r[26]=x,r[27]=R):R=r[27];let z=R,B;return r[28]!==e.name||r[29]!==z?(B=_.jsx(`iframe`,{title:e.name,srcDoc:z,sandbox:``,className:`min-h-0 flex-1 border-0`}),r[28]=e.name,r[29]=z,r[30]=B):B=r[30],B}function S(e,t,n,i,a){return()=>{let o=new AbortController,c=setTimeout(()=>{t(n()(s(`The font took too long to load.`))),o.abort()},3e4);return y(e.src,o.signal).then(e=>{o.signal.aborted||(i(e),a())}).catch(e=>{o.signal.aborted||t(r(e,n())??n()(s(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(c)),()=>{o.abort(),clearTimeout(c)}}}function C(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};
//# sourceMappingURL=FontViewer-B8x5mbZG.js.map
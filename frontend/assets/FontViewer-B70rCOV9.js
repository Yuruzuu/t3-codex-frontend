import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{DY as t,EY as n,JW as r,NY as i,OY as a,QW as o,_Y as s,et as c,gY as l,vY as u}from"./selectAll-CReK7BmP.js";import{t as d}from"./previewHtml-CEvPNfyC.js";import{s as f}from"./OfficeFilePreview-B2xdMsE7.js";var p=e(n(),1),m=o(),h=`<!doctype html>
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
`,g=`body{overflow-wrap:anywhere;margin:0;padding:32px;font-family:preview}h1{font-size:40px;font-weight:400}p{font-size:24px;line-height:1.4}small{opacity:.6;margin-bottom:8px;font:12px monospace;display:block}.size-12{font-size:12px}.size-16{font-size:16px}.size-40{font-size:40px}.size-64{font-size:64px}`,_=e(t(),1),v=0xa00000;async function y(e,t){let n=await a(),r=await fetch(e,{signal:t});if(!r.ok)throw Error(n(i(`The font could not be loaded.`)));if(Number(r.headers.get(`content-length`))>v)throw Error(n(i(`Font previews are limited to 10 MB.`)));let o=r.body?.getReader();if(!o)throw Error(n(i(`The font is unavailable.`)));let s=[],c=0;try{for(;;){let{done:e,value:t}=await o.read();if(e)break;if((c+=t.length)>v)throw Error(n(i(`Font previews are limited to 10 MB.`)));s.push(t)}}finally{await o.cancel()}let l=new Blob(s);return await new FontFace(`file-preview`,await l.arrayBuffer()).load(),await new Promise((e,t)=>{let r=new FileReader;r.addEventListener(`load`,()=>e(String(r.result)),{once:!0}),r.addEventListener(`error`,()=>t(Error(n(i(`The font could not be decoded.`)))),{once:!0}),r.readAsDataURL(l)})}var b=(e=getComputedStyle(document.documentElement))=>[e.getPropertyValue(`--background`),e.getPropertyValue(`--foreground`)];function x(e){let t=m.c(31),n=l(),r;t[0]===n?r=t[1]:(r=function(e){return()=>e}(n),t[0]=n,t[1]=r);let i=p.useEffectEvent(r),a;t[2]===e?a=t[3]:(a=function(e){return()=>e.onLoad?.()}(e),t[2]=e,t[3]=a);let o=p.useEffectEvent(a),v=s(),{theme:y,resolvedTheme:x,themeHalves:w}=c(),[T,E]=p.useState(b),[D,O]=T,k,A;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(k=function(e){return()=>{e(b())}}(E),t[4]=k):k=t[4],t[5]!==x||t[6]!==y||t[7]!==w?(A=[y,x,w],t[5]=x,t[6]=y,t[7]=w,t[8]=A):A=t[8],p.useEffect(k,A);let[j,M]=p.useState(null),[N,P]=p.useState(null),F,I;if(t[9]!==o||t[10]!==e.src||t[11]!==i?(F=S(e,P,i,M,o),t[9]=o,t[10]=e.src,t[11]=i,t[12]=F):F=t[12],t[13]===e.src?I=t[14]:(I=[e.src],t[13]=e.src,t[14]=I),p.useEffect(F,I),N){let e,n,r;return t[15]===Symbol.for(`react.memo_cache_sentinel`)?(e=_.jsx(`p`,{className:`text-sm font-medium`,children:_.jsx(u,{_hash:`b6b07d6a9d9ac3d8`,children:`No preview for this file`})}),t[15]=e):e=t[15],t[16]!==N||t[17]!==v?(n=v({$_hash:`924d45f1b5ad9588`,$_tree:[[`error`],` Save it to open in another app.`]},{error:N}),t[16]=N,t[17]=v,t[18]=n):n=t[18],t[19]===n?r=t[20]:(r=_.jsxs(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-1 px-6 text-center`,children:[e,_.jsx(`p`,{className:`max-w-sm text-xs leading-relaxed text-muted-foreground`,children:n})]}),t[19]=n,t[20]=r),r}if(!j){let e;return t[21]===Symbol.for(`react.memo_cache_sentinel`)?(e=_.jsx(f,{}),t[21]=e):e=t[21],e}let L=C,R;t[22]!==D||t[23]!==j||t[24]!==O||t[25]!==v||t[26]!==x?(R=d(h,{css:g,font:j,theme:x,background:D,foreground:O,heading:L(v({$_hash:`e26efca047ed0020`,$_tree:`Font preview`})),sample:L(v({$_hash:`570fc00b92df0235`,$_tree:`The quick brown fox jumps over the lazy dog.`}))}),t[22]=D,t[23]=j,t[24]=O,t[25]=v,t[26]=x,t[27]=R):R=t[27];let z=R,B;return t[28]!==e.name||t[29]!==z?(B=_.jsx(`iframe`,{title:e.name,srcDoc:z,sandbox:``,className:`min-h-0 flex-1 border-0`}),t[28]=e.name,t[29]=z,t[30]=B):B=t[30],B}function S(e,t,n,a,o){return()=>{let s=new AbortController,c=setTimeout(()=>{t(n()(i(`The font took too long to load.`))),s.abort()},3e4);return y(e.src,s.signal).then(e=>{s.signal.aborted||(a(e),o())}).catch(e=>{s.signal.aborted||t(r(e,n())??n()(i(`The font is damaged or unsupported.`)))}).finally(()=>clearTimeout(c)),()=>{s.abort(),clearTimeout(c)}}}function C(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}export{x as default};
//# sourceMappingURL=FontViewer-B70rCOV9.js.map
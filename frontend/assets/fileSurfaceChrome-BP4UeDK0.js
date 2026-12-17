import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Gl as t,TO as n,Vu as r,a as i,cV as a,ft as o,kB as s,lV as c,lt as l,mV as u,pV as d,r as f,rd as p,sV as m,vD as h,xo as g}from"./ownerWindow-CxNOFTY6.js";import{r as _}from"./filePreview-CAJqvL5o.js";var v=s(),y=e(d(),1),b=e(u(),1),x=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,S=`data-file-link-reveal`,C=`
  ${i}

  diffs-container {
    --diffs-bg: var(--code-background, var(--background)) !important;
    --diffs-light-bg: var(--code-background, var(--background)) !important;
    --diffs-dark-bg: var(--code-background, var(--background)) !important;
    background-color: var(--code-background, var(--background)) !important;
    color: var(--code-foreground, var(--foreground)) !important;
  }

  /* Tint through --diffs-line-bg, not background-color. The editor paints row
     tints on a layer below its text selection; a background on the row itself
     covers the selection and makes selected text on this line invisible. */
  [${S}][data-line] {
    --diffs-line-bg: light-dark(
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 82%,
        var(--diffs-bg-selection-override, var(--diffs-selection-base))
      ),
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 75%,
        var(--diffs-bg-selection-override, var(--diffs-selection-base))
      )
    ) !important;
  }

  [${S}][data-column-number] {
    background-color: light-dark(
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 75%,
        var(--diffs-bg-selection-number-override, var(--diffs-selection-base))
      ),
      color-mix(
        in lab,
        var(--diffs-computed-diff-line-bg) 60%,
        var(--diffs-bg-selection-number-override, var(--diffs-selection-base))
      )
    ) !important;
    color: var(--diffs-selection-number-fg) !important;
  }
`;function w(e){let n=(0,v.c)(11),r=e.pressed,i=e.disabled??!1,a=i&&e.focusableWhenDisabled===!0,o;n[0]!==i||n[1]!==a||n[2]!==r||n[3]!==e.children||n[4]!==e.disabled||n[5]!==e.label||n[6]!==e.onPress?(o=r===void 0?(0,b.jsx)(p,{type:`button`,className:`shrink-0`,disabled:i&&!a,"aria-disabled":a||void 0,onClick:a?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,b.jsx)(l,{className:`shrink-0`,pressed:r,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),n[0]=i,n[1]=a,n[2]=r,n[3]=e.children,n[4]=e.disabled,n[5]=e.label,n[6]=e.onPress,n[7]=o):o=n[7];let s;return n[8]!==e.label||n[9]!==o?(s=(0,b.jsx)(t,{render:o,label:e.label}),n[8]=e.label,n[9]=o,n[10]=s):s=n[10],s}function T(e){let t=(0,v.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,b.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function E(e){let t=(0,v.c)(8),n=a(),i;t[0]===n?i=t[1]:(i=n({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=n,t[1]=i);let o;t[2]===e.className?o=t[3]:(o=g(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=o);let s;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,b.jsx)(r,{size:`lg`}),t[4]=s):s=t[4];let c;return t[5]!==i||t[6]!==o?(c=(0,b.jsx)(`div`,{role:`status`,"aria-label":i,className:o,children:s}),t[5]=i,t[6]=o,t[7]=c):c=t[7],c}function D(e){let t=(0,v.c)(8),{src:n,sizeBytes:r}=e,i=m(),a=o(),[s,c]=(0,y.useState)(),l,u;t[0]!==r||t[1]!==n?(l=()=>{if((r??0)>0||!n)return;let e=new AbortController;return _(n,e.signal).then(t=>{e.signal.aborted||c(t)}),()=>e.abort()},u=[n,r],t[0]=r,t[1]=n,t[2]=l,t[3]=u):(l=t[2],u=t[3]),(0,y.useEffect)(l,u);let d=(r||s)??0,f;return t[4]!==a||t[5]!==i||t[6]!==d?(f=d>0?(0,b.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:h(d,i,a)}):null,t[4]=a,t[5]=i,t[6]=d,t[7]=f):f=t[7],f}function O(e){let t=(0,v.c)(15),n=e.onLoadAnyway??e.onRetry,r;t[0]===e.message?r=t[1]:(r=(0,b.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=r);let i;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(i=e.onLoadAnyway&&e.downloadSize?(0,b.jsx)(D,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=i):i=t[4];let a;t[5]!==r||t[6]!==i?(a=(0,b.jsxs)(`div`,{className:`space-y-1`,children:[r,i]}),t[5]=r,t[6]=i,t[7]=a):a=t[7];let o;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(o=n||e.actions?(0,b.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,b.jsx)(p,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,b.jsx)(c,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,b.jsx)(c,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=o):o=t[11];let s;return t[12]!==a||t[13]!==o?(s=(0,b.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[a,o]}),t[12]=a,t[13]=o,t[14]=s):s=t[14],s}function k(e){if(e.defaultPrevented||e.nativeEvent.isComposing)return!1;let t=n(navigator.platform);return e.key.toLowerCase()===`a`&&(t?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&f(e.target)&&e.currentTarget.contains(e.target)}function A(e){let t=e.nativeEvent.composedPath()[0];!k(e)||t&&f(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{O as a,k as c,w as i,A as l,C as n,E as o,x as r,T as s,S as t};
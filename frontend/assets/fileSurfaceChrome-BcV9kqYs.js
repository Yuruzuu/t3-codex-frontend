import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Bu as t,DV as n,EV as r,JB as i,MV as a,NV as o,OV as s,SO as c,Wl as l,a as u,ft as d,gD as f,lt as p,nd as m,r as h,xo as g}from"./ownerWindow-DJ1t0ia-.js";import{r as _}from"./filePreview-DPVhhXmA.js";var v=i(),y=e(a(),1),b=e(o(),1),x=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,S=`data-file-link-reveal`,C=`
  ${u}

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
`;function w(e){let t=(0,v.c)(11),n=e.pressed,r=e.disabled??!1,i=r&&e.focusableWhenDisabled===!0,a;t[0]!==r||t[1]!==i||t[2]!==n||t[3]!==e.children||t[4]!==e.disabled||t[5]!==e.label||t[6]!==e.onPress?(a=n===void 0?(0,b.jsx)(m,{type:`button`,className:`shrink-0`,disabled:r&&!i,"aria-disabled":i||void 0,onClick:i?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,b.jsx)(p,{className:`shrink-0`,pressed:n,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),t[0]=r,t[1]=i,t[2]=n,t[3]=e.children,t[4]=e.disabled,t[5]=e.label,t[6]=e.onPress,t[7]=a):a=t[7];let o;return t[8]!==e.label||t[9]!==a?(o=(0,b.jsx)(l,{render:a,label:e.label}),t[8]=e.label,t[9]=a,t[10]=o):o=t[10],o}function T(e){let t=(0,v.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,b.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function E(e){let r=(0,v.c)(8),i=n(),a;r[0]===i?a=r[1]:(a=i({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),r[0]=i,r[1]=a);let o;r[2]===e.className?o=r[3]:(o=g(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),r[2]=e.className,r[3]=o);let s;r[4]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,b.jsx)(t,{size:`lg`}),r[4]=s):s=r[4];let c;return r[5]!==a||r[6]!==o?(c=(0,b.jsx)(`div`,{role:`status`,"aria-label":a,className:o,children:s}),r[5]=a,r[6]=o,r[7]=c):c=r[7],c}function D(e){let t=(0,v.c)(8),{src:n,sizeBytes:i}=e,a=r(),o=d(),[s,c]=(0,y.useState)(),l,u;t[0]!==i||t[1]!==n?(l=()=>{if((i??0)>0||!n)return;let e=new AbortController;return _(n,e.signal).then(t=>{e.signal.aborted||c(t)}),()=>e.abort()},u=[n,i],t[0]=i,t[1]=n,t[2]=l,t[3]=u):(l=t[2],u=t[3]),(0,y.useEffect)(l,u);let p=(i||s)??0,m;return t[4]!==o||t[5]!==a||t[6]!==p?(m=p>0?(0,b.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:f(p,a,o)}):null,t[4]=o,t[5]=a,t[6]=p,t[7]=m):m=t[7],m}function O(e){let t=(0,v.c)(15),n=e.onLoadAnyway??e.onRetry,r;t[0]===e.message?r=t[1]:(r=(0,b.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=r);let i;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(i=e.onLoadAnyway&&e.downloadSize?(0,b.jsx)(D,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=i):i=t[4];let a;t[5]!==r||t[6]!==i?(a=(0,b.jsxs)(`div`,{className:`space-y-1`,children:[r,i]}),t[5]=r,t[6]=i,t[7]=a):a=t[7];let o;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(o=n||e.actions?(0,b.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,b.jsx)(m,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,b.jsx)(s,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,b.jsx)(s,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=o):o=t[11];let c;return t[12]!==a||t[13]!==o?(c=(0,b.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[a,o]}),t[12]=a,t[13]=o,t[14]=c):c=t[14],c}function k(e){if(e.defaultPrevented||e.nativeEvent.isComposing)return!1;let t=c(navigator.platform);return e.key.toLowerCase()===`a`&&(t?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&h(e.target)&&e.currentTarget.contains(e.target)}function A(e){let t=e.nativeEvent.composedPath()[0];!k(e)||t&&h(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{O as a,k as c,w as i,A as l,C as n,E as o,x as r,T as s,S as t};
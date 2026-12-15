import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$u as t,BB as n,Lu as r,TV as i,Vl as a,a as o,bV as s,cD as c,ft as l,lt as u,mO as d,r as f,vV as p,wV as m,xo as h,yV as g}from"./ownerWindow-C-ZpKHCv.js";import{r as _}from"./filePreview-NX5q1id0.js";var v=n(),y=e(m(),1),b=e(i(),1),x=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,S=`data-file-link-reveal`,C=`
  ${o}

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
`;function w(e){let n=(0,v.c)(11),r=e.pressed,i=e.disabled??!1,o=i&&e.focusableWhenDisabled===!0,s;n[0]!==i||n[1]!==o||n[2]!==r||n[3]!==e.children||n[4]!==e.disabled||n[5]!==e.label||n[6]!==e.onPress?(s=r===void 0?(0,b.jsx)(t,{type:`button`,className:`shrink-0`,disabled:i&&!o,"aria-disabled":o||void 0,onClick:o?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,b.jsx)(u,{className:`shrink-0`,pressed:r,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),n[0]=i,n[1]=o,n[2]=r,n[3]=e.children,n[4]=e.disabled,n[5]=e.label,n[6]=e.onPress,n[7]=s):s=n[7];let c;return n[8]!==e.label||n[9]!==s?(c=(0,b.jsx)(a,{render:s,label:e.label}),n[8]=e.label,n[9]=s,n[10]=c):c=n[10],c}function T(e){let t=(0,v.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,b.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function E(e){let t=(0,v.c)(8),n=g(),i;t[0]===n?i=t[1]:(i=n({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=n,t[1]=i);let a;t[2]===e.className?a=t[3]:(a=h(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=a);let o;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(o=(0,b.jsx)(r,{size:`lg`}),t[4]=o):o=t[4];let s;return t[5]!==i||t[6]!==a?(s=(0,b.jsx)(`div`,{role:`status`,"aria-label":i,className:a,children:o}),t[5]=i,t[6]=a,t[7]=s):s=t[7],s}function D(e){let t=(0,v.c)(8),{src:n,sizeBytes:r}=e,i=p(),a=l(),[o,s]=(0,y.useState)(),u,d;t[0]!==r||t[1]!==n?(u=()=>{if((r??0)>0||!n)return;let e=new AbortController;return _(n,e.signal).then(t=>{e.signal.aborted||s(t)}),()=>e.abort()},d=[n,r],t[0]=r,t[1]=n,t[2]=u,t[3]=d):(u=t[2],d=t[3]),(0,y.useEffect)(u,d);let f=(r||o)??0,m;return t[4]!==a||t[5]!==i||t[6]!==f?(m=f>0?(0,b.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:c(f,i,a)}):null,t[4]=a,t[5]=i,t[6]=f,t[7]=m):m=t[7],m}function O(e){let n=(0,v.c)(15),r=e.onLoadAnyway??e.onRetry,i;n[0]===e.message?i=n[1]:(i=(0,b.jsx)(`p`,{className:`text-destructive`,children:e.message}),n[0]=e.message,n[1]=i);let a;n[2]!==e.downloadSize||n[3]!==e.onLoadAnyway?(a=e.onLoadAnyway&&e.downloadSize?(0,b.jsx)(D,{...e.downloadSize},e.downloadSize.src):null,n[2]=e.downloadSize,n[3]=e.onLoadAnyway,n[4]=a):a=n[4];let o;n[5]!==i||n[6]!==a?(o=(0,b.jsxs)(`div`,{className:`space-y-1`,children:[i,a]}),n[5]=i,n[6]=a,n[7]=o):o=n[7];let c;n[8]!==r||n[9]!==e.actions||n[10]!==e.onLoadAnyway?(c=r||e.actions?(0,b.jsxs)(`div`,{className:`flex items-center gap-1`,children:[r?(0,b.jsx)(t,{type:`button`,size:`xs`,variant:`outline`,onClick:r,children:e.onLoadAnyway?(0,b.jsx)(s,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,b.jsx)(s,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,n[8]=r,n[9]=e.actions,n[10]=e.onLoadAnyway,n[11]=c):c=n[11];let l;return n[12]!==o||n[13]!==c?(l=(0,b.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[o,c]}),n[12]=o,n[13]=c,n[14]=l):l=n[14],l}function k(e){if(e.defaultPrevented||e.nativeEvent.isComposing)return!1;let t=d(navigator.platform);return e.key.toLowerCase()===`a`&&(t?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&f(e.target)&&e.currentTarget.contains(e.target)}function A(e){let t=e.nativeEvent.composedPath()[0];!k(e)||t&&f(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{O as a,k as c,w as i,A as l,C as n,E as o,x as r,T as s,S as t};
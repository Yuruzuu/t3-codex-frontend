import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Do as t,Jl as n,Pk as r,TU as i,UA as a,Wu as o,a as s,bU as c,ft as l,lt as u,od as d,pz as f,qA as p,r as m,vU as h,wU as g,yU as _}from"./ownerWindow-BBILnEFZ.js";import{r as v}from"./filePreview-DaZ7yuzb.js";var y=f(),b=e(g(),1),x=e(i(),1),S=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,C=`data-file-link-reveal`,w=`
  ${s}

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
  [${C}][data-line] {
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

  [${C}][data-column-number] {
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
`;function T(e){let t=(0,y.c)(11),r=e.pressed,i=e.disabled??!1,a=i&&e.focusableWhenDisabled===!0,o;t[0]!==i||t[1]!==a||t[2]!==r||t[3]!==e.children||t[4]!==e.disabled||t[5]!==e.label||t[6]!==e.onPress?(o=r===void 0?(0,x.jsx)(d,{type:`button`,className:`shrink-0`,disabled:i&&!a,"aria-disabled":a||void 0,onClick:a?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,x.jsx)(u,{className:`shrink-0`,pressed:r,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),t[0]=i,t[1]=a,t[2]=r,t[3]=e.children,t[4]=e.disabled,t[5]=e.label,t[6]=e.onPress,t[7]=o):o=t[7];let s;return t[8]!==e.label||t[9]!==o?(s=(0,x.jsx)(n,{render:o,label:e.label}),t[8]=e.label,t[9]=o,t[10]=s):s=t[10],s}function E(e){let t=(0,y.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,x.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function D(e){let n=(0,y.c)(8),r=_(),i;n[0]===r?i=n[1]:(i=r({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),n[0]=r,n[1]=i);let a;n[2]===e.className?a=n[3]:(a=t(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),n[2]=e.className,n[3]=a);let s;n[4]===Symbol.for(`react.memo_cache_sentinel`)?(s=(0,x.jsx)(o,{size:`lg`}),n[4]=s):s=n[4];let c;return n[5]!==i||n[6]!==a?(c=(0,x.jsx)(`div`,{role:`status`,"aria-label":i,className:a,children:s}),n[5]=i,n[6]=a,n[7]=c):c=n[7],c}function O(e){let t=(0,y.c)(8),{src:n,sizeBytes:i}=e,a=h(),o=l(),[s,c]=(0,b.useState)(),u,d;t[0]!==i||t[1]!==n?(u=()=>{if((i??0)>0||!n)return;let e=new AbortController;return v(n,e.signal).then(t=>{e.signal.aborted||c(t)}),()=>e.abort()},d=[n,i],t[0]=i,t[1]=n,t[2]=u,t[3]=d):(u=t[2],d=t[3]),(0,b.useEffect)(u,d);let f=(i||s)??0,p;return t[4]!==o||t[5]!==a||t[6]!==f?(p=f>0?(0,x.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:r(f,a,o)}):null,t[4]=o,t[5]=a,t[6]=f,t[7]=p):p=t[7],p}function k(e){let t=(0,y.c)(15),n=e.onLoadAnyway??e.onRetry,r;t[0]===e.message?r=t[1]:(r=(0,x.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=r);let i;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(i=e.onLoadAnyway&&e.downloadSize?(0,x.jsx)(O,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=i):i=t[4];let a;t[5]!==r||t[6]!==i?(a=(0,x.jsxs)(`div`,{className:`space-y-1`,children:[r,i]}),t[5]=r,t[6]=i,t[7]=a):a=t[7];let o;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(o=n||e.actions?(0,x.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,x.jsx)(d,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,x.jsx)(c,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,x.jsx)(c,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=o):o=t[11];let s;return t[12]!==a||t[13]!==o?(s=(0,x.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[a,o]}),t[12]=a,t[13]=o,t[14]=s):s=t[14],s}function A(e){return e.defaultPrevented||e.nativeEvent.isComposing?!1:(a(navigator.platform)?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&p(e).has(`a`)&&m(e.target)&&e.currentTarget.contains(e.target)}function j(e){let t=e.nativeEvent.composedPath()[0];!A(e)||t&&m(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{k as a,A as c,T as i,j as l,w as n,D as o,S as r,E as s,C as t};
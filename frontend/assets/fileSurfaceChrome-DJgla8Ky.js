import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{CU as t,Do as n,GA as r,Jl as i,Mk as a,SU as o,VA as s,Wu as c,_U as l,a as u,dz as d,ft as f,gU as p,lt as m,od as h,r as g,vU as _}from"./ownerWindow-YhGQNIAD.js";import{r as v}from"./filePreview-DVlkD19J.js";var y=d(),b=e(o(),1),x=e(t(),1),S=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,C=`data-file-link-reveal`,w=`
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
`;function T(e){let t=(0,y.c)(11),n=e.pressed,r=e.disabled??!1,a=r&&e.focusableWhenDisabled===!0,o;t[0]!==r||t[1]!==a||t[2]!==n||t[3]!==e.children||t[4]!==e.disabled||t[5]!==e.label||t[6]!==e.onPress?(o=n===void 0?(0,x.jsx)(h,{type:`button`,className:`shrink-0`,disabled:r&&!a,"aria-disabled":a||void 0,onClick:a?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,x.jsx)(m,{className:`shrink-0`,pressed:n,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),t[0]=r,t[1]=a,t[2]=n,t[3]=e.children,t[4]=e.disabled,t[5]=e.label,t[6]=e.onPress,t[7]=o):o=t[7];let s;return t[8]!==e.label||t[9]!==o?(s=(0,x.jsx)(i,{render:o,label:e.label}),t[8]=e.label,t[9]=o,t[10]=s):s=t[10],s}function E(e){let t=(0,y.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,x.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function D(e){let t=(0,y.c)(8),r=l(),i;t[0]===r?i=t[1]:(i=r({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=r,t[1]=i);let a;t[2]===e.className?a=t[3]:(a=n(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=a);let o;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(o=(0,x.jsx)(c,{size:`lg`}),t[4]=o):o=t[4];let s;return t[5]!==i||t[6]!==a?(s=(0,x.jsx)(`div`,{role:`status`,"aria-label":i,className:a,children:o}),t[5]=i,t[6]=a,t[7]=s):s=t[7],s}function O(e){let t=(0,y.c)(8),{src:n,sizeBytes:r}=e,i=p(),o=f(),[s,c]=(0,b.useState)(),l,u;t[0]!==r||t[1]!==n?(l=()=>{if((r??0)>0||!n)return;let e=new AbortController;return v(n,e.signal).then(t=>{e.signal.aborted||c(t)}),()=>e.abort()},u=[n,r],t[0]=r,t[1]=n,t[2]=l,t[3]=u):(l=t[2],u=t[3]),(0,b.useEffect)(l,u);let d=(r||s)??0,m;return t[4]!==o||t[5]!==i||t[6]!==d?(m=d>0?(0,x.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:a(d,i,o)}):null,t[4]=o,t[5]=i,t[6]=d,t[7]=m):m=t[7],m}function k(e){let t=(0,y.c)(15),n=e.onLoadAnyway??e.onRetry,r;t[0]===e.message?r=t[1]:(r=(0,x.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=r);let i;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(i=e.onLoadAnyway&&e.downloadSize?(0,x.jsx)(O,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=i):i=t[4];let a;t[5]!==r||t[6]!==i?(a=(0,x.jsxs)(`div`,{className:`space-y-1`,children:[r,i]}),t[5]=r,t[6]=i,t[7]=a):a=t[7];let o;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(o=n||e.actions?(0,x.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,x.jsx)(h,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,x.jsx)(_,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,x.jsx)(_,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=o):o=t[11];let s;return t[12]!==a||t[13]!==o?(s=(0,x.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[a,o]}),t[12]=a,t[13]=o,t[14]=s):s=t[14],s}function A(e){return e.defaultPrevented||e.nativeEvent.isComposing?!1:(s(navigator.platform)?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&r(e).has(`a`)&&g(e.target)&&e.currentTarget.contains(e.target)}function j(e){let t=e.nativeEvent.composedPath()[0];!A(e)||t&&g(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{k as a,A as c,T as i,j as l,w as n,D as o,S as r,E as s,C as t};
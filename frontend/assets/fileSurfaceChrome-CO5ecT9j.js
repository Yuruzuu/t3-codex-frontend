import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Gl as t,HA as n,RA as r,Vu as i,a,bU as o,cz as s,ft as c,hU as l,kk as u,lt as d,mU as f,pU as p,r as m,rd as h,wo as g,yU as _}from"./ownerWindow-CC2uZ5bx.js";import{r as v}from"./filePreview-1dOvy7_G.js";var y=s(),b=e(_(),1),x=e(o(),1),S=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,C=`data-file-link-reveal`,w=`
  ${a}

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
`;function T(e){let n=(0,y.c)(11),r=e.pressed,i=e.disabled??!1,a=i&&e.focusableWhenDisabled===!0,o;n[0]!==i||n[1]!==a||n[2]!==r||n[3]!==e.children||n[4]!==e.disabled||n[5]!==e.label||n[6]!==e.onPress?(o=r===void 0?(0,x.jsx)(h,{type:`button`,className:`shrink-0`,disabled:i&&!a,"aria-disabled":a||void 0,onClick:a?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,x.jsx)(d,{className:`shrink-0`,pressed:r,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),n[0]=i,n[1]=a,n[2]=r,n[3]=e.children,n[4]=e.disabled,n[5]=e.label,n[6]=e.onPress,n[7]=o):o=n[7];let s;return n[8]!==e.label||n[9]!==o?(s=(0,x.jsx)(t,{render:o,label:e.label}),n[8]=e.label,n[9]=o,n[10]=s):s=n[10],s}function E(e){let t=(0,y.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,x.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function D(e){let t=(0,y.c)(8),n=f(),r;t[0]===n?r=t[1]:(r=n({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=n,t[1]=r);let a;t[2]===e.className?a=t[3]:(a=g(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=a);let o;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(o=(0,x.jsx)(i,{size:`lg`}),t[4]=o):o=t[4];let s;return t[5]!==r||t[6]!==a?(s=(0,x.jsx)(`div`,{role:`status`,"aria-label":r,className:a,children:o}),t[5]=r,t[6]=a,t[7]=s):s=t[7],s}function O(e){let t=(0,y.c)(8),{src:n,sizeBytes:r}=e,i=p(),a=c(),[o,s]=(0,b.useState)(),l,d;t[0]!==r||t[1]!==n?(l=()=>{if((r??0)>0||!n)return;let e=new AbortController;return v(n,e.signal).then(t=>{e.signal.aborted||s(t)}),()=>e.abort()},d=[n,r],t[0]=r,t[1]=n,t[2]=l,t[3]=d):(l=t[2],d=t[3]),(0,b.useEffect)(l,d);let f=(r||o)??0,m;return t[4]!==a||t[5]!==i||t[6]!==f?(m=f>0?(0,x.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:u(f,i,a)}):null,t[4]=a,t[5]=i,t[6]=f,t[7]=m):m=t[7],m}function k(e){let t=(0,y.c)(15),n=e.onLoadAnyway??e.onRetry,r;t[0]===e.message?r=t[1]:(r=(0,x.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=r);let i;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(i=e.onLoadAnyway&&e.downloadSize?(0,x.jsx)(O,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=i):i=t[4];let a;t[5]!==r||t[6]!==i?(a=(0,x.jsxs)(`div`,{className:`space-y-1`,children:[r,i]}),t[5]=r,t[6]=i,t[7]=a):a=t[7];let o;t[8]!==n||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(o=n||e.actions?(0,x.jsxs)(`div`,{className:`flex items-center gap-1`,children:[n?(0,x.jsx)(h,{type:`button`,size:`xs`,variant:`outline`,onClick:n,children:e.onLoadAnyway?(0,x.jsx)(l,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,x.jsx)(l,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=n,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=o):o=t[11];let s;return t[12]!==a||t[13]!==o?(s=(0,x.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[a,o]}),t[12]=a,t[13]=o,t[14]=s):s=t[14],s}function A(e){return e.defaultPrevented||e.nativeEvent.isComposing?!1:(r(navigator.platform)?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&n(e).has(`a`)&&m(e.target)&&e.currentTarget.contains(e.target)}function j(e){let t=e.nativeEvent.composedPath()[0];!A(e)||t&&m(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{k as a,A as c,T as i,j as l,w as n,D as o,S as r,E as s,C as t};
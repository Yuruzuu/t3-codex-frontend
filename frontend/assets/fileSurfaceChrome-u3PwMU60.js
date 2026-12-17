import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{AV as t,EV as n,Gl as r,KB as i,LD as a,TV as o,Vu as s,WO as c,a as l,ft as u,jV as d,lt as f,r as p,rd as m,wV as h,xo as g}from"./ownerWindow-BcZ6K3Hg.js";import{r as _}from"./filePreview-DKFMcViB.js";var v=i(),y=e(t(),1),b=e(d(),1),x=`flex h-10 min-h-10 shrink-0 items-center gap-2 border-b border-border/60 bg-background px-3 in-data-[preview-panel-mode=inline]:mb-3 in-data-[preview-panel-mode=inline]:h-7 in-data-[preview-panel-mode=inline]:min-h-7 in-data-[preview-panel-mode=inline]:border-b-transparent`,S=`data-file-link-reveal`,C=`
  ${l}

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
`;function w(e){let t=(0,v.c)(11),n=e.pressed,i=e.disabled??!1,a=i&&e.focusableWhenDisabled===!0,o;t[0]!==i||t[1]!==a||t[2]!==n||t[3]!==e.children||t[4]!==e.disabled||t[5]!==e.label||t[6]!==e.onPress?(o=n===void 0?(0,b.jsx)(m,{type:`button`,className:`shrink-0`,disabled:i&&!a,"aria-disabled":a||void 0,onClick:a?void 0:e.onPress,"aria-label":e.label,variant:`ghost`,size:`icon-sm`,children:e.children}):(0,b.jsx)(f,{className:`shrink-0`,pressed:n,disabled:e.disabled??!1,onPressedChange:e.onPress,"aria-label":e.label,variant:`ghost`,size:`sm`,children:e.children}),t[0]=i,t[1]=a,t[2]=n,t[3]=e.children,t[4]=e.disabled,t[5]=e.label,t[6]=e.onPress,t[7]=o):o=t[7];let s;return t[8]!==e.label||t[9]!==o?(s=(0,b.jsx)(r,{render:o,label:e.label}),t[8]=e.label,t[9]=o,t[10]=s):s=t[10],s}function T(e){let t=(0,v.c)(2),n;return t[0]===e.children?n=t[1]:(n=(0,b.jsx)(`div`,{role:`status`,className:`shrink-0 border-b border-warning/20 bg-warning-surface px-3 py-1.5 text-2xs text-warning-foreground`,children:e.children}),t[0]=e.children,t[1]=n),n}function E(e){let t=(0,v.c)(8),n=o(),r;t[0]===n?r=t[1]:(r=n({$_hash:`ae5369a4ed8ad286`,$_tree:`Loading file`}),t[0]=n,t[1]=r);let i;t[2]===e.className?i=t[3]:(i=g(`flex min-h-0 flex-1 items-center justify-center text-muted-foreground`,e.className),t[2]=e.className,t[3]=i);let a;t[4]===Symbol.for(`react.memo_cache_sentinel`)?(a=(0,b.jsx)(s,{size:`lg`}),t[4]=a):a=t[4];let c;return t[5]!==r||t[6]!==i?(c=(0,b.jsx)(`div`,{role:`status`,"aria-label":r,className:i,children:a}),t[5]=r,t[6]=i,t[7]=c):c=t[7],c}function D(e){let t=(0,v.c)(8),{src:n,sizeBytes:r}=e,i=h(),o=u(),[s,c]=(0,y.useState)(),l,d;t[0]!==r||t[1]!==n?(l=()=>{if((r??0)>0||!n)return;let e=new AbortController;return _(n,e.signal).then(t=>{e.signal.aborted||c(t)}),()=>e.abort()},d=[n,r],t[0]=r,t[1]=n,t[2]=l,t[3]=d):(l=t[2],d=t[3]),(0,y.useEffect)(l,d);let f=(r||s)??0,p;return t[4]!==o||t[5]!==i||t[6]!==f?(p=f>0?(0,b.jsx)(`p`,{className:`text-muted-foreground tabular-nums`,children:a(f,i,o)}):null,t[4]=o,t[5]=i,t[6]=f,t[7]=p):p=t[7],p}function O(e){let t=(0,v.c)(15),r=e.onLoadAnyway??e.onRetry,i;t[0]===e.message?i=t[1]:(i=(0,b.jsx)(`p`,{className:`text-destructive`,children:e.message}),t[0]=e.message,t[1]=i);let a;t[2]!==e.downloadSize||t[3]!==e.onLoadAnyway?(a=e.onLoadAnyway&&e.downloadSize?(0,b.jsx)(D,{...e.downloadSize},e.downloadSize.src):null,t[2]=e.downloadSize,t[3]=e.onLoadAnyway,t[4]=a):a=t[4];let o;t[5]!==i||t[6]!==a?(o=(0,b.jsxs)(`div`,{className:`space-y-1`,children:[i,a]}),t[5]=i,t[6]=a,t[7]=o):o=t[7];let s;t[8]!==r||t[9]!==e.actions||t[10]!==e.onLoadAnyway?(s=r||e.actions?(0,b.jsxs)(`div`,{className:`flex items-center gap-1`,children:[r?(0,b.jsx)(m,{type:`button`,size:`xs`,variant:`outline`,onClick:r,children:e.onLoadAnyway?(0,b.jsx)(n,{_hash:`e94ce5cca0d498b3`,children:`Load anyway`}):(0,b.jsx)(n,{_hash:`be1da3273ffdb5bd`,children:`Try again`})}):null,e.actions]}):null,t[8]=r,t[9]=e.actions,t[10]=e.onLoadAnyway,t[11]=s):s=t[11];let c;return t[12]!==o||t[13]!==s?(c=(0,b.jsxs)(`div`,{role:`alert`,className:`flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center text-xs leading-relaxed`,children:[o,s]}),t[12]=o,t[13]=s,t[14]=c):c=t[14],c}function k(e){if(e.defaultPrevented||e.nativeEvent.isComposing)return!1;let t=c(navigator.platform);return e.key.toLowerCase()===`a`&&(t?e.metaKey&&!e.ctrlKey:e.ctrlKey&&!e.metaKey)&&!e.shiftKey&&!e.altKey&&p(e.target)&&e.currentTarget.contains(e.target)}function A(e){let t=e.nativeEvent.composedPath()[0];!k(e)||t&&p(t)&&t.matches(`input, textarea`)||(e.preventDefault(),e.currentTarget.ownerDocument.getSelection()?.selectAllChildren(e.currentTarget))}export{O as a,k as c,w as i,A as l,C as n,E as o,x as r,T as s,S as t};
import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$t as t,Ac as n,cc as r,fs as i,g as a,jc as o,kB as s,ls as c,mV as l,p as u,pV as d,sV as f,sc as p,v as m}from"./ownerWindow-CxNOFTY6.js";import{t as h}from"./FileDiff-D3UeABGi.js";import{t as g}from"./DiffWorkerPoolProvider-DDkyHqM5.js";import"./PierreEntryIcon-Bvwudrn4.js";import{t as _,x as v}from"./ChatMarkdown-BGTtbVK6.js";import{U as y}from"./ReadOnlyThreadTimeline-D624Xo9N.js";var b=s(),x=e(d(),1),S=e(l(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let s=(0,b.c)(52),{comment:l}=e,d=f(),w=t(),T=m(w),E=(0,x.use)(y),D,O,k,A,j,M;if(s[0]!==l||s[1]!==E.markdownCwd||s[2]!==E.skills||s[3]!==E.threadRef||s[4]!==E.workspaceRoot||s[5]!==T||s[6]!==d||s[7]!==w){let e=c(l);D=u(e,`review-comment:${l.id}`,void 0,d);let t,f,m,y;if(s[14]!==l||s[15]!==E.workspaceRoot||s[16]!==d){let e=o(l);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,m=`space-y-1`;let n;s[22]!==l.filePath||s[23]!==E.workspaceRoot?(n=v(l.filePath,E.workspaceRoot),s[22]=l.filePath,s[23]=E.workspaceRoot,s[24]=n):n=s[24],s[25]===n?y=s[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:n}),s[25]=n,s[26]=y),t=`text-2xs text-muted-foreground`,f=r(e,d),s[14]=l,s[15]=E.workspaceRoot,s[16]=d,s[17]=O,s[18]=t,s[19]=f,s[20]=m,s[21]=y}else O=s[17],t=s[18],f=s[19],m=s[20],y=s[21];let b;s[27]!==l.rangeLabel||s[28]!==d?(b=p(l.rangeLabel,d),s[27]=l.rangeLabel,s[28]=d,s[29]=b):b=s[29];let x;s[30]!==b||s[31]!==t||s[32]!==f?(x=(0,S.jsxs)(`div`,{className:t,children:[f,` ·`,` `,b]}),s[30]=b,s[31]=t,s[32]=f,s[33]=x):x=s[33],s[34]!==x||s[35]!==m||s[36]!==y?(k=(0,S.jsxs)(`div`,{className:m,children:[y,x]}),s[34]=x,s[35]=m,s[36]=y,s[37]=k):k=s[37],s[38]!==l||s[39]!==E.markdownCwd||s[40]!==E.skills||s[41]!==E.threadRef?(A=l.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(_,{text:l.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:n(l)?C:void 0})}),s[38]=l,s[39]=E.markdownCwd,s[40]=E.skills,s[41]=E.threadRef,s[42]=A):A=s[42],j=e.length===0&&l.diff.trim().length>0&&(0,S.jsx)(_,{text:i(l.fenceLanguage??`diff`,l.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
[data-diffs-header],
[data-diff],
[data-file],
[data-error-wrapper],
[data-virtualizer-buffer] {
  --diffs-header-font-family: var(--font-sans) !important;
  --diffs-font-family: var(--font-mono) !important;
  --diffs-bg: var(--code-background) !important;
  --diffs-light-bg: var(--code-background) !important;
  --diffs-dark-bg: var(--code-background) !important;
  --diffs-token-light-bg: transparent;
  --diffs-token-dark-bg: transparent;

  /* Gutter, context, and row tints all derive from the code surface the diff
     body sits on. Mixing from the canvas leaves the gutter looking unthemed
     when a palette separates the two. */
  --diffs-bg-context-override: color-mix(in srgb, var(--code-background) 97%, var(--code-foreground));
  --diffs-bg-hover-override: color-mix(in srgb, var(--code-background) 94%, var(--code-foreground));
  --diffs-bg-separator-override: color-mix(
    in srgb,
    var(--code-background) 95%,
    var(--code-foreground)
  );
  --diffs-bg-buffer-override: color-mix(in srgb, var(--code-background) 90%, var(--code-foreground));

  --diffs-bg-addition-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(50% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition)),
    color-mix(in srgb, var(--code-background) calc(70% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition))
  );
  --diffs-bg-addition-number-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(35% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition)),
    color-mix(in srgb, var(--code-background) calc(60% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-addition))
  );
  --diffs-bg-addition-hover-override: color-mix(in srgb, var(--code-background) 85%, var(--diff-addition));
  /* Pierre resolves emphasis on the host, before the diff's overrides can inherit. */
  /* Light emphasis stays above t3-light's readable syntax luminance floor. */
  --diffs-bg-addition-emphasis: light-dark(
    rgb(from var(--diffs-addition-base) r g b / 15%),
    rgb(from var(--diffs-addition-base) r g b / calc(20% + var(--appearance-contrast-boost, 0%) / 4))
  );

  --diffs-bg-deletion-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(50% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion)),
    color-mix(in srgb, var(--code-background) calc(70% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion))
  );
  --diffs-bg-deletion-number-override: light-dark(
    color-mix(in srgb, var(--code-background) calc(35% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion)),
    color-mix(in srgb, var(--code-background) calc(60% - var(--appearance-contrast-boost, 0%) / 4), var(--diff-deletion))
  );
  --diffs-bg-deletion-hover-override: color-mix(
    in srgb,
    var(--code-background) 85%,
    var(--diff-deletion)
  );
  --diffs-bg-deletion-emphasis: light-dark(
    rgb(from var(--diffs-deletion-base) r g b / 15%),
    rgb(from var(--diffs-deletion-base) r g b / calc(20% + var(--appearance-contrast-boost, 0%) / 4))
  );

  background-color: var(--diffs-bg) !important;
  color: var(--code-foreground) !important;
}

/* The library's change-icon colors are tuned for dark canvases; light mode takes the app's darker tokens. */
[data-change-icon="new"] {
  color: var(
    --diff-added-icon,
    light-dark(var(--diff-addition-foreground), var(--diffs-addition-base))
  ) !important;
}
[data-change-icon="deleted"] {
  color: light-dark(var(--diff-deletion-foreground), var(--diffs-deletion-base)) !important;
}
/* The page sets --diff-modified-icon to a muted T3 blue, so the common case stays quiet. */
[data-change-icon="change"],
[data-change-icon="rename-pure"],
[data-change-icon="rename-changed"] {
  color: var(
    --diff-modified-icon,
    light-dark(var(--info-foreground), var(--diffs-modified-base))
  ) !important;
}
`}},a(e)))}),s[0]=l,s[1]=E.markdownCwd,s[2]=E.skills,s[3]=E.threadRef,s[4]=E.workspaceRoot,s[5]=T,s[6]=d,s[7]=w,s[8]=D,s[9]=O,s[10]=k,s[11]=A,s[12]=j,s[13]=M}else D=s[8],O=s[9],k=s[10],A=s[11],j=s[12],M=s[13];let N;s[43]===D?N=s[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),s[43]=D,s[44]=N);let P;return s[45]!==O||s[46]!==k||s[47]!==A||s[48]!==j||s[49]!==M||s[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),s[45]=O,s[46]=k,s[47]=A,s[48]=j,s[49]=M,s[50]=N,s[51]=P):P=s[51],P}export{w as default};
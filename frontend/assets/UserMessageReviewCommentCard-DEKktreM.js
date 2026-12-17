import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$t as t,Ac as n,MB as r,_V as i,cc as a,fs as o,g as s,gV as c,jc as l,ls as u,p as d,sc as f,uV as p,v as m}from"./ownerWindow-MSNg5ya8.js";import{t as h}from"./FileDiff-DFuNjSiU.js";import{t as g}from"./DiffWorkerPoolProvider-CkJulhDr.js";import"./PierreEntryIcon-B6NoVdWh.js";import{t as _,x as v}from"./ChatMarkdown-8FdEnhg4.js";import{U as y}from"./ReadOnlyThreadTimeline-CSGgWsbM.js";var b=r(),x=e(c(),1),S=e(i(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let r=(0,b.c)(52),{comment:i}=e,c=p(),w=t(),T=m(w),E=(0,x.use)(y),D,O,k,A,j,M;if(r[0]!==i||r[1]!==E.markdownCwd||r[2]!==E.skills||r[3]!==E.threadRef||r[4]!==E.workspaceRoot||r[5]!==T||r[6]!==c||r[7]!==w){let e=u(i);D=d(e,`review-comment:${i.id}`,void 0,c);let t,p,m,y;if(r[14]!==i||r[15]!==E.workspaceRoot||r[16]!==c){let e=l(i);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,m=`space-y-1`;let n;r[22]!==i.filePath||r[23]!==E.workspaceRoot?(n=v(i.filePath,E.workspaceRoot),r[22]=i.filePath,r[23]=E.workspaceRoot,r[24]=n):n=r[24],r[25]===n?y=r[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:n}),r[25]=n,r[26]=y),t=`text-2xs text-muted-foreground`,p=a(e,c),r[14]=i,r[15]=E.workspaceRoot,r[16]=c,r[17]=O,r[18]=t,r[19]=p,r[20]=m,r[21]=y}else O=r[17],t=r[18],p=r[19],m=r[20],y=r[21];let b;r[27]!==i.rangeLabel||r[28]!==c?(b=f(i.rangeLabel,c),r[27]=i.rangeLabel,r[28]=c,r[29]=b):b=r[29];let x;r[30]!==b||r[31]!==t||r[32]!==p?(x=(0,S.jsxs)(`div`,{className:t,children:[p,` ·`,` `,b]}),r[30]=b,r[31]=t,r[32]=p,r[33]=x):x=r[33],r[34]!==x||r[35]!==m||r[36]!==y?(k=(0,S.jsxs)(`div`,{className:m,children:[y,x]}),r[34]=x,r[35]=m,r[36]=y,r[37]=k):k=r[37],r[38]!==i||r[39]!==E.markdownCwd||r[40]!==E.skills||r[41]!==E.threadRef?(A=i.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(_,{text:i.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:n(i)?C:void 0})}),r[38]=i,r[39]=E.markdownCwd,r[40]=E.skills,r[41]=E.threadRef,r[42]=A):A=r[42],j=e.length===0&&i.diff.trim().length>0&&(0,S.jsx)(_,{text:o(i.fenceLanguage??`diff`,i.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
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
`}},s(e)))}),r[0]=i,r[1]=E.markdownCwd,r[2]=E.skills,r[3]=E.threadRef,r[4]=E.workspaceRoot,r[5]=T,r[6]=c,r[7]=w,r[8]=D,r[9]=O,r[10]=k,r[11]=A,r[12]=j,r[13]=M}else D=r[8],O=r[9],k=r[10],A=r[11],j=r[12],M=r[13];let N;r[43]===D?N=r[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),r[43]=D,r[44]=N);let P;return r[45]!==O||r[46]!==k||r[47]!==A||r[48]!==j||r[49]!==M||r[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),r[45]=O,r[46]=k,r[47]=A,r[48]=j,r[49]=M,r[50]=N,r[51]=P):P=r[51],P}export{w as default};
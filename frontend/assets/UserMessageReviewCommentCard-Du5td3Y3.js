import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$t as t,Ac as n,EV as r,JB as i,MV as a,NV as o,cs as s,ds as c,g as l,kc as u,oc as d,p as f,sc as p,v as m}from"./ownerWindow-DJ1t0ia-.js";import{t as h}from"./FileDiff-CY1r8Eka.js";import{t as g}from"./DiffWorkerPoolProvider-DTaJR8Ld.js";import"./PierreEntryIcon-Q75XldlJ.js";import{t as _,x as v}from"./ChatMarkdown-C5YrvWOL.js";import{U as y}from"./ReadOnlyThreadTimeline-CXyfokN-.js";var b=i(),x=e(a(),1),S=e(o(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let i=(0,b.c)(52),{comment:a}=e,o=r(),w=t(),T=m(w),E=(0,x.use)(y),D,O,k,A,j,M;if(i[0]!==a||i[1]!==E.markdownCwd||i[2]!==E.skills||i[3]!==E.threadRef||i[4]!==E.workspaceRoot||i[5]!==T||i[6]!==o||i[7]!==w){let e=s(a);D=f(e,`review-comment:${a.id}`,void 0,o);let t,r,m,y;if(i[14]!==a||i[15]!==E.workspaceRoot||i[16]!==o){let e=n(a);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,m=`space-y-1`;let s;i[22]!==a.filePath||i[23]!==E.workspaceRoot?(s=v(a.filePath,E.workspaceRoot),i[22]=a.filePath,i[23]=E.workspaceRoot,i[24]=s):s=i[24],i[25]===s?y=i[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:s}),i[25]=s,i[26]=y),t=`text-2xs text-muted-foreground`,r=p(e,o),i[14]=a,i[15]=E.workspaceRoot,i[16]=o,i[17]=O,i[18]=t,i[19]=r,i[20]=m,i[21]=y}else O=i[17],t=i[18],r=i[19],m=i[20],y=i[21];let b;i[27]!==a.rangeLabel||i[28]!==o?(b=d(a.rangeLabel,o),i[27]=a.rangeLabel,i[28]=o,i[29]=b):b=i[29];let x;i[30]!==b||i[31]!==t||i[32]!==r?(x=(0,S.jsxs)(`div`,{className:t,children:[r,` ·`,` `,b]}),i[30]=b,i[31]=t,i[32]=r,i[33]=x):x=i[33],i[34]!==x||i[35]!==m||i[36]!==y?(k=(0,S.jsxs)(`div`,{className:m,children:[y,x]}),i[34]=x,i[35]=m,i[36]=y,i[37]=k):k=i[37],i[38]!==a||i[39]!==E.markdownCwd||i[40]!==E.skills||i[41]!==E.threadRef?(A=a.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(_,{text:a.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:u(a)?C:void 0})}),i[38]=a,i[39]=E.markdownCwd,i[40]=E.skills,i[41]=E.threadRef,i[42]=A):A=i[42],j=e.length===0&&a.diff.trim().length>0&&(0,S.jsx)(_,{text:c(a.fenceLanguage??`diff`,a.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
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
`}},l(e)))}),i[0]=a,i[1]=E.markdownCwd,i[2]=E.skills,i[3]=E.threadRef,i[4]=E.workspaceRoot,i[5]=T,i[6]=o,i[7]=w,i[8]=D,i[9]=O,i[10]=k,i[11]=A,i[12]=j,i[13]=M}else D=i[8],O=i[9],k=i[10],A=i[11],j=i[12],M=i[13];let N;i[43]===D?N=i[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),i[43]=D,i[44]=N);let P;return i[45]!==O||i[46]!==k||i[47]!==A||i[48]!==j||i[49]!==M||i[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),i[45]=O,i[46]=k,i[47]=A,i[48]=j,i[49]=M,i[50]=N,i[51]=P):P=i[51],P}export{w as default};
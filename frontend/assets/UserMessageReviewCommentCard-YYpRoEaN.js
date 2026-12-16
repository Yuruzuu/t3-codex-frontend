import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$t as t,AV as n,CV as r,GB as i,Oc as a,ac as o,g as s,kV as c,kc as l,oc as u,p as d,ss as f,us as p,v as m}from"./ownerWindow-ICFmrSwe.js";import{t as h}from"./FileDiff-Dkxb8_Tr.js";import{t as g}from"./DiffWorkerPoolProvider-DjBEMxMH.js";import"./PierreEntryIcon-B1ccVAer.js";import{t as _,x as v}from"./ChatMarkdown-B0g_dCHU.js";import{U as y}from"./ReadOnlyThreadTimeline-HHHSC1fu.js";var b=i(),x=e(c(),1),S=e(n(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let n=(0,b.c)(52),{comment:i}=e,c=r(),w=t(),T=m(w),E=(0,x.use)(y),D,O,k,A,j,M;if(n[0]!==i||n[1]!==E.markdownCwd||n[2]!==E.skills||n[3]!==E.threadRef||n[4]!==E.workspaceRoot||n[5]!==T||n[6]!==c||n[7]!==w){let e=f(i);D=d(e,`review-comment:${i.id}`,void 0,c);let t,r,m,y;if(n[14]!==i||n[15]!==E.workspaceRoot||n[16]!==c){let e=l(i);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,m=`space-y-1`;let a;n[22]!==i.filePath||n[23]!==E.workspaceRoot?(a=v(i.filePath,E.workspaceRoot),n[22]=i.filePath,n[23]=E.workspaceRoot,n[24]=a):a=n[24],n[25]===a?y=n[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:a}),n[25]=a,n[26]=y),t=`text-2xs text-muted-foreground`,r=u(e,c),n[14]=i,n[15]=E.workspaceRoot,n[16]=c,n[17]=O,n[18]=t,n[19]=r,n[20]=m,n[21]=y}else O=n[17],t=n[18],r=n[19],m=n[20],y=n[21];let b;n[27]!==i.rangeLabel||n[28]!==c?(b=o(i.rangeLabel,c),n[27]=i.rangeLabel,n[28]=c,n[29]=b):b=n[29];let x;n[30]!==b||n[31]!==t||n[32]!==r?(x=(0,S.jsxs)(`div`,{className:t,children:[r,` ·`,` `,b]}),n[30]=b,n[31]=t,n[32]=r,n[33]=x):x=n[33],n[34]!==x||n[35]!==m||n[36]!==y?(k=(0,S.jsxs)(`div`,{className:m,children:[y,x]}),n[34]=x,n[35]=m,n[36]=y,n[37]=k):k=n[37],n[38]!==i||n[39]!==E.markdownCwd||n[40]!==E.skills||n[41]!==E.threadRef?(A=i.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(_,{text:i.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:a(i)?C:void 0})}),n[38]=i,n[39]=E.markdownCwd,n[40]=E.skills,n[41]=E.threadRef,n[42]=A):A=n[42],j=e.length===0&&i.diff.trim().length>0&&(0,S.jsx)(_,{text:p(i.fenceLanguage??`diff`,i.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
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
`}},s(e)))}),n[0]=i,n[1]=E.markdownCwd,n[2]=E.skills,n[3]=E.threadRef,n[4]=E.workspaceRoot,n[5]=T,n[6]=c,n[7]=w,n[8]=D,n[9]=O,n[10]=k,n[11]=A,n[12]=j,n[13]=M}else D=n[8],O=n[9],k=n[10],A=n[11],j=n[12],M=n[13];let N;n[43]===D?N=n[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),n[43]=D,n[44]=N);let P;return n[45]!==O||n[46]!==k||n[47]!==A||n[48]!==j||n[49]!==M||n[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),n[45]=O,n[46]=k,n[47]=A,n[48]=j,n[49]=M,n[50]=N,n[51]=P):P=n[51],P}export{w as default};
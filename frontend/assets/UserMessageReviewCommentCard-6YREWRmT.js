import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{$t as t,Ac as n,cc as r,fs as i,g as a,gV as o,hV as s,jB as c,jc as l,lV as u,ls as d,p as f,sc as p,v as m}from"./ownerWindow-DA6N7OuA.js";import{t as h}from"./FileDiff-6obPzQBw.js";import{t as g}from"./DiffWorkerPoolProvider-DV7fJsYI.js";import"./PierreEntryIcon-BBxAhWc8.js";import{t as _,x as v}from"./ChatMarkdown-ANaCIfcT.js";import{U as y}from"./ReadOnlyThreadTimeline-NDSU6GSZ.js";var b=c(),x=e(s(),1),S=e(o(),1),C={userMessage:!0,leadingWhitespace:!0};function w(e){let o=(0,b.c)(52),{comment:s}=e,c=u(),w=t(),T=m(w),E=(0,x.use)(y),D,O,k,A,j,M;if(o[0]!==s||o[1]!==E.markdownCwd||o[2]!==E.skills||o[3]!==E.threadRef||o[4]!==E.workspaceRoot||o[5]!==T||o[6]!==c||o[7]!==w){let e=d(s);D=f(e,`review-comment:${s.id}`,void 0,c);let t,u,m,y;if(o[14]!==s||o[15]!==E.workspaceRoot||o[16]!==c){let e=l(s);O=`space-y-2 rounded-lg border border-border/70 bg-background/70 p-3`,m=`space-y-1`;let n;o[22]!==s.filePath||o[23]!==E.workspaceRoot?(n=v(s.filePath,E.workspaceRoot),o[22]=s.filePath,o[23]=E.workspaceRoot,o[24]=n):n=o[24],o[25]===n?y=o[26]:(y=(0,S.jsx)(`div`,{className:`text-xs font-medium text-foreground`,children:n}),o[25]=n,o[26]=y),t=`text-2xs text-muted-foreground`,u=r(e,c),o[14]=s,o[15]=E.workspaceRoot,o[16]=c,o[17]=O,o[18]=t,o[19]=u,o[20]=m,o[21]=y}else O=o[17],t=o[18],u=o[19],m=o[20],y=o[21];let b;o[27]!==s.rangeLabel||o[28]!==c?(b=p(s.rangeLabel,c),o[27]=s.rangeLabel,o[28]=c,o[29]=b):b=o[29];let x;o[30]!==b||o[31]!==t||o[32]!==u?(x=(0,S.jsxs)(`div`,{className:t,children:[u,` ·`,` `,b]}),o[30]=b,o[31]=t,o[32]=u,o[33]=x):x=o[33],o[34]!==x||o[35]!==m||o[36]!==y?(k=(0,S.jsxs)(`div`,{className:m,children:[y,x]}),o[34]=x,o[35]=m,o[36]=y,o[37]=k):k=o[37],o[38]!==s||o[39]!==E.markdownCwd||o[40]!==E.skills||o[41]!==E.threadRef?(A=s.text.length>0&&(0,S.jsx)(`div`,{className:`wrap-break-word text-sm`,children:(0,S.jsx)(_,{text:s.text,cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,parseRawHtml:!1,lineBreaks:!0,extensions:n(s)?C:void 0})}),o[38]=s,o[39]=E.markdownCwd,o[40]=E.skills,o[41]=E.threadRef,o[42]=A):A=o[42],j=e.length===0&&s.diff.trim().length>0&&(0,S.jsx)(_,{text:i(s.fenceLanguage??`diff`,s.diff),cwd:E.markdownCwd,threadRef:E.threadRef??void 0,skills:E.skills,className:`text-foreground`}),M=D?.kind===`files`&&(0,S.jsx)(g,{children:D.files.map(e=>(0,S.jsx)(h,{fileDiff:e,options:{collapsed:!1,diffStyle:`unified`,theme:T,themeType:w,preferredHighlighter:`highlights`,unsafeCSS:`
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
`}},a(e)))}),o[0]=s,o[1]=E.markdownCwd,o[2]=E.skills,o[3]=E.threadRef,o[4]=E.workspaceRoot,o[5]=T,o[6]=c,o[7]=w,o[8]=D,o[9]=O,o[10]=k,o[11]=A,o[12]=j,o[13]=M}else D=o[8],O=o[9],k=o[10],A=o[11],j=o[12],M=o[13];let N;o[43]===D?N=o[44]:(N=D?.kind===`raw`&&(0,S.jsx)(`pre`,{className:`overflow-x-auto rounded-md bg-muted/40 p-2 text-xs`,children:D.text}),o[43]=D,o[44]=N);let P;return o[45]!==O||o[46]!==k||o[47]!==A||o[48]!==j||o[49]!==M||o[50]!==N?(P=(0,S.jsxs)(`div`,{className:O,children:[k,A,j,M,N]}),o[45]=O,o[46]=k,o[47]=A,o[48]=j,o[49]=M,o[50]=N,o[51]=P):P=o[51],P}export{w as default};
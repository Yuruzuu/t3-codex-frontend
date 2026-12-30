import{i as e}from"./rolldown-runtime-9C0vUP4u.js";import{Gd as t,Jd as n,OW as r,_G as i,af as a,dY as o,iG as s,tY as c,uY as l,vG as u}from"./ownerWindow-DFsXR5GQ.js";import{Bt as d,Ht as f,Ut as p,Vt as m}from"./AttachmentImage-DebfZkDV.js";import{t as h}from"./observeResize-C95zYCgZ.js";import{t as g}from"./RightPanelResizeHandle-BytV2trH.js";import{n as _,t as v}from"./useResizableWidth-DTe5UF5B.js";var y=`file-tree-container`,b=`data-file-tree-style`,x=`data-file-tree-unsafe-css`,S=`data-file-tree-scrollbar-measure`,C=`data-file-tree-scrollbar-gutter-measured`,ee=`--trees-scrollbar-gutter-measured`,te=`header`,w=`context-menu`,T=`context-menu-trigger`,E=e(o(),1),D=e(l(),1),ne=Object.freeze({searchPlaceholder:`Search…`,contextMenuTrigger:`Options`,renameItem:e=>`Rename ${e}`,gitStatusTitles:Object.freeze({added:`Git status: added`,deleted:`Git status: deleted`,ignored:`Git status: ignored`,modified:`Git status: modified`,renamed:`Git status: renamed`,untracked:`Git status: untracked`}),containsGitStatusTitle:`Contains git status items`});function re(e){if(e==null)return ne;let t=ne,n=e.gitStatusTitles;return{searchPlaceholder:e.searchPlaceholder??t.searchPlaceholder,contextMenuTrigger:e.contextMenuTrigger??t.contextMenuTrigger,renameItem:e.renameItem??t.renameItem,gitStatusTitles:n==null?t.gitStatusTitles:{added:n.added??t.gitStatusTitles.added,deleted:n.deleted??t.gitStatusTitles.deleted,ignored:n.ignored??t.gitStatusTitles.ignored,modified:n.modified??t.gitStatusTitles.modified,renamed:n.renamed??t.gitStatusTitles.renamed,untracked:n.untracked??t.gitStatusTitles.untracked},containsGitStatusTitle:e.containsGitStatusTitle??t.containsGitStatusTitle}}var O=5,ie=32,ae=128;function k(){return{childIdByNameId:new Map,childIds:[],childPositionById:new Map,childVisibleChunkSums:null,totalChildSubtreeNodeCount:0,totalChildVisibleSubtreeCount:0}}function oe(){return{childIdByNameId:null,childIds:[],childPositionById:null,childVisibleChunkSums:null,totalChildSubtreeNodeCount:0,totalChildVisibleSubtreeCount:0}}function se(e,t){if(t.childIdByNameId!=null)return t.childIdByNameId;let n=new Map;for(let r of t.childIds){let t=e[r];t!=null&&n.set(t.nameId,r)}return t.childIdByNameId=n,n}function ce(e){if(e.childPositionById!=null)return e.childPositionById;let t=new Map;for(let n=0;n<e.childIds.length;n++){let r=e.childIds[n];r!=null&&t.set(r,n)}return e.childPositionById=t,t}function A(e,t){e.childPositionById!=null&&e.childPositionById.set(t,e.childIds.length),e.childIds.push(t)}function le(e,t){if(e.childPositionById!=null)for(let n=t;n<e.childIds.length;n++){let t=e.childIds[n];t!=null&&e.childPositionById.set(t,n)}}function ue(e,t){let n=0,r=0;for(let i of t.childIds){let t=e[i];t!=null&&(n+=t.subtreeNodeCount,r+=t.visibleSubtreeCount)}t.totalChildSubtreeNodeCount=n,t.totalChildVisibleSubtreeCount=r,me(e,t)}function de(e,t,n,r){if(e.totalChildSubtreeNodeCount+=n,e.totalChildVisibleSubtreeCount+=r,e.childVisibleChunkSums==null||r===0)return;let i=ce(e).get(t);if(i===void 0)return;let a=i>>O;e.childVisibleChunkSums[a]+=r}function fe(e,t,n){let r=t.childVisibleChunkSums;if(r!=null){let i=n,a=0;for(let o of r){if(i<o){let r=he(e,t,a,i);return{...r,childVisibleIndex:n-r.localVisibleIndex}}i-=o,a+=ie}throw Error(`Visible child index ${String(n)} is out of range`)}let i=n;for(let r=0;r<t.childIds.length;r++){let a=t.childIds[r];if(a==null)continue;let o=e[a];if(o!=null){if(i<o.visibleSubtreeCount)return{childIndex:r,childVisibleIndex:n-i,localVisibleIndex:i};i-=o.visibleSubtreeCount}}throw Error(`Visible child index ${String(n)} is out of range`)}function pe(e,t,n){let r=0,i=t.childVisibleChunkSums,a=0;if(i!=null){let e=n>>O;for(let t=0;t<e;t+=1)r+=i[t]??0;a=e<<O}for(let i=a;i<n;i+=1){let n=t.childIds[i];if(n==null)continue;let a=e[n];a!=null&&(r+=a.visibleSubtreeCount)}return r}function me(e,t){if(t.childIds.length<ae){t.childVisibleChunkSums=null;return}let n=Math.ceil(t.childIds.length/ie),r=new Int32Array(n);for(let n=0;n<t.childIds.length;n++){let i=t.childIds[n];if(i==null)continue;let a=e[i];a!=null&&(r[n>>O]+=a.visibleSubtreeCount)}t.childVisibleChunkSums=r}function he(e,t,n,r){let i=Math.min(t.childIds.length,n+ie),a=r;for(let r=n;r<i;r++){let n=t.childIds[r];if(n==null)continue;let i=e[n];if(i!=null){if(a<i.visibleSubtreeCount)return{childIndex:r,localVisibleIndex:a};a-=i.visibleSubtreeCount}}throw Error(`Visible child index ${String(r)} is out of range`)}var ge=7,_e=3,et=8,tt=4;function j(e,t,n=0){return e<<tt|n<<_e|t}function nt(e){return e.depthAndFlags>>>tt}function rt(e){return(e.depthAndFlags&et)>>_e}function M(e){return(e.depthAndFlags&et)!==0}function it(e){return e.depthAndFlags&ge}function N(e,t){return(it(e)&t)!==0}function at(e,t){e.depthAndFlags|=t}var ot=Symbol(`benchmarkInstrumentation`);function st(e){return e==null?null:e[ot]??null}function P(e,t,n){return e==null?n():e.measurePhase(t,n)}function ct(e,t,n){Number.isFinite(n)&&e!=null&&e.setCounter(t,n)}function lt(e){return e>=48&&e<=57}function ut(e){let t=[],n=0,r=0;for(;r<e.length;){for(;r<e.length&&!lt(e.charCodeAt(r));)r+=1;if(r>=e.length)break;r>n&&t.push(e.slice(n,r));let i=0;for(;r<e.length&&lt(e.charCodeAt(r));)i=i*10+(e.charCodeAt(r)-48),r+=1;t.push(i),n=r}return(n<e.length||t.length===0)&&t.push(e.slice(n)),t}function dt(e){let t=e.toLowerCase();return{lowerValue:t,tokens:ut(t)}}function ft(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=e[r],i=t[r];if(n===i)continue;if(typeof n==`number`&&typeof i==`number`)return n<i?-1:1;let a=String(n),o=String(i);if(a!==o)return a<o?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function pt(e,t){if(e.tokens.length===1&&t.tokens.length===1&&typeof e.tokens[0]==`string`&&typeof t.tokens[0]==`string`)return e.lowerValue===t.lowerValue?0:e.lowerValue<t.lowerValue?-1:1;let n=ft(e.tokens,t.tokens);return n===0?e.lowerValue===t.lowerValue?0:e.lowerValue<t.lowerValue?-1:1:n}function mt(e,t,n){let r=pt(n(e),n(t));return r===0?e===t?0:e<t?-1:1:r}function ht(e,t){return mt(e,t,dt)}function F(e,t){return t===e.segments.length-1?+!!e.isDirectory:1}function gt(e,t){let n=Math.min(e.segments.length,t.segments.length);for(let r=0;r<n;r++){let n=e.segments[r],i=t.segments[r];if(n===i)continue;let a=F(e,r);return a===F(t,r)?ht(n,i):a===1?-1:1}return e.segments.length===t.segments.length?e.isDirectory===t.isDirectory?0:e.isDirectory?-1:1:e.segments.length<t.segments.length?-1:1}function _t(e,t,n){let r=e=>{let t=n.get(e);if(t!=null)return t;let r=dt(e);return n.set(e,r),r},i=Math.min(e.segments.length,t.segments.length);for(let n=0;n<i;n++){let i=e.segments[n],a=t.segments[n];if(i===a)continue;let o=F(e,n);return o===F(t,n)?mt(i,a,r):o===1?-1:1}return e.segments.length===t.segments.length?e.isDirectory===t.isDirectory?0:e.isDirectory?-1:1:e.segments.length<t.segments.length?-1:1}function en(e,t){let n=e.sortKeyById[t];if(n!==void 0)return n;let r=dt(e.valueById[t]);return e.sortKeyById[t]=r,r}function tn(e={}){return{flattenEmptyDirectories:e.flattenEmptyDirectories!==!1,sort:e.sort??`default`}}function nn(e){let t=e.length>0&&e.charCodeAt(e.length-1)===47,n=t?e.length-1:e.length,r=[],i=0;for(let t=0;t<n;t++)e.charCodeAt(t)===47&&(r.push(e.slice(i,t)),i=t+1);return r.push(e.slice(i,n)),{hasTrailingSlash:t,segments:r}}function rn(e){let{hasTrailingSlash:t,segments:n}=nn(e);return{basename:n[n.length-1]??``,isDirectory:t,path:e,segments:n}}function an(e){if(e.length===0)return{requiresDirectory:!1,segments:[]};let{hasTrailingSlash:t,segments:n}=nn(e);return{requiresDirectory:t,segments:n}}function on(){let e=new Map;return e.set(``,0),{idByValue:e,valueById:[``],sortKeyById:[dt(``)]}}function sn(e,t){let n=e.idByValue.get(t);if(n!==void 0)return n;let r=e.valueById.length;return e.idByValue.set(t,r),e.valueById.push(t),r}function cn(e,t){let n=e.valueById[t];if(n===void 0)throw Error(`Unknown segment ID: ${String(t)}`);return n}var ln=Symbol(`pathStorePreparedInputKind`);function un(e,t){return e[ln]=t,e}function dn(e){return{basename:e.basename,depth:e.segments.length,isDirectory:e.isDirectory,path:e.path,segments:e.segments}}function fn(e,t,n){return n==="default"?function(e,t){return gt(e,t)}(e,t):n(dn(e),dn(t))}function pn(){return{depthAndFlags:j(0,3,1),nameId:0,parentId:0,subtreeNodeCount:1,visibleSubtreeCount:1}}function mn(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++)if(e[r]!==t[r])return r;return n}function hn(e){return e.isDirectory?e.segments.length:e.segments.length-1}function gn(e){return Array.isArray(e)&&e.every(e=>typeof e==`object`&&!!e&&typeof e.path==`string`&&Array.isArray(e.segments)&&typeof e.basename==`string`&&typeof e.isDirectory==`boolean`)}function _n(e,t={}){return ir(e,t).map(e=>e.path)}function er(e,t={}){let n=ir(e,t);return un({paths:n.map(e=>e.path),preparedPaths:n},`prepared`)}function tr(e){let t=e.length,n=!1;for(let r=0;r<t;r+=1){let t=e[r];if(t.length>0&&t.charCodeAt(t.length-1)===47){n=!0;break}}return un({paths:e,presortedPaths:e,presortedPathsContainDirectories:n},`presorted`)}function nr(e){let t=e,n=t.preparedPaths;if(t[ln]===`prepared`&&n!=null)return n;if(!gn(n))throw Error(`preparedInput must come from PathStore.prepareInput()`);return n}function I(e){var t;let n=e;return n[ln]===`presorted`&&n.presortedPaths!=null||(t=n.presortedPaths,Array.isArray(t)&&t.every(e=>typeof e==`string`))?n.presortedPaths:null}function rr(e){let t=e;return typeof t.presortedPathsContainDirectories==`boolean`?t.presortedPathsContainDirectories:null}function ir(e,t={}){let n=tn(t),r=st(t);ct(r,`workload.inputFiles`,e.length);let i=P(r,`store.preparePathEntries.parse`,()=>e.map(e=>rn(e)));return P(r,`store.preparePathEntries.sort`,()=>i.sort((e,t)=>fn(e,t,n.sort))),i}var ar=class{directories=new Map;directoryStack=[0];presortedDirectoryNodeIds=[];initialExpandedPathSet;createdDirectoriesAllExpanded=!1;createdDirectoryCount=0;lastPreparedPath=null;nodes=[pn()];options;instrumentation;segmentSortKeyCache=new Map;segmentTable=on();hasDeferredDirectoryIndexes=!1;constructor(e={}){this.instrumentation=st(e),this.options=tn(e);let t=e.initialExpandedPaths??null;if(t==null||t.length===0)this.initialExpandedPathSet=null;else{let e=new Set,n=t.length;for(let r=0;r<n;r+=1){let n=t[r],i=n.length;e.add(i>0&&n.charCodeAt(i-1)===47?n.slice(0,i-1):n)}this.initialExpandedPathSet=e,this.createdDirectoriesAllExpanded=!0}this.directories.set(0,k())}appendPaths(e){return P(this.instrumentation,`store.builder.appendPaths.parse`,()=>this.appendPreparedPaths(e.map(e=>rn(e))))}appendPreparedPaths(e,t=!0){return this.createdDirectoriesAllExpanded=!1,P(this.instrumentation,`store.builder.appendPreparedPaths`,()=>{for(let n of e)this.appendPreparedPath(n,t)}),this}appendPresortedPaths(e,t=null){return P(this.instrumentation,`store.builder.appendPresortedPaths`,()=>{if(t===!1){this.appendPresortedFilePaths(e);return}this.createdDirectoriesAllExpanded=!1;let n=null,r=0,i=this.nodes,a=this.segmentTable,o=a.idByValue,s=a.valueById,c=this.directoryStack,l=0,u=``,d=0;for(let t of e){if(n===t)throw Error(`Duplicate path: "${t}"`);let e=t.length>0&&t.charCodeAt(t.length-1)===47,a=e?t.length-1:t.length,f=0,p=0;if(n!=null){if(u.length>0&&t.length>u.length&&t.startsWith(u))f=d,p=u.length;else{let r=Math.min(a,n.length),i=!0;for(let e=0;e<r;e++){let r=t.charCodeAt(e);if(r!==n.charCodeAt(e)){i=!1;break}r===47&&(f++,p=e+1)}i&&e&&r===a&&n.length>a&&n.charCodeAt(a)===47&&(f++,p=a+1)}}r=l=f;let m=p,h=t.indexOf(`/`,m);for(;h>=0&&h<a;){let e=c[l];if(e===void 0)throw Error(`Directory stack underflow while building the path store`);r++;let n=t.slice(m,h),a=o.get(n);a===void 0&&(a=s.length,o.set(n,a),s.push(n));let u=i.length;i.push({depthAndFlags:j(r,0,1),nameId:a,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),this.recordCreatedDirectoryPath(t.slice(0,h)),l++,c[l]=u,m=h+1,h=t.indexOf(`/`,m)}if(e){if(m<a){let e=c[l];if(e===void 0)throw Error(`Unable to resolve directory parent for "${t}"`);r++;let n=t.slice(m,a),u=o.get(n);u===void 0&&(u=s.length,o.set(n,u),s.push(n));let d=i.length;i.push({depthAndFlags:j(r,0,1),nameId:u,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),l++,c[l]=d,m=a+1}let e=c[l];if(e===void 0)throw Error(`Unable to resolve directory node for "${t}"`);this.promoteDirectoryToExplicit(e,t)}else{let e=c[l];if(e===void 0)throw Error(`Unable to resolve file parent for "${t}"`);let n=t.slice(m),a=o.get(n);a===void 0&&(a=s.length,o.set(n,a),s.push(n)),i.push({depthAndFlags:j(r+1,0),nameId:a,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1})}m!==u.length&&(u=t.substring(0,m),d=r),n=t}c.length=l+1,n!=null&&(this.lastPreparedPath=rn(n)),this.hasDeferredDirectoryIndexes=!0}),this}appendPresortedFilePaths(e){let t=null,n=0,r=this.nodes,i=this.segmentTable,a=i.idByValue,o=i.valueById,s=this.directoryStack,c=0,l=``,u=0;for(let i of e){if(t===i)throw Error(`Duplicate path: "${i}"`);let e=i.length,d=0,f=0;if(t!=null){if(l.length>0&&i.length>l.length&&i.startsWith(l))d=u,f=l.length;else{let n=Math.min(e,t.length);for(let e=0;e<n;e++){let n=i.charCodeAt(e);if(n!==t.charCodeAt(e))break;n===47&&(d++,f=e+1)}}}n=c=d;let p=f,m=i.indexOf(`/`,p);for(;m>=0;){let e=s[c];if(e===void 0)throw Error(`Directory stack underflow while building the path store`);n++;let t=i.slice(p,m),l=a.get(t);l===void 0&&(l=o.length,a.set(t,l),o.push(t));let u=r.length;r.push({depthAndFlags:j(n,0,1),nameId:l,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),this.recordCreatedDirectoryPath(i.slice(0,m)),this.presortedDirectoryNodeIds.push(u),c++,s[c]=u,p=m+1,m=i.indexOf(`/`,p)}let h=s[c];if(h===void 0)throw Error(`Unable to resolve file parent for "${i}"`);let g=i.slice(p),_=a.get(g);_===void 0&&(_=o.length,a.set(g,_),o.push(g)),r.push({depthAndFlags:j(n+1,0),nameId:_,parentId:h,subtreeNodeCount:1,visibleSubtreeCount:1}),p!==l.length&&(l=i.substring(0,p),u=n),t=i}s.length=c+1,t!=null&&(this.lastPreparedPath=rn(t)),this.hasDeferredDirectoryIndexes=!0}finish(e={}){let t=e.skipSubtreeCountPass===!0;return this.hasDeferredDirectoryIndexes?(P(this.instrumentation,`store.builder.buildDirectoryIndexes`,()=>this.buildPresortedFinish(t)),this.hasDeferredDirectoryIndexes=!1):t||P(this.instrumentation,`store.builder.computeSubtreeCounts`,()=>this.computeSubtreeCounts(0)),{directories:this.directories,nodes:this.nodes,options:this.options,rootId:0,segmentTable:this.segmentTable,presortedDirectoryNodeIds:this.presortedDirectoryNodeIds.length>0?this.presortedDirectoryNodeIds:null}}didMatchAllInitialExpandedPaths(){return this.createdDirectoriesAllExpanded&&this.initialExpandedPathSet!=null&&this.createdDirectoryCount===this.initialExpandedPathSet.size}appendPreparedPath(e,t){if(this.hasDeferredDirectoryIndexes&&=(this.buildDirectoryIndexes(),!1),this.lastPreparedPath!=null){if(e.path===this.lastPreparedPath.path)throw Error(`Duplicate path: "${e.path}"`);if(t&&(this.options.sort==="default"?_t(this.lastPreparedPath,e,this.segmentSortKeyCache):fn(this.lastPreparedPath,e,this.options.sort))>0)throw Error(`Builder input must be sorted before appendPaths(): "${e.path}"`)}let n=this.lastPreparedPath,r=hn(e),i=n==null?0:hn(n),a=n==null?0:mn(n.segments,e.segments),o=Math.min(a,r,i);this.directoryStack.length=o+1;for(let n=o;n<r;n++){let r=this.directoryStack[this.directoryStack.length-1];if(r===void 0)throw Error(`Directory stack underflow while building the path store`);let i=t?this.getOrCreateDirectoryChild(r,e.segments[n]):this.createDirectoryChild(r,e.segments[n]);this.directoryStack.push(i)}if(e.isDirectory){let t=this.directoryStack[this.directoryStack.length-1];if(t===void 0)throw Error(`Unable to resolve directory node for "${e.path}"`);this.promoteDirectoryToExplicit(t,e.path),this.lastPreparedPath=e;return}let s=this.directoryStack[this.directoryStack.length-1];if(s===void 0)throw Error(`Unable to resolve file parent for "${e.path}"`);t?this.createFileChild(s,e.basename,e.path):this.createFileChildUnchecked(s,e.basename),this.lastPreparedPath=e}recordCreatedDirectoryPath(e){this.createdDirectoriesAllExpanded&&this.initialExpandedPathSet!=null&&(this.createdDirectoryCount+=1,this.initialExpandedPathSet.has(e)||(this.createdDirectoriesAllExpanded=!1))}createFileChild(e,t,n){let r=sn(this.segmentTable,t),i=this.getDirectoryIndex(e),a=i.childIdByNameId;if(a!=null&&a.get(r)!==void 0)throw Error(`Path collides with an existing entry: "${n}"`);let o=this.nodes[e];if(o===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let s=this.nodes.length;return this.nodes.push({depthAndFlags:j(nt(o)+1,0),nameId:r,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),a?.set(r,s),A(i,s),s}createFileChildUnchecked(e,t){let n=sn(this.segmentTable,t),r=this.getDirectoryIndex(e),i=this.nodes[e];if(i===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let a=this.nodes.length;return this.nodes.push({depthAndFlags:j(nt(i)+1,0),nameId:n,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),r.childIdByNameId!=null&&r.childIdByNameId.set(n,a),A(r,a),a}getOrCreateDirectoryChild(e,t){let n=sn(this.segmentTable,t),r=this.getDirectoryIndex(e);if(r.childIdByNameId!=null){let e=r.childIdByNameId.get(n);if(e!==void 0){let n=this.nodes[e];if(n!=null&&!M(n))throw Error(`Path collides with an existing file while creating directory "${t}"`);return e}}let i=this.nodes[e];if(i===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let a=this.nodes.length;return this.nodes.push({depthAndFlags:j(nt(i)+1,0,1),nameId:n,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),r.childIdByNameId!=null&&r.childIdByNameId.set(n,a),A(r,a),this.directories.set(a,k()),a}createDirectoryChild(e,t){let n=sn(this.segmentTable,t),r=this.getDirectoryIndex(e),i=this.nodes[e];if(i===void 0)throw Error(`Unknown parent node ID: ${String(e)}`);let a=this.nodes.length;return this.nodes.push({depthAndFlags:j(nt(i)+1,0,1),nameId:n,parentId:e,subtreeNodeCount:1,visibleSubtreeCount:1}),r.childIdByNameId!=null&&r.childIdByNameId.set(n,a),A(r,a),this.directories.set(a,k()),a}promoteDirectoryToExplicit(e,t){let n=this.nodes[e];if(n===void 0)throw Error(`Unknown directory node ID: ${String(e)}`);if(!M(n))throw Error(`Path is not a directory: "${t}"`);if(N(n,1))throw Error(`Duplicate path: "${t}"`);at(n,1)}getDirectoryIndex(e){let t=this.directories.get(e);if(t!==void 0)return t;throw Error(`Unknown directory child index for node ${String(e)}`)}buildPresortedFinish(e){let t=this.nodes,n=this.directories;n.set(0,oe());let r=-1,i=null;for(let e=1;e<t.length;e++){let a=t[e],o;if(a!=null){if(M(a)){let t=oe();n.set(e,t),r=e,i=t}a.parentId===r?o=i:(o=n.get(a.parentId),r=a.parentId,i=o??null),o?.childIds.push(e)}}if(!e)for(let e=t.length-1;e>=1;e--){let n=t[e];if(n==null)continue;let r=t[n.parentId];r!=null&&(r.subtreeNodeCount+=n.subtreeNodeCount,r.visibleSubtreeCount+=n.visibleSubtreeCount)}}buildDirectoryIndexes(){let e=this.nodes;for(let t=1;t<e.length;t++){let n=e[t];if(n==null)continue;M(n)&&this.directories.set(t,k());let r=this.directories.get(n.parentId);r!=null&&(r.childIdByNameId!=null&&r.childIdByNameId.set(n.nameId,t),A(r,t))}}computeSubtreeCounts(e){let t=this.nodes[e];if(t===void 0)throw Error(`Unknown node ID: ${String(e)}`);if(!M(t))return t.subtreeNodeCount=1,t.visibleSubtreeCount=1,1;let n=this.getDirectoryIndex(e),r=1;for(let e of n.childIds)r+=this.computeSubtreeCounts(e);return ue(this.nodes,n),t.subtreeNodeCount=r,t.visibleSubtreeCount=r,r}};function or(e,t=`closed`,n=null){let r=sr(t);return{activeNodeCount:e.nodes.length-1,collapsedDirectoryIds:new Set,collapseNewDirectoriesByDefault:!1,defaultExpansion:r,directoriesOpenByDefault:r===`open`,hasCollapsedDirectoryOverrides:!1,directoryLoadInfoById:new Map,expandedDirectoryIds:new Set,instrumentation:n,listeners:new Map,pathCacheByNodeId:new Map([[e.rootId,{path:``,version:0}]]),pathCacheVersion:0,snapshot:e,transactionStack:[]}}function sr(e){if(typeof e!=`number`)return e;if(!Number.isInteger(e)||e<0)throw Error(`initialExpansion must be "open", "closed", or a non-negative integer depth. Received: ${String(e)}`);return e}function cr(e,t){return N(t,2)||e.defaultExpansion===`open`?!0:e.defaultExpansion!==`closed`&&nt(t)<=e.defaultExpansion}function L(e,t,n=e.snapshot.nodes[t]){return n==null||!M(n)?!1:e.directoriesOpenByDefault&&!e.hasCollapsedDirectoryOverrides?!0:e.collapsedDirectoryIds.has(t)?!1:e.expandedDirectoryIds.has(t)?!0:cr(e,n)}function lr(e,t,n,r=e.snapshot.nodes[t]){if(r==null||!M(r))return;let i=cr(e,r);if(n){if(i){e.collapsedDirectoryIds.delete(t),e.hasCollapsedDirectoryOverrides=e.collapsedDirectoryIds.size>0;return}e.expandedDirectoryIds.add(t)}else i?(e.collapsedDirectoryIds.add(t),e.hasCollapsedDirectoryOverrides=!0):e.expandedDirectoryIds.delete(t)}function ur(e,t){let n=e.directoryLoadInfoById.get(t);if(n!=null)return n;let r={activeAttemptId:null,errorMessage:null,nextAttemptId:1,state:`loaded`};return e.directoryLoadInfoById.set(t,r),r}function dr(e,t){return e.directoryLoadInfoById.get(t)?.state??`loaded`}function fr(e,t){let n=ur(e,t);if(n.state===`loading`&&n.activeAttemptId!=null)return{attemptId:n.activeAttemptId,nodeId:t,reused:!0};let r=n.nextAttemptId;return n.activeAttemptId=r,n.errorMessage=null,n.nextAttemptId+=1,n.state=`loading`,{attemptId:r,nodeId:t,reused:!1}}function pr(e,t){let n=ur(e,t);n.activeAttemptId=null,n.errorMessage=null,n.state=`unloaded`}function mr(e,t,n){let r=e.directoryLoadInfoById.get(t);return r==null||r.activeAttemptId!==n?!1:(r.activeAttemptId=null,r.errorMessage=null,r.state=`loaded`,!0)}function hr(e,t,n){return e.directoryLoadInfoById.get(t)?.activeAttemptId===n}function gr(e,t,n,r){let i=e.directoryLoadInfoById.get(t);return i==null||i.activeAttemptId!==n?!1:(i.activeAttemptId=null,i.errorMessage=r??null,i.state=`error`,!0)}function R(e,t){e.directoryLoadInfoById.delete(t)}function z(e,t,n){let r=n,i=e.listeners.get(t);return i==null?e.listeners.set(t,new Set([r])):i.add(r),()=>{let n=e.listeners.get(t);n!=null&&(n.delete(r),n.size===0&&e.listeners.delete(t))}}function _r(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],canonicalChanged:!1,operation:`mark-directory-unloaded`,path:e.path,projectionChanged:e.projectionChanged,visibleCountDelta:null}}function ei(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:!1,operation:`begin-child-load`,path:e.path,projectionChanged:e.projectionChanged,reused:e.reused,visibleCountDelta:null}}function ti(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:e.childEvents.some(e=>e.canonicalChanged),childEvents:e.childEvents,operation:`apply-child-patch`,path:e.path,projectionChanged:e.projectionChanged,visibleCountDelta:null}}function ni(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:!1,operation:`complete-child-load`,path:e.path,projectionChanged:e.projectionChanged,stale:e.stale,visibleCountDelta:null}}function ri(e){return{affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],attemptId:e.attemptId,canonicalChanged:!1,errorMessage:e.errorMessage,operation:`fail-child-load`,path:e.path,projectionChanged:e.projectionChanged,stale:e.stale,visibleCountDelta:null}}function ii(e){return{activeNodeCountAfter:e.activeNodeCountAfter,activeNodeCountBefore:e.activeNodeCountBefore,affectedAncestorIds:e.affectedAncestorIds??[],affectedNodeIds:e.affectedNodeIds??[],cachedPathEntryCountAfter:e.cachedPathEntryCountAfter,cachedPathEntryCountBefore:e.cachedPathEntryCountBefore,canonicalChanged:!1,idsPreserved:e.idsPreserved,loadInfoEntryCountAfter:e.loadInfoEntryCountAfter,loadInfoEntryCountBefore:e.loadInfoEntryCountBefore,mode:e.mode,operation:`cleanup`,projectionChanged:e.projectionChanged,reclaimedCachedPathEntryCount:e.reclaimedCachedPathEntryCount,reclaimedLoadInfoEntryCount:e.reclaimedLoadInfoEntryCount,reclaimedNodeSlotCount:e.reclaimedNodeSlotCount,reclaimedSegmentCount:e.reclaimedSegmentCount,segmentCountAfter:e.segmentCountAfter,segmentCountBefore:e.segmentCountBefore,totalNodeSlotCountAfter:e.totalNodeSlotCountAfter,totalNodeSlotCountBefore:e.totalNodeSlotCountBefore,visibleCountDelta:null}}function B(e,t,n){return{...n,visibleCountDelta:fi(e)-t}}function ai(e,t){let n=fi(e),r={affectedAncestorIds:new Set,affectedNodeIds:new Set,events:[]};e.transactionStack.push(r);try{t()}catch(t){throw si(e,r,!1),t}si(e,r,!0,fi(e)-n)}function oi(e,t){let n=e.instrumentation;n==null?V(e,t):P(n,`store.events.record`,()=>V(e,t))}function V(e,t){let n=e.transactionStack[e.transactionStack.length-1]??null;n==null?ui(e,t):(n.events.push(t),li(n,t))}function si(e,t,n,r=null){if(e.transactionStack.pop()!==t)throw Error(`Transaction stack underflow`);if(!n)return;let i=e.transactionStack[e.transactionStack.length-1]??null;if(i!=null){let n=e.instrumentation;n==null?ci(i,t):P(n,`store.events.batch.merge`,()=>ci(i,t));return}let a=function(e,t){return{affectedAncestorIds:[...e.affectedAncestorIds],affectedNodeIds:[...e.affectedNodeIds],canonicalChanged:e.events.some(e=>e.canonicalChanged),events:[...e.events],operation:`batch`,projectionChanged:e.events.some(e=>e.projectionChanged),visibleCountDelta:t}}(t,r),o=e.instrumentation;o==null?ui(e,a):P(o,`store.events.batch.commit`,()=>ui(e,a))}function H(e,t){for(let n of t.affectedAncestorIds)e.affectedAncestorIds.add(n);for(let n of t.affectedNodeIds)e.affectedNodeIds.add(n)}function ci(e,t){for(let n of t.events)e.events.push(n);H(e,t)}function li(e,t){for(let n of t.affectedNodeIds)e.affectedNodeIds.add(n);for(let n of t.affectedAncestorIds)e.affectedAncestorIds.add(n)}function ui(e,t){let n=e.instrumentation;n==null?di(e,t):P(n,`store.events.emit`,()=>di(e,t))}function di(e,t){e.listeners.get(t.operation)?.forEach(e=>e(t)),e.listeners.get(`*`)?.forEach(e=>e(t))}function fi(e){return e.snapshot.nodes[e.snapshot.rootId]?.visibleSubtreeCount??0}function pi(e,t){if(e.snapshot.options.flattenEmptyDirectories!==!0)return null;let n=e.snapshot.nodes[t];if(n==null||!M(n)||N(n,2))return null;let r=e.snapshot.directories.get(t);if(r==null||r.childIds.length!==1)return null;let i=r.childIds[0];if(i==null)return null;let a=e.snapshot.nodes[i];return a==null||!M(a)?null:i}function mi(e,t){let n=t;for(;;){let t=pi(e,n);if(t==null)return n;n=t}}function hi(e,t){let n=[t],r=t;for(;;){let t=pi(e,r);if(t==null)return n;n.push(t),r=t}}function gi(e,t){let n=t==null?e.snapshot.rootId:W(e,t);return n==null?[]:sa(e,n)}function _i(e,t){var n;let r=rn(t),i=r.isDirectory?r.segments:r.segments.slice(0,-1),a=io(e,ro(e,i)),{createdNodeIds:o,directoryId:s}=ca(e,i),c=new Set(o),l=s;if(r.isDirectory){let n=K(e,s);if(N(n,1))throw Error(`Path already exists: "${t}"`);at(n,1),e.pathCacheByNodeId.set(s,{path:t,version:e.pathCacheVersion}),c.add(s)}else l=ua(e,s,r.basename),c.add(l);ra(e,s);let u=io(e,s);return n={affectedAncestorIds:aa(e,l),affectedNodeIds:[...c],path:t,projectionChanged:ao(a,u)},{affectedAncestorIds:n.affectedAncestorIds??[],affectedNodeIds:n.affectedNodeIds??[],canonicalChanged:!0,operation:`add`,path:n.path,projectionChanged:n.projectionChanged,visibleCountDelta:null}}function ea(e,t,n){var r;let i=W(e,t);if(i==null)throw Error(`Path does not exist: "${t}"`);let a=K(e,i);if(N(a,2))throw Error(`The root node cannot be removed`);if(M(a)&&G(e,i).childIds.length>0&&n.recursive!==!0)throw Error(`Cannot remove a non-empty directory without recursive: "${t}"`);let o=a.parentId,s=io(e,o),c=to(e,i);pa(e,o,i,a.nameId),no(e,o),ra(e,o);let l=io(e,o);return r={affectedAncestorIds:aa(e,o),affectedNodeIds:c,path:t,projectionChanged:ao(s,l),recursive:n.recursive===!0},{affectedAncestorIds:r.affectedAncestorIds??[],affectedNodeIds:r.affectedNodeIds??[],canonicalChanged:!0,operation:`remove`,path:r.path,projectionChanged:r.projectionChanged,recursive:r.recursive,visibleCountDelta:null}}function ta(e,t,n,r){var i;let a=W(e,t);if(a==null)throw Error(`Source path does not exist: "${t}"`);let o=K(e,a);if(N(o,2))throw Error(`The root node cannot be moved`);let s=r.collision??`error`,c=_a(e,a,n),l=io(e,o.parentId),u=io(e,c.parentId),d=cn(e.snapshot.segmentTable,o.nameId),f=sn(e.snapshot.segmentTable,c.basename);if(c.parentId===o.parentId&&d===c.basename)return null;if(M(o)&&lo(e,a,c.parentId))throw Error(`Cannot move a directory into one of its descendants`);let p=se(e.snapshot.nodes,G(e,c.parentId)).get(f),m=c.existingNodeId??p??null;if(m!=null&&m!==a&&eo(e,m,s,rt(o))===`skip`)return null;let h=o.parentId;pa(e,h,a,o.nameId),o.parentId=c.parentId,o.nameId=f,e.pathCacheByNodeId.delete(a),co(e,a),fa(e,c.parentId,a),no(e,h),e.pathCacheVersion++,ra(e,h),c.parentId!==h&&ra(e,c.parentId);let g=io(e,h),_=io(e,c.parentId);return i={affectedAncestorIds:[...new Set([...aa(e,h),...aa(e,c.parentId)])],affectedNodeIds:[a],from:t,projectionChanged:oo([l,u],[g,_]),to:U(e,a)},{affectedAncestorIds:i.affectedAncestorIds??[],affectedNodeIds:i.affectedNodeIds??[],canonicalChanged:!0,from:i.from,operation:`move`,projectionChanged:i.projectionChanged,to:i.to,visibleCountDelta:null}}function na(e,t,n){return e.pathCacheByNodeId.set(t,{path:n,version:e.pathCacheVersion}),n}function U(e,t){let n=K(e,t),r=function(e,t){let n=e.pathCacheByNodeId.get(t);return n!=null&&n.version===e.pathCacheVersion?n.path:null}(e,t);if(r!=null)return r;if(N(n,2))return na(e,t,``);let i=U(e,n.parentId),a=cn(e.snapshot.segmentTable,n.nameId),o=i.length===0?a:`${i}${a}`;return na(e,t,M(n)?`${o}/`:o)}function ra(e,t){let n=e.instrumentation;n==null?fo(e,t):P(n,`store.recomputeCountsUpwardFrom`,()=>fo(e,t))}function ia(e,t){let n=[[t,0]],{nodes:r,directories:i}=e.snapshot;for(;n.length>0;){let t=n[n.length-1],a=t[0],o=r[a];if(o==null||!M(o)){uo(e,a,o,!0),n.pop();continue}let s=i.get(a);if(s==null||t[1]>=s.childIds.length){uo(e,a,o,!0),n.pop();continue}let c=s.childIds[t[1]++];n.push([c,0])}}function aa(e,t){let n=[],r=t;for(;r!=null;){let t=K(e,r);if(n.push(r),r===e.snapshot.rootId)break;r=t.parentId}return n}function W(e,t){if(t.length===0)return e.snapshot.rootId;let n=an(t);return oa(e,n.segments,n.requiresDirectory)}function oa(e,t,n){let r=e.snapshot.rootId;for(let n of t){let t=e.snapshot.segmentTable.idByValue.get(n);if(t===void 0)return null;let i=e.snapshot.directories.get(r);if(i==null)return null;let a=se(e.snapshot.nodes,i).get(t);if(a===void 0)return null;r=a}let i=K(e,r);return n&&!M(i)?null:r}function G(e,t){let n=e.snapshot.directories.get(t);if(n===void 0)throw Error(`Unknown directory child index for node ${String(t)}`);return n}function K(e,t){let n=e.snapshot.nodes[t];if(n===void 0||N(n,4))throw Error(`Unknown node ID: ${String(t)}`);return n}function sa(e,t){let n=e.snapshot.nodes[t];if(n===void 0||N(n,4))return[];if(!M(n))return[U(e,t)];if(G(e,t).childIds.length===0)return N(n,1)&&!N(n,2)?[U(e,t)]:[];let r=[],i=[{childIndex:0,nodeId:t}];for(;i.length>0;){let t=i[i.length-1];if(t==null)break;let n=e.snapshot.nodes[t.nodeId];if(n===void 0||N(n,4)){i.pop();continue}if(!M(n)){r.push(U(e,t.nodeId)),i.pop();continue}let a=G(e,t.nodeId);if(a.childIds.length===0){N(n,1)&&!N(n,2)&&r.push(U(e,t.nodeId)),i.pop();continue}let o=a.childIds[t.childIndex];o==null?i.pop():(t.childIndex++,i.push({childIndex:0,nodeId:o}))}return r}function ca(e,t){let n=[],r=e.snapshot.rootId;for(let i of t){let t=sn(e.snapshot.segmentTable,i),a=G(e,r),o=se(e.snapshot.nodes,a).get(t);if(o!==void 0){if(!M(K(e,o)))throw Error(`Cannot create a directory that collides with an existing file: "${i}"`);r=o}else r=la(e,r,t),n.push(r)}return{createdNodeIds:n,directoryId:r}}function la(e,t,n){let r=K(e,t),i=e.snapshot.nodes.length;return e.snapshot.nodes.push({depthAndFlags:j(nt(r)+1,0,1),nameId:n,parentId:t,subtreeNodeCount:1,visibleSubtreeCount:1}),e.snapshot.directories.set(i,k()),fa(e,t,i),e.collapseNewDirectoriesByDefault&&(e.collapsedDirectoryIds.add(i),e.hasCollapsedDirectoryOverrides=!0),e.activeNodeCount++,i}function ua(e,t,n){let r=sn(e.snapshot.segmentTable,n),i=G(e,t);if(se(e.snapshot.nodes,i).has(r))throw Error(`Path already exists: "${function(e,t,n){let r=U(e,t);return r.length===0?n:`${r}${n}`}(e,t,n)}"`);let a=K(e,t),o=e.snapshot.nodes.length;return e.snapshot.nodes.push({depthAndFlags:j(nt(a)+1,0),nameId:r,parentId:t,subtreeNodeCount:1,visibleSubtreeCount:1}),fa(e,t,o),e.activeNodeCount++,o}function da(e,t,n){let r=0,i=t.childIds.length;for(;r<i;){let a=r+i>>>1,o=t.childIds[a];o==null||ma(e,n,o)<0?i=a:r=a+1}return r}function fa(e,t,n){let r=G(e,t),i=K(e,n);se(e.snapshot.nodes,r).set(i.nameId,n),de(r,n,i.subtreeNodeCount,i.visibleSubtreeCount);let a=da(e,r,n);r.childIds.splice(a,0,n),le(r,a),me(e.snapshot.nodes,r)}function pa(e,t,n,r){let i=G(e,t),a=ce(i),o=a.get(n)??-1;se(e.snapshot.nodes,i).delete(r),a.delete(n);let s=e.snapshot.nodes[n];s!=null&&de(i,n,-s.subtreeNodeCount,-s.visibleSubtreeCount),o>=0&&(i.childIds.splice(o,1),le(i,o),me(e.snapshot.nodes,i))}function ma(e,t,n){let r=e.snapshot.options.sort;return r==="default"?ha(e,t,n):r(ga(e,t),ga(e,n))}function ha(e,t,n){let r=K(e,t),i=K(e,n),a=M(r);if(a!==M(i))return a?-1:1;let o=pt(en(e.snapshot.segmentTable,r.nameId),en(e.snapshot.segmentTable,i.nameId));if(o!==0)return o;let s=cn(e.snapshot.segmentTable,r.nameId),c=cn(e.snapshot.segmentTable,i.nameId);return s===c?t<n?-1:1:s<c?-1:1}function ga(e,t){let n=K(e,t),r=U(e,t),i=M(n),a=i?r.slice(0,-1):r;return{basename:cn(e.snapshot.segmentTable,n.nameId),depth:nt(n),isDirectory:i,path:r,segments:a.length===0?[]:a.split(`/`)}}function _a(e,t,n){let r=K(e,t),i=W(e,n);if(i!=null){let t=K(e,i);if(M(t))return{basename:cn(e.snapshot.segmentTable,r.nameId),existingNodeId:null,parentId:i};let a=an(n).segments;return{basename:a[a.length-1]??``,existingNodeId:i,parentId:t.parentId}}let a=an(n),o=a.segments[a.segments.length-1]??``,s=a.segments.slice(0,-1),c=s.length===0?e.snapshot.rootId:oa(e,s,!0);if(c==null)throw Error(`Destination parent does not exist: "${n}"`);return{basename:o,existingNodeId:null,parentId:c}}function eo(e,t,n,r){if(n===`skip`)return`skip`;if(n===`error`)throw Error(`Destination already exists: "${U(e,t)}"`);let i=K(e,t);if(rt(i)!==r)throw Error(`replace collision requires the same source and destination kinds`);if(M(i)&&G(e,t).childIds.length>0)throw Error(`replace collision does not support non-empty directories`);let a=i.parentId,o=i.nameId;return to(e,t),pa(e,a,t,o),no(e,a),ra(e,a),`handled`}function to(e,t){let n=[],r=[{nodeId:t,visitedChildren:!1}];for(;r.length>0;){let t=r.pop();if(t==null)break;let i=K(e,t.nodeId);if(t.visitedChildren||!M(i)){M(i)&&e.snapshot.directories.delete(t.nodeId),at(i,4),e.pathCacheByNodeId.delete(t.nodeId),e.collapsedDirectoryIds.delete(t.nodeId)&&(e.hasCollapsedDirectoryOverrides=e.collapsedDirectoryIds.size>0),e.expandedDirectoryIds.delete(t.nodeId),R(e,t.nodeId),e.activeNodeCount--,n.push(t.nodeId);continue}r.push({nodeId:t.nodeId,visitedChildren:!0});let a=G(e,t.nodeId);for(let e=a.childIds.length-1;e>=0;e--){let t=a.childIds[e];t!=null&&r.push({nodeId:t,visitedChildren:!1})}}return n}function no(e,t){let n=t;for(;n!=null;){let t=K(e,n);if(!M(t)||N(t,2)||G(e,n).childIds.length>0)return;at(t,1),n=t.parentId===n?null:t.parentId}}function ro(e,t){let n=e.snapshot.rootId;for(let r of t){let t=e.snapshot.segmentTable.idByValue.get(r);if(t==null)break;let i=se(e.snapshot.nodes,G(e,n)).get(t);if(i==null||!M(K(e,i)))break;n=i}return n}function io(e,t){let n=so(e,t);if(n==null)return null;let r=mi(e,n),i=K(e,r),a=n===r?null:hi(e,n).map(t=>U(e,t));return JSON.stringify({flattenedSegmentPaths:a,hasChildren:G(e,r).childIds.length>0,path:U(e,r),terminalKind:rt(i)})}function ao(e,t){return oo([e],[t])}function oo(e,t){for(let n=0;n<e.length;n+=1){let r=e[n],i=t[n];if(r==null||i==null||r!==i)return!0}return!1}function so(e,t){let n=t;for(;n!=null;){let t=K(e,n);if(!M(t)||N(t,2))return null;if(!L(e,n,t))return n;n=t.parentId}return null}function co(e,t){let n=K(e,t);if(function(e,t){e.depthAndFlags=j(t,it(e),rt(e))}(n,(t===e.snapshot.rootId?-1:nt(K(e,n.parentId)))+1),!M(n))return;let r=G(e,t);for(let t of r.childIds)co(e,t)}function lo(e,t,n){let r=n;for(;r!=null;){if(r===t)return!0;let n=K(e,r);if(r===e.snapshot.rootId)return!1;r=n.parentId}return!1}function uo(e,t,n=K(e,t),r=!1){let i=e.instrumentation;i==null?po(e,t,n,r):P(i,`store.recomputeNodeCounts`,()=>po(e,t,n,r))}function fo(e,t){let n=t;for(;n!=null;){let t=K(e,n),r=t.subtreeNodeCount,i=t.visibleSubtreeCount;if(uo(e,n,t),n===e.snapshot.rootId)return;let a=t.subtreeNodeCount-r,o=t.visibleSubtreeCount-i,s=t.parentId;(a!==0||o!==0)&&de(G(e,s),n,a,o),n=s}}function po(e,t,n,r){if(!M(n)){n.subtreeNodeCount=1,n.visibleSubtreeCount=1;return}let i=G(e,t);if(r){let t=e.instrumentation;t==null?ue(e.snapshot.nodes,i):P(t,`store.recomputeNodeCounts.rebuildChildAggregates`,()=>ue(e.snapshot.nodes,i))}let a=1+i.totalChildSubtreeNodeCount,o=i.totalChildVisibleSubtreeCount;n.subtreeNodeCount=a,n.visibleSubtreeCount=N(n,2)?o:pi(e,t)==null?L(e,t,n)?1+o:1:o}function mo(e){return e!=null&&!N(e,4)}function ho(e,t){let n=e.snapshot.nodes[t];return!mo(n)||!M(n)||N(n,2)?null:n}function go(e){let t=0;for(let[n,r]of e.pathCacheByNodeId)r.version===e.pathCacheVersion&&mo(e.snapshot.nodes[n])&&(t+=1);return t}function _o(e){return{activeNodeCount:e.activeNodeCount,cachedPathEntryCount:go(e),loadInfoEntryCount:e.directoryLoadInfoById.size,segmentCount:function(e){return Math.max(0,e.valueById.length-1)}(e.snapshot.segmentTable),totalNodeSlotCount:Math.max(0,e.snapshot.nodes.length-1)}}function es(e,t,n,r){return{activeNodeCountAfter:r.activeNodeCount,activeNodeCountBefore:n.activeNodeCount,cachedPathEntryCountAfter:r.cachedPathEntryCount,cachedPathEntryCountBefore:n.cachedPathEntryCount,idsPreserved:t,loadInfoEntryCountAfter:r.loadInfoEntryCount,loadInfoEntryCountBefore:n.loadInfoEntryCount,mode:e,reclaimedCachedPathEntryCount:n.cachedPathEntryCount-r.cachedPathEntryCount,reclaimedLoadInfoEntryCount:n.loadInfoEntryCount-r.loadInfoEntryCount,reclaimedNodeSlotCount:n.totalNodeSlotCount-r.totalNodeSlotCount,reclaimedSegmentCount:n.segmentCount-r.segmentCount,segmentCountAfter:r.segmentCount,segmentCountBefore:n.segmentCount,totalNodeSlotCountAfter:r.totalNodeSlotCount,totalNodeSlotCountBefore:n.totalNodeSlotCount}}function ts(e){let t=[],n=[];for(let n of e.collapsedDirectoryIds)ho(e,n)!=null&&t.push(U(e,n));for(let t of e.expandedDirectoryIds)ho(e,t)!=null&&n.push(U(e,t));return{collapsedPaths:t,expandedPaths:n}}function ns(e){let t=[];for(let[n,r]of e.directoryLoadInfoById)ho(e,n)!=null&&dr(e,n)!==`loaded`&&t.push({info:{activeAttemptId:null,errorMessage:r.errorMessage,nextAttemptId:r.nextAttemptId,state:r.state},path:U(e,n)});return t}function rs(e,t){e.collapsedDirectoryIds.clear(),e.hasCollapsedDirectoryOverrides=!1,e.expandedDirectoryIds.clear();for(let n of t.expandedPaths){let t=W(e,n);t!=null&&lr(e,t,!0,K(e,t))}for(let n of t.collapsedPaths){let t=W(e,n);t!=null&&lr(e,t,!1,K(e,t))}}function is(e,t){e.directoryLoadInfoById.clear();for(let n of t){let t=W(e,n.path);t!=null&&ho(e,t)!=null&&e.directoryLoadInfoById.set(t,{activeAttemptId:null,errorMessage:n.info.errorMessage,nextAttemptId:n.info.nextAttemptId,state:n.info.state})}}function as(e){let t=e.snapshot.segmentTable,n=on();for(let r of e.snapshot.nodes)mo(r)&&(r.nameId=N(r,2)?0:sn(n,cn(t,r.nameId)));e.snapshot.segmentTable=n}function os(e){for(let[t,n]of e.snapshot.directories){let r=e.snapshot.nodes[t];if(!mo(r)||!M(r)){e.snapshot.directories.delete(t);continue}let i=n.childIds.filter(n=>{let r=e.snapshot.nodes[n];return mo(r)&&r.parentId===t});n.childIds=i,n.childIdByNameId=new Map(i.map(t=>[K(e,t).nameId,t])),n.childPositionById=new Map(i.map((e,t)=>[e,t])),ue(e.snapshot.nodes,n)}}function ss(e){let t=e.snapshot.nodes.length-1;for(;t>e.snapshot.rootId&&!mo(e.snapshot.nodes[t]);)--t;e.snapshot.nodes.length=t+1}function cs(e){let t=ts(e),n=ns(e);P(e.instrumentation,`store.cleanup.stable.clearPathCaches`,()=>function(e){e.pathCacheVersion+=1,e.pathCacheByNodeId.clear(),e.pathCacheByNodeId.set(e.snapshot.rootId,{path:``,version:e.pathCacheVersion})}(e)),P(e.instrumentation,`store.cleanup.stable.rebuildSegmentTable`,()=>as(e)),P(e.instrumentation,`store.cleanup.stable.rebuildDirectoryIndexes`,()=>os(e)),P(e.instrumentation,`store.cleanup.stable.trimTrailingRemovedNodeSlots`,()=>ss(e)),P(e.instrumentation,`store.cleanup.stable.restoreExpansionOverrides`,()=>rs(e,t)),P(e.instrumentation,`store.cleanup.stable.restoreDirectoryLoadInfos`,()=>is(e,n)),P(e.instrumentation,`store.cleanup.stable.recomputeCounts`,()=>ia(e,e.snapshot.rootId))}function ls(e){let t=ts(e),n=ns(e),r=P(e.instrumentation,`store.cleanup.aggressive.listPaths`,()=>gi(e)),i=function(e,t){return t==null||Object.defineProperty(e,ot,{configurable:!0,enumerable:!1,value:t,writable:!1}),e}({...e.snapshot.options},e.instrumentation),a=P(e.instrumentation,`store.cleanup.aggressive.rebuildSnapshot`,()=>{let e=new ar(i);return e.appendPaths(r),e.finish()});e.snapshot=a,e.activeNodeCount=a.nodes.length-1,e.pathCacheByNodeId=new Map([[a.rootId,{path:``,version:0}]]),e.pathCacheVersion=0,P(e.instrumentation,`store.cleanup.aggressive.restoreExpansionOverrides`,()=>rs(e,t)),P(e.instrumentation,`store.cleanup.aggressive.restoreDirectoryLoadInfos`,()=>is(e,n)),P(e.instrumentation,`store.cleanup.aggressive.recomputeCounts`,()=>ia(e,e.snapshot.rootId))}function us(e){for(let t of e.directoryLoadInfoById.values())if(t.state===`loading`&&t.activeAttemptId!=null)return!0;return!1}function ds(e,t){let n=_o(e);t===`stable`?P(e.instrumentation,`store.cleanup.stable`,()=>cs(e)):P(e.instrumentation,`store.cleanup.aggressive`,()=>ls(e));let r=_o(e);return es(t,t===`stable`,n,r)}var fs=64;function ps(e,t){let n=t+2;if(n<=e.length)return e;let r=e.length;for(;r<n;)r*=2;let i=new Int32Array(r);return i.fill(-1),i.set(e),i}function q(e){return K(e,e.snapshot.rootId).visibleSubtreeCount}function ms(e,t,n,r){let i=K(e,t.terminalNodeId),a=Math.max(1,i.visibleSubtreeCount);return Math.min(r-1,n+a-1)}function hs(e,t,n,r){return{ancestorPaths:r,index:t.index,posInSet:t.posInSet,row:gc(e,t.cursor),setSize:t.setSize,subtreeEndIndex:ms(e,t.cursor,t.index,n)}}function gs(e,t,n,r,i,a){let o=G(e,t),{childIndex:s,childVisibleIndex:c,localVisibleIndex:l}=fe(e.snapshot.nodes,o,n),u=o.childIds[s];if(u==null)throw Error(`Visible index ${String(n)} is out of range`);return _s(e,u,l,r+c,i+1,s,o.childIds.length,a)}function _s(e,t,n,r,i,a,o,s){if(!M(K(e,t))){if(n===0)return{ancestors:s,cursor:{headNodeId:t,terminalNodeId:t,visibleDepth:i},index:r,posInSet:a,setSize:o};throw Error(`Visible index ${String(n)} is out of range for file`)}let c=uc(e,t,i);if(n===0)return{ancestors:s,cursor:c,index:r,posInSet:a,setSize:o};let l=K(e,c.terminalNodeId);if(!M(l)||!L(e,c.terminalNodeId,l))throw Error(`Visible index ${String(n)} is out of range for collapsed directory`);return gs(e,c.terminalNodeId,n-1,r+1,c.visibleDepth,[...s,{cursor:c,index:r,posInSet:a,setSize:o}])}function ec(e,t){let n=q(e);if(t<0||t>=n)return null;let r=gs(e,e.snapshot.rootId,t,0,-1,[]),i=r.ancestors.map(t=>U(e,t.cursor.terminalNodeId)),a=null;return{ancestorPaths:i,get ancestorRows(){if(a!=null)return a;let t=[],i=[];for(let a of r.ancestors){let r=hs(e,a,n,[...i]);t.push(r),i.push(r.row.path)}return a=t},index:r.index,posInSet:r.posInSet,row:gc(e,r.cursor),setSize:r.setSize,subtreeEndIndex:ms(e,r.cursor,r.index,n)}}function tc(e,t,n){let r=e.instrumentation,i=q(e);if(i<=0||n<t)return[];let a=Math.max(0,Math.min(t,i-1)),o=Math.max(a,Math.min(n,i-1));if(r==null){if(a===0)return hc(e,o+1);let t=[],n=sc(e,a);for(let r=a;r<=o&&n!=null;r++){let r=gc(e,n);t.push(r),n=fc(e,n)}return t}let s=[],c=0,l=0,u=P(r,`store.getVisibleSlice.selectFirstRow`,()=>sc(e,a));for(let t=a;t<=o&&u!=null;t++){let t=P(r,`store.getVisibleSlice.materializeRow`,()=>gc(e,u));s.push(t),t.isFlattened&&(c++,l+=t.flattenedSegments?.length??0),u=P(r,`store.getVisibleSlice.advanceCursor`,()=>fc(e,u))}return ct(r,`workload.visibleRowsRead`,s.length),ct(r,`workload.flattenedRowsRead`,c),ct(r,`workload.flattenedSegmentsRead`,l),s}function nc(e,t=q(e)){let n=e.instrumentation;return n==null?mc(e,t):P(n,`store.getVisibleTreeProjection`,()=>mc(e,t))}function rc(e){return pc(nc(e))}function ic(e,t){let n=W(e,t);if(n==null||n===e.snapshot.rootId||M(K(e,n))&&mi(e,n)!==n)return null;let r=0,i=n,{nodes:a,rootId:o}=e.snapshot;for(;i!==o;){let t=K(e,i).parentId,n=G(e,t),s=ce(n).get(i);if(s==null)throw Error(`Child ${String(i)} was not found in its parent index`);if(r+=pe(a,n,s),t!==o){let n=K(e,t),a=pi(e,t);if(!L(e,t,n)&&a!==i)return null;mi(e,t)===t&&(r+=1)}i=t}return r}function ac(e,t){var n;let r=W(e,t);if(r==null)throw Error(`Path does not exist: "${t}"`);let i=K(e,r);if(!M(i))throw Error(`Path is not a directory: "${t}"`);return L(e,r,i)?null:(lr(e,r,!0,i),ra(e,r),n={affectedAncestorIds:aa(e,r),affectedNodeIds:[r],path:t,projectionChanged:!0},{affectedAncestorIds:n.affectedAncestorIds??[],affectedNodeIds:n.affectedNodeIds??[],canonicalChanged:!1,operation:`expand`,path:n.path,projectionChanged:!0,visibleCountDelta:null})}function oc(e,t){var n;let r=W(e,t);if(r==null)throw Error(`Path does not exist: "${t}"`);let i=K(e,r);if(!M(i))throw Error(`Path is not a directory: "${t}"`);return L(e,r,i)?(lr(e,r,!1,i),ra(e,r),n={affectedAncestorIds:aa(e,r),affectedNodeIds:[r],path:t,projectionChanged:!0},{affectedAncestorIds:n.affectedAncestorIds??[],affectedNodeIds:n.affectedNodeIds??[],canonicalChanged:!1,operation:`collapse`,path:n.path,projectionChanged:!0,visibleCountDelta:null}):null}function sc(e,t){return t<0||t>=q(e)?null:cc(e,e.snapshot.rootId,t,-1)}function cc(e,t,n,r){let i=G(e,t),a=e.instrumentation,{childIndex:o,localVisibleIndex:s}=a==null?fe(e.snapshot.nodes,i,n):P(a,`store.getVisibleSlice.selectChildIndex`,()=>fe(e.snapshot.nodes,i,n)),c=i.childIds[o];if(c!=null)return lc(e,c,s,r+1);throw Error(`Visible index ${String(n)} is out of range`)}function lc(e,t,n,r){if(!M(K(e,t))){if(n===0)return{headNodeId:t,terminalNodeId:t,visibleDepth:r};throw Error(`Visible index ${String(n)} is out of range for file`)}let i=uc(e,t,r);if(n===0)return i;let a=K(e,i.terminalNodeId);if(!M(a)||!L(e,i.terminalNodeId,a))throw Error(`Visible index ${String(n)} is out of range for collapsed directory`);return cc(e,i.terminalNodeId,n-1,i.visibleDepth)}function uc(e,t,n){return M(K(e,t))?e.instrumentation==null?{headNodeId:t,terminalNodeId:mi(e,t),visibleDepth:n}:{headNodeId:t,terminalNodeId:P(e.instrumentation,`store.getVisibleSlice.flatten.resolveTerminalDirectory`,()=>mi(e,t)),visibleDepth:n}:{headNodeId:t,terminalNodeId:t,visibleDepth:n}}function dc(e,t){let n=K(e,t);if(!M(n))return!0;let r=n.parentId;return r===e.snapshot.rootId||pi(e,r)!==t}function fc(e,t){let n=K(e,t.terminalNodeId);if(M(n)){let r=G(e,t.terminalNodeId);if(L(e,t.terminalNodeId,n)&&r.childIds.length>0){let n=r.childIds[0];return n==null?null:lc(e,n,0,t.visibleDepth+1)}}let r=t.terminalNodeId,i=t.visibleDepth;for(;;){let t=K(e,r);if(r===e.snapshot.rootId)return null;let n=t.parentId,a=G(e,n),o=ce(a).get(r)??-1;if(o<0)throw Error(`Child ${String(r)} was not found in its parent index`);let s=a.childIds[o+1]??null;if(s!=null)return lc(e,s,0,i);dc(e,r)&&i--,r=n}}function pc(e){let t=e.paths.length,n=Array(t);for(let r=0;r<t;r+=1){let t=e.getParentIndex(r);n[r]={index:r,parentPath:t>=0?e.paths[t]??null:null,path:e.paths[r]??``,posInSet:e.posInSetByIndex[r]??0,setSize:e.setSizeByIndex[r]??0}}return{getParentIndex:e.getParentIndex,rows:n,get visibleIndexByPath(){return e.visibleIndexByPath}}}function mc(e,t){let n=Array(t),r=new Int32Array(t),i=new Int32Array(t),a=new Int32Array(t),o=new Int32Array(fs);o.fill(-1);let s=0,{nodes:c,directories:l,segmentTable:u}=e.snapshot,d=[[l.get(e.snapshot.rootId),0,-1,``]],f=e.snapshot.options.flattenEmptyDirectories,p=e.pathCacheByNodeId,m=e.pathCacheVersion,h=u.valueById;for(;d.length>0&&s<t;){let t=d[d.length-1],u=t[0];if(t[1]>=u.childIds.length){d.pop();continue}let g=t[1],_=u.childIds[t[1]++],v=c[_],y=t[2]+1,b=t[3];o=ps(o,y);let x,S=_;if(M(v))S=f?mi(e,_):_,x=S===_?`${b}${h[v.nameId]}/`:U(e,S);else{let e=p.get(_);x=e!=null&&e.version===m?e.path:`${b}${h[v.nameId]}`}let C=o[y];r[s]=C,n[s]=x,i[s]=g,a[s]=u.childIds.length,o[y+1]=s,s+=1;let ee=c[S];ee!=null&&M(ee)&&L(e,S,ee)&&d.push([l.get(S),0,y,x])}s<t&&(n.length=s);let g=r.subarray(0,s),_=i.subarray(0,s),v=a.subarray(0,s),y=null;return{getParentIndex(e){return e<0||e>=s?-1:g[e]??-1},paths:n,posInSetByIndex:_,setSizeByIndex:v,get visibleIndexByPath(){if(y==null){y=new Map;for(let e=0;e<s;e+=1)y.set(n[e]??``,e)}return y}}}function hc(e,t){let n=Array(t),r=0,{nodes:i,directories:a,segmentTable:o}=e.snapshot,s=[[a.get(e.snapshot.rootId),0,-1]],c=o.valueById,l=e.snapshot.options.flattenEmptyDirectories,u=e.pathCacheByNodeId,d=e.pathCacheVersion;for(;s.length>0&&r<t;){let t=s[s.length-1],o=t[0];if(t[1]>=o.childIds.length){s.pop();continue}let f=o.childIds[t[1]++],p=i[f],m=t[2]+1;if(!M(p)){let t=u.get(f);n[r++]={depth:m,flattenedSegments:void 0,hasChildren:!1,id:f,isExpanded:!1,isFlattened:!1,isLoading:!1,kind:`file`,loadState:void 0,name:c[p.nameId],path:t!=null&&t.version===d?t.path:U(e,f)};continue}let h=l?mi(e,f):f,g={headNodeId:f,terminalNodeId:h,visibleDepth:m};n[r++]=gc(e,g);let _=i[h];_!=null&&M(_)&&L(e,h,_)&&s.push([a.get(h),0,m])}return r<t&&(n.length=r),n}function gc(e,t){let n=K(e,t.terminalNodeId),r=M(n)?_c(e,t):null,i=U(e,t.terminalNodeId),a=cn(e.snapshot.segmentTable,n.nameId),o=M(n)&&G(e,t.terminalNodeId).childIds.length>0,s=t.headNodeId!==t.terminalNodeId,c=e.instrumentation,l=s?c==null?hi(e,t.headNodeId).map(n=>{let r=K(e,n);return{isTerminal:n===t.terminalNodeId,name:cn(e.snapshot.segmentTable,r.nameId),nodeId:n,path:U(e,n)}}):P(c,`store.getVisibleSlice.flatten.collectSegments`,()=>hi(e,t.headNodeId).map(n=>{let r=K(e,n);return{isTerminal:n===t.terminalNodeId,name:cn(e.snapshot.segmentTable,r.nameId),nodeId:n,path:U(e,n)}})):void 0;return{depth:t.visibleDepth,flattenedSegments:l,hasChildren:o,id:t.terminalNodeId,isExpanded:M(n)&&L(e,t.terminalNodeId,n),isFlattened:s,isLoading:r===`loading`,kind:M(n)?`directory`:`file`,loadState:r==null||r===`loaded`?void 0:r,name:a,path:i}}function _c(e,t){if(t.headNodeId===t.terminalNodeId)return dr(e,t.terminalNodeId);let n=hi(e,t.headNodeId),r=!1,i=!1;for(let t of n){let n=dr(e,t);if(n===`loading`)return`loading`;n===`error`?i=!0:n===`unloaded`&&(r=!0)}return i?`error`:r?`unloaded`:`loaded`}var el=8;function tl(e){let{nodes:t,directories:n,rootId:r,options:i}=e,a=t.length,o=new Int32Array(a),s=new Int32Array(a),c=new Int32Array(a),l=new Int32Array(a),u=new Int32Array(a),d=new Int32Array(a),f=new Int32Array(a);for(let e=0;e<a;e+=1){let n=t[e];n!=null&&(o[e]=n.parentId,s[e]=n.nameId,c[e]=n.depthAndFlags,l[e]=n.subtreeNodeCount,u[e]=n.visibleSubtreeCount)}let p=0;for(let e of n.values())p+=e.childIds.length;let m=new Int32Array(p),h=0;for(let[e,t]of n){let n=t.childIds;d[e]=h,f[e]=n.length;for(let e=0;e<n.length;e+=1)m[h]=n[e],h+=1}return{nodeCount:a,rootId:r,flattenEmptyDirectories:i.flattenEmptyDirectories===!0,parentId:o,nameId:s,depthAndFlags:c,subtreeNodeCount:l,visibleSubtreeCount:u,childStart:d,childCount:f,childIdsFlat:m}}function nl(e){let{nodeCount:t,rootId:n,flattenEmptyDirectories:r,depthAndFlags:i,subtreeNodeCount:a,visibleSubtreeCount:o,childStart:s,childCount:c,childIdsFlat:l}=e;for(let e=t-1;e>=1;--e){if((i[e]&el)===0)continue;let t=s[e],n=c[e],u=0,d=0,f;for(let e=0;e<n;e+=1){let n=l[t+e];u+=a[n],d+=o[n]}a[e]=1+u,f=r&&n===1?(i[l[t]]&el)===0?1+d:d:1+d,o[e]=f}let u=s[n],d=c[n],f=0,p=0;for(let e=0;e<d;e+=1){let t=l[u+e];f+=a[t],p+=o[t]}a[n]=1+f,o[n]=p}function rl(e){let{directories:t,nodes:n,options:r,rootId:i,presortedDirectoryNodeIds:a}=e.snapshot,o=r.flattenEmptyDirectories===!0,s=e=>{let r=n[e];if(r==null||!M(r))return;let i=t.get(e);if(i==null)throw Error(`Unknown directory child index for node ${String(e)}`);let a=i.childIds,s=a.length,c=0,l=0,u;for(let e=0;e<s;e++){let t=a[e];if(t==null)continue;let r=n[t];c+=r.subtreeNodeCount,l+=r.visibleSubtreeCount}if(i.totalChildSubtreeNodeCount=c,i.totalChildVisibleSubtreeCount=l,s>=128&&me(n,i),r.subtreeNodeCount=1+c,o&&s===1){let e=n[a[0]];u=e!=null&&M(e)?l:1+l}else u=1+l;r.visibleSubtreeCount=u};if(a!=null)for(let e=a.length-1;e>=0;e--)s(a[e]);else for(let e=n.length-1;e>=1;e--)s(e);let c=n[i],l=t.get(i);if(c==null||l==null)return;let u=l.childIds,d=0,f=0;for(let e=0;e<u.length;e++){let t=u[e];if(t==null)continue;let r=n[t];d+=r.subtreeNodeCount,f+=r.visibleSubtreeCount}l.totalChildSubtreeNodeCount=d,l.totalChildVisibleSubtreeCount=f,me(n,l),c.subtreeNodeCount=1+d,c.visibleSubtreeCount=f}function il(e){let{directories:t,nodes:n,rootId:r}=e.snapshot,i=tl(e.snapshot);nl(i);let a=i.subtreeNodeCount,o=i.visibleSubtreeCount;for(let e=0;e<n.length;e+=1){let t=n[e];t!=null&&(t.subtreeNodeCount=a[e],t.visibleSubtreeCount=o[e])}for(let[e,i]of t){let t=i.childIds,a=t.length,o=0,s=0;for(let e=0;e<a;e++){let r=t[e];if(r==null)continue;let i=n[r];o+=i.subtreeNodeCount,s+=i.visibleSubtreeCount}i.totalChildSubtreeNodeCount=o,i.totalChildVisibleSubtreeCount=s,(e===r||a>=128)&&me(n,i)}}function al(e){return e.initialExpansion===`open`&&(e.initialExpandedPaths==null||e.initialExpandedPaths.length===0)}var ol=class e{#e;constructor(e={}){let t=st(e),n=P(t,`store.builder.create`,()=>new ar(e));if(e.preparedInput!=null){let t=I(e.preparedInput);t==null?n.appendPreparedPaths(nr(e.preparedInput),!1):n.appendPresortedPaths(t,rr(e.preparedInput))}else{let r=e.paths??[];e.presorted===!0?n.appendPaths(r):n.appendPreparedPaths(P(t,`store.preparePathEntries`,()=>ir(r,e)))}let r=P(t,`store.builder.finish`,()=>n.finish({skipSubtreeCountPass:!0})),i=P(t,`store.state.detectAllDirectoriesExpanded`,()=>(e.initialExpansion??`closed`)===`closed`&&n.didMatchAllInitialExpandedPaths());this.#e=P(t,`store.state.create`,()=>or(r,i?`open`:e.initialExpansion??`closed`,t)),i&&(this.#e.collapseNewDirectoriesByDefault=!0);let a=i?this.#e.snapshot.directories.size-1:P(t,`store.state.initializeExpandedPaths`,()=>this.initializeExpandedPaths(e.initialExpandedPaths));i||al(e)||(e.initialExpansion??`closed`)===`closed`&&a===this.#e.snapshot.directories.size-1||(e.initialExpandedPaths?.length??0)>0&&P(t,`store.state.checkAllDirectoriesExpanded`,()=>this.hasAllDirectoriesExpanded())?e.useSoaCountSweep===!0?P(t,`store.state.initializeOpenVisibleCountsViaSoa`,()=>il(this.#e)):P(t,`store.state.initializeOpenVisibleCounts`,()=>rl(this.#e)):P(t,`store.state.recomputeCounts`,()=>ia(this.#e,this.#e.snapshot.rootId))}static preparePaths(e,t={}){return _n(e,t)}static prepareInput(e,t={}){return er(e,t)}static preparePresortedInput(e){return tr(e)}list(e){return P(this.#e.instrumentation,`store.list`,()=>gi(this.#e,e))}add(e){P(this.#e.instrumentation,`store.add`,()=>{let t=q(this.#e);oi(this.#e,B(this.#e,t,_i(this.#e,e)))})}remove(e,t={}){P(this.#e.instrumentation,`store.remove`,()=>{let n=q(this.#e);oi(this.#e,B(this.#e,n,ea(this.#e,e,t)))})}move(e,t,n={}){P(this.#e.instrumentation,`store.move`,()=>{let r=q(this.#e),i=ta(this.#e,e,t,n);i!=null&&oi(this.#e,B(this.#e,r,i))})}batch(e){ai(this.#e,()=>{if(typeof e==`function`)e(this);else for(let t of e)switch(t.type){case`add`:this.add(t.path);break;case`remove`:this.remove(t.path,{recursive:t.recursive});break;case`move`:this.move(t.from,t.to,{collision:t.collision})}})}getVisibleCount(){return P(this.#e.instrumentation,`store.getVisibleCount`,()=>q(this.#e))}getVisibleSlice(e,t){return P(this.#e.instrumentation,`store.getVisibleSlice`,()=>tc(this.#e,e,t))}getVisibleRowContext(e){return P(this.#e.instrumentation,`store.getVisibleRowContext`,()=>ec(this.#e,e))}getVisibleTreeProjection(){return rc(this.#e)}getVisibleTreeProjectionData(e){return nc(this.#e,e)}getVisibleIndex(e){return P(this.#e.instrumentation,`store.getVisibleIndex`,()=>ic(this.#e,e))}getPathInfo(e){return P(this.#e.instrumentation,`store.getPathInfo`,()=>{let t=W(this.#e,e);if(t==null)return null;let n=K(this.#e,t);return{depth:nt(n),kind:M(n)?`directory`:`file`,path:U(this.#e,t)}})}isExpanded(e){return P(this.#e.instrumentation,`store.isExpanded`,()=>{let t=this.requireDirectoryNodeId(e),n=K(this.#e,t);return L(this.#e,t,n)})}expand(e){P(this.#e.instrumentation,`store.expand`,()=>{let t=q(this.#e),n=ac(this.#e,e);n!=null&&oi(this.#e,B(this.#e,t,n))})}collapse(e){P(this.#e.instrumentation,`store.collapse`,()=>{let t=q(this.#e),n=oc(this.#e,e);n!=null&&oi(this.#e,B(this.#e,t,n))})}on(e,t){return z(this.#e,e,t)}getDirectoryLoadState(e){let t=this.requireDirectoryNodeId(e);return dr(this.#e,t)}markDirectoryUnloaded(e){P(this.#e.instrumentation,`store.markDirectoryUnloaded`,()=>{let t=this.requireDirectoryNodeId(e);if(G(this.#e,t).childIds.length>0)throw Error(`Cannot mark a directory with known children as unloaded: "${e}"`);let n=q(this.#e);pr(this.#e,t),oi(this.#e,B(this.#e,n,_r({affectedAncestorIds:aa(this.#e,t),affectedNodeIds:[t],path:e,projectionChanged:this.isDirectoryProjectionVisible(t)})))})}beginChildLoad(e){return P(this.#e.instrumentation,`store.beginChildLoad`,()=>{let t=this.requireDirectoryNodeId(e),n=q(this.#e),r=fr(this.#e,t);return oi(this.#e,B(this.#e,n,ei({affectedAncestorIds:aa(this.#e,t),affectedNodeIds:[t],attemptId:r.attemptId,path:e,projectionChanged:this.isDirectoryProjectionVisible(t),reused:r.reused}))),r})}applyChildPatch(e,t){return P(this.#e.instrumentation,`store.applyChildPatch`,()=>{let n=this.resolveActiveDirectoryNodeId(e.nodeId);if(n==null||dr(this.#e,n)!==`loading`||!hr(this.#e,n,e.attemptId))return!1;let r=U(this.#e,n);this.validateChildPatch(r,t);let i=q(this.#e),a=[];for(let e of t.operations){sl(r,e);let t=q(this.#e);switch(e.type){case`add`:a.push(B(this.#e,t,_i(this.#e,e.path)));break;case`remove`:a.push(B(this.#e,t,ea(this.#e,e.path,{recursive:e.recursive})));break;case`move`:{let n=ta(this.#e,e.from,e.to,{collision:e.collision});n!=null&&a.push(B(this.#e,t,n))}}}let o=a.some(e=>e.projectionChanged)||this.isDirectoryProjectionVisible(n);return oi(this.#e,B(this.#e,i,ti({affectedAncestorIds:aa(this.#e,n),affectedNodeIds:[n],attemptId:e.attemptId,childEvents:a,path:U(this.#e,n),projectionChanged:o}))),!0})}completeChildLoad(e){return P(this.#e.instrumentation,`store.completeChildLoad`,()=>{let t=this.resolveActiveDirectoryNodeId(e.nodeId);if(t==null)return!1;let n=q(this.#e),r=mr(this.#e,t,e.attemptId);return oi(this.#e,B(this.#e,n,ni({affectedAncestorIds:aa(this.#e,t),affectedNodeIds:[t],attemptId:e.attemptId,path:U(this.#e,t),projectionChanged:this.isDirectoryProjectionVisible(t),stale:!r}))),r})}failChildLoad(e,t){return P(this.#e.instrumentation,`store.failChildLoad`,()=>{let n=this.resolveActiveDirectoryNodeId(e.nodeId);if(n==null)return!1;let r=q(this.#e),i=gr(this.#e,n,e.attemptId,t);return oi(this.#e,B(this.#e,r,ri({affectedAncestorIds:aa(this.#e,n),affectedNodeIds:[n],attemptId:e.attemptId,errorMessage:t,path:U(this.#e,n),projectionChanged:this.isDirectoryProjectionVisible(n),stale:!i}))),i})}cleanup(e={}){return P(this.#e.instrumentation,`store.cleanup`,()=>{if(this.#e.transactionStack.length>0)throw Error(`Cleanup cannot run during an open batch or transaction.`);if(us(this.#e))throw Error(`Cleanup cannot run while directory loads are active.`);let t=q(this.#e),n=ds(this.#e,e.mode??`stable`);return oi(this.#e,B(this.#e,t,ii({...n,affectedAncestorIds:[],affectedNodeIds:[],projectionChanged:n.idsPreserved===!1}))),n})}getNodeCount(){return this.#e.activeNodeCount}initializeExpandedPaths(e){if(e==null||e.length===0)return 0;let t=0,n=[],r=[],i=0,a=null,o=this.#e.snapshot.segmentTable,s=o.valueById,c=this.#e.snapshot.nodes,l=new Map;for(let u of e){a!=null&&u<a&&(a=null,i=0,n.length=0,r.length=0);let e=u.length>0&&u.charCodeAt(u.length-1)===47?u.length-1:u.length;if(e===0){a=u,i=e,n.length=0,r.length=0;continue}let d=0,f=0;if(a!=null){let t=Math.min(e,i),n=!0;for(let e=0;e<t;e+=1){let t=u.charCodeAt(e);if(t!==a.charCodeAt(e)){n=!1;break}t===47&&(d+=1,f=e+1)}n&&(t===i&&e>t&&u.charCodeAt(t)===47?(d+=1,f=t+1):t===e&&i>t&&a.charCodeAt(t)===47&&(d+=1,f=e+1)),d=Math.min(d,r.length)}let p=d===0?this.#e.snapshot.rootId:r[d-1]??this.#e.snapshot.rootId,m=d,h=!0,g=f;for(;g<=e;){let t=u.indexOf(`/`,g),i=t===-1||t>e?e:t,a=u.slice(g,i),f=G(this.#e,p).childIds,_=m===d?n[m]??0:0,v=_,y,b=l.get(a)??dt(a);l.set(a,b);let x=(e,t)=>{for(v=e;v<t;v+=1){let e=f[v],t=c[e],n=s[t.nameId];if(n===a)return y=e,!0;let r=pt(en(o,t.nameId),b);if(r>0||r===0&&n>a)return!1}return!1};if(!x(_,f.length)&&_>0&&x(0,_),y===void 0||!M(K(this.#e,y))){h=!1;break}if(n[m]=v,r[m]=y,p=y,m+=1,i===e)break;g=i+1}if(a=u,i=e,n.length=m,r.length=m,!h)a=null,i=0,n.length=0,r.length=0;else for(let e=d;e<m;e+=1){let n=r[e];if(n==null)continue;let i=K(this.#e,n);L(this.#e,n,i)||(lr(this.#e,n,!0,i),t+=1)}}return t}hasAllDirectoriesExpanded(){for(let e of this.#e.snapshot.directories.keys()){if(e===this.#e.snapshot.rootId)continue;let t=K(this.#e,e);if(!L(this.#e,e,t))return!1}return!0}requireDirectoryNodeId(e){let t=W(this.#e,e);if(t==null)throw Error(`Path does not exist: "${e}"`);if(!M(K(this.#e,t)))throw Error(`Path is not a directory: "${e}"`);return t}resolveActiveDirectoryNodeId(e){try{if(!M(K(this.#e,e)))throw Error(`Node is not a directory: ${String(e)}`);return e}catch{return null}}isDirectoryProjectionVisible(e){let t=e;for(;t!==this.#e.snapshot.rootId;){let e=K(this.#e,t).parentId;if(e!==this.#e.snapshot.rootId){let n=K(this.#e,e),r=pi(this.#e,e);if(!L(this.#e,e,n)&&r!==t)return!1}t=e}return!0}validateChildPatch(t,n){new e({paths:this.list(t),presorted:!0,sort:this.#e.snapshot.options.sort}).batch(n.operations)}};function sl(e,t){switch(t.type){case`add`:case`remove`:if(!t.path.startsWith(e)||t.path===e)throw Error(`Child patch operation must stay within ${e}: "${t.path}"`);break;case`move`:if(!t.from.startsWith(e)||!t.to.startsWith(e)||t.from===e||t.to===e)throw Error(`Child patch move must stay within ${e}: "${t.from}" -> "${t.to}"`)}}var cl={compact:{itemHeight:24,factor:.8},default:{itemHeight:30,factor:1},relaxed:{itemHeight:36,factor:1.2}};function ll(e,t){if(typeof e==`number`)return{itemHeight:t??cl.default.itemHeight,factor:e};let n=cl[e??`default`];return{itemHeight:t??n.itemHeight,factor:n.factor}}var ul=cl.default.itemHeight,dl=`@layer base {
  :host {
    --trees-accent: var(--trees-accent-override, #009fff);
    --trees-fg: var(--trees-fg-override, var(--trees-theme-sidebar-fg, light-dark(#6c6c71, #adadb1)));
    --trees-fg-muted: var(--trees-fg-muted-override, var(--trees-theme-sidebar-header-fg, #84848a));
    --trees-bg: var(--trees-bg-override, var(--trees-theme-sidebar-bg, light-dark(#f8f8f8, #141415)));
    --trees-bg-muted: var(--trees-bg-muted-override, var(--trees-theme-list-hover-bg, light-dark(color-mix(in lab,
            var(--trees-accent) var(--trees-bg-alpha-light, 8%),
            var(--trees-bg)), color-mix(in lab,
            var(--trees-accent) var(--trees-bg-alpha-dark, 10%),
            var(--trees-bg)))));
    --trees-input-bg: var(--trees-input-bg-override, light-dark(#f8f8f8, #070707));
    --trees-added-light: #16a994;
    --trees-added-dark: #00cab1;
    --trees-ignored-light: #adadb1;
    --trees-ignored-dark: #4a4a4e;
    --trees-modified-light: #1ca1c7;
    --trees-modified-dark: #08c0ef;
    --trees-renamed-light: #d5a910;
    --trees-renamed-dark: #ffd452;
    --trees-untracked-light: #16a994;
    --trees-untracked-dark: #00cab1;
    --trees-deleted-light: #ff2e3f;
    --trees-deleted-dark: #ff6762;
    --trees-border-color: var(--trees-border-color-override, var(--trees-theme-sidebar-border, light-dark(#eeeeef, #070707)));
    --trees-indent-guide-bg: var(--trees-indent-guide-bg-override, color-mix(in lab, var(--trees-fg-muted) 25%, transparent));
    --trees-density: var(--trees-density-override, 1);
    --trees-border-radius: var(--trees-border-radius-override, calc(6px * var(--trees-density)));
    --trees-font-family: var(--trees-font-family-override, system-ui);
    --trees-font-size: var(--trees-font-size-override, 13px);
    --trees-font-weight-regular: var(--trees-font-weight-regular-override, 400);
    --trees-font-weight-semibold: var(--trees-font-weight-semibold-override, 600);
    --trees-focus-ring-color: var(--trees-focus-ring-color-override, var(--trees-theme-focus-ring, var(--trees-accent)));
    --trees-focus-ring-width: var(--trees-focus-ring-width-override, 1px);
    --trees-focus-ring-offset: var(--trees-focus-ring-offset-override, -1px);
    --trees-search-fg: var(--trees-search-fg-override, var(--trees-theme-input-fg, var(--trees-fg)));
    --trees-search-font-weight: var(--trees-search-font-weight-override, 600);
    --trees-search-bg: var(--trees-search-bg-override, var(--trees-theme-input-bg, var(--trees-input-bg)));
    --trees-scrollbar-thumb: var(--trees-scrollbar-thumb-override, var(--trees-theme-scrollbar-thumb, color-mix(in lab, var(--trees-fg) 25%, var(--trees-bg))));
    --trees-selected-fg: var(--trees-selected-fg-override, var(--trees-theme-list-active-selection-fg, var(--trees-fg)));
    --trees-selected-bg: var(--trees-selected-bg-override, var(--trees-theme-list-active-selection-bg, light-dark(color-mix(in lab, var(--trees-accent) 12%, var(--trees-bg)), color-mix(in lab, var(--trees-accent) 15%, var(--trees-bg)))));
    --trees-selected-focused-border-color: var(--trees-selected-focused-border-color-override, var(--trees-theme-focus-ring, var(--trees-accent)));
    --trees-status-added: var(--trees-status-added-override, var(--trees-theme-git-added-fg, light-dark(var(--trees-added-light), var(--trees-added-dark))));
    --trees-status-ignored: var(--trees-status-ignored-override, var(--trees-theme-git-ignored-fg, light-dark(var(--trees-ignored-light), var(--trees-ignored-dark))));
    --trees-status-modified: var(--trees-status-modified-override, var(--trees-theme-git-modified-fg, light-dark(var(--trees-modified-light), var(--trees-modified-dark))));
    --trees-status-renamed: var(--trees-status-renamed-override, var(--trees-theme-git-renamed-fg, light-dark(var(--trees-renamed-light), var(--trees-renamed-dark))));
    --trees-status-untracked: var(--trees-status-untracked-override, var(--trees-theme-git-untracked-fg, light-dark(var(--trees-untracked-light), var(--trees-untracked-dark))));
    --trees-status-deleted: var(--trees-status-deleted-override, var(--trees-theme-git-deleted-fg, light-dark(var(--trees-deleted-light), var(--trees-deleted-dark))));
    --trees-git-modified-color: var(--trees-git-modified-color-override, var(--trees-status-modified));
    --trees-git-added-color: var(--trees-git-added-color-override, var(--trees-status-added));
    --trees-git-ignored-color: var(--trees-git-ignored-color-override, var(--trees-status-ignored));
    --trees-git-deleted-color: var(--trees-git-deleted-color-override, var(--trees-status-deleted));
    --trees-git-renamed-color: var(--trees-git-renamed-color-override, var(--trees-status-renamed));
    --trees-git-untracked-color: var(--trees-git-untracked-color-override, var(--trees-status-untracked));
    --trees-icon-gray: light-dark(#84848a, #adadb1);
    --trees-icon-red: light-dark(#d52c36, #ff6762);
    --trees-icon-vermilion: light-dark(#ff8c5b, #d5512f);
    --trees-icon-orange: light-dark(#d47628, #ffa359);
    --trees-icon-yellow: light-dark(#d5a910, #ffd452);
    --trees-icon-green: light-dark(#199f43, #5ecc71);
    --trees-icon-teal: light-dark(#17a5af, #64d1db);
    --trees-icon-cyan: light-dark(#1ca1c7, #68cdf2);
    --trees-icon-blue: light-dark(#1a85d4, #69b1ff);
    --trees-icon-indigo: light-dark(#693acf, #9d6afb);
    --trees-icon-purple: light-dark(#a631be, #d568ea);
    --trees-icon-pink: light-dark(#d32a61, #ff678d);
    --trees-icon-mauve: light-dark(#594c5b, #79697b);
    --trees-file-icon-color-default: var(--trees-file-icon-color, var(--trees-icon-gray));
    --trees-file-icon-color-astro: var(--trees-file-icon-color, var(--trees-icon-purple));
    --trees-file-icon-color-babel: var(--trees-file-icon-color, var(--trees-icon-yellow));
    --trees-file-icon-color-bash: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-biome: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-bootstrap: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-browserslist: var(--trees-file-icon-color, var(--trees-icon-yellow));
    --trees-file-icon-color-bun: var(--trees-file-icon-color, var(--trees-icon-mauve));
    --trees-file-icon-color-c: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-cpp: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-claude: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-css: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-database: var(--trees-file-icon-color, var(--trees-icon-purple));
    --trees-file-icon-color-docker: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-eslint: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-git: var(--trees-file-icon-vermilion, var(--trees-icon-vermilion));
    --trees-file-icon-color-go: var(--trees-file-icon-color, var(--trees-icon-cyan));
    --trees-file-icon-color-graphql: var(--trees-file-icon-color, var(--trees-icon-pink));
    --trees-file-icon-color-html: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-image: var(--trees-file-icon-color, var(--trees-icon-pink));
    --trees-file-icon-color-javascript: var(--trees-file-icon-color, var(--trees-icon-yellow));
    --trees-file-icon-color-json: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-markdown: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-mcp: var(--trees-file-icon-color, var(--trees-icon-teal));
    --trees-file-icon-color-npm: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-oxc: var(--trees-file-icon-cyan, var(--trees-icon-cyan));
    --trees-file-icon-color-postcss: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-prettier: var(--trees-file-icon-color, var(--trees-icon-teal));
    --trees-file-icon-color-python: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-react: var(--trees-file-icon-color, var(--trees-icon-cyan));
    --trees-file-icon-color-ruby: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-rust: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-sass: var(--trees-file-icon-color, var(--trees-icon-pink));
    --trees-file-icon-color-svg: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-svelte: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-svgo: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-swift: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-table: var(--trees-file-icon-color, var(--trees-icon-teal));
    --trees-file-icon-color-text: var(--trees-file-icon-color, var(--trees-icon-gray));
    --trees-file-icon-color-tailwind: var(--trees-file-icon-color, var(--trees-icon-cyan));
    --trees-file-icon-color-terraform: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-typescript: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-vite: var(--trees-file-icon-color, var(--trees-icon-purple));
    --trees-file-icon-color-vscode: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-vue: var(--trees-file-icon-color, var(--trees-icon-green));
    --trees-file-icon-color-wasm: var(--trees-file-icon-color, var(--trees-icon-indigo));
    --trees-file-icon-color-webpack: var(--trees-file-icon-color, var(--trees-icon-blue));
    --trees-file-icon-color-yml: var(--trees-file-icon-color, var(--trees-icon-red));
    --trees-file-icon-color-zig: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-file-icon-color-zip: var(--trees-file-icon-color, var(--trees-icon-orange));
    --trees-level-gap: var(--trees-level-gap-override, calc(8px * var(--trees-density)));
    --trees-item-padding-x: var(--trees-item-padding-x-override, calc(8px * var(--trees-density)));
    --trees-item-margin-x: var(--trees-item-margin-x-override, calc(2px * var(--trees-density)));
    --trees-item-row-gap: var(--trees-item-row-gap-override, calc(6px * var(--trees-density)));
    --trees-icon-width: var(--trees-icon-width-override, 16px);
    --trees-icon-nudge: var(--trees-icon-nudge-override, calc(1px * var(--trees-density)));
    --trees-row-height: var(--trees-item-height, 30px);
    --trees-git-lane-width: var(--trees-git-lane-width-override, 12px);
    --trees-action-lane-width: var(--trees-action-lane-width-override, calc(var(--trees-icon-width) + 2px));
    --trees-context-menu-trigger-inline-offset: calc(var(--trees-padding-inline) + var(--trees-item-padding-x) -
        var(--trees-focus-ring-width));
    --trees-scrollbar-gutter: var(--trees-scrollbar-gutter-override, 6px);
    --trees-padding-inline: var(--trees-padding-inline-override, 16px);
    color-scheme: light dark;
    font-size: var(--trees-font-size);
    color: var(--trees-fg);
    background-color: var(--trees-bg);
    --truncate-marker-background-color: var(--trees-bg);
    --truncate-marker-background-overlay-color: transparent;
    font-family: var(--trees-font-family);
    font-weight: var(--trees-font-weight-regular);
    flex-direction: column;
    display: flex;
  }

  :host([data-file-tree-virtualized="true"]) {
    height: 100%;
    overflow: hidden;
  }

  [data-file-tree-virtualized-wrapper="true"], [data-file-tree-virtualized-root="true"] {
    flex-direction: column;
    height: 100%;
    display: flex;
    overflow: hidden;
  }

  [data-file-tree-virtualized-scroll="true"], [data-file-tree-scrollbar-measure="true"] {
    --trees-scrollbar-thumb-current: transparent;
    scrollbar-gutter: stable;
    overflow-y: auto;

    &:hover {
      --trees-scrollbar-thumb-current: var(--trees-scrollbar-thumb);
    }

    &::-webkit-scrollbar {
      width: var(--trees-scrollbar-gutter);
      height: var(--trees-scrollbar-gutter);
    }

    &::-webkit-scrollbar-track {
      background: none;
    }

    &::-webkit-scrollbar-thumb {
      background-color: var(--trees-scrollbar-thumb-current);
      border-radius: calc(var(--trees-scrollbar-gutter) / 2);
      background-clip: content-box;
      border: 1px solid #0000;
    }

    &::-webkit-scrollbar-corner {
      background-color: #0000;
    }
  }

  [data-file-tree-scrollbar-measure="true"] {
    visibility: hidden;
    pointer-events: none;
    width: 100px;
    height: 100px;
    position: absolute;
    top: 0;
    left: 0;
  }

  @supports ((-moz-appearance: none)) {
    [data-file-tree-virtualized-scroll="true"], [data-file-tree-scrollbar-measure="true"] {
      scrollbar-width: thin;
      scrollbar-color: var(--trees-scrollbar-thumb-current) transparent;
    }
  }

  [data-file-tree-virtualized-scroll="true"] {
    min-height: 0;
    padding-inline: max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x)),
        0px)
      /* NOTE(amadeus): We can assume that all Webkit based browser gutters
       * will align to the value of '--trees-scrollbar-gutter', however if not, then
       * \`--trees-scrollbar-gutter-measured\` should correct it. Mostly we are
       * hoping to avoid SSR alignment jumps if possible. In non-SSR'd environments
       * \`--trees-scrollbar-gutter-measured\` should always be immediately available.
       */
      max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x) -
            var(--trees-scrollbar-gutter-measured, var(--trees-scrollbar-gutter))),
        0px);
    flex: 1 1 0;
    position: relative;
    overflow-y: auto;
  }

  @supports ((-moz-appearance: none)) {
    [data-file-tree-virtualized-scroll="true"] {
      padding-inline: max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x)),
          0px)
        /* NOTE(amadeus): However on Firefox it can vary a little bit, but most
         * likely the majority of cases will default to a 0px width scrollbar lets
         * inherit that first to avoid SSR jumps. In non-SSR'd environments
         * \`--trees-scrollbar-gutter-measured\` should always be immediately available.
         */
        max(calc(var(--trees-padding-inline) - var(--trees-item-margin-x) -
              var(--trees-scrollbar-gutter-measured, 0px)),
          0px);
    }
  }

  [data-file-tree-sticky-overlay="true"] {
    z-index: 4;
    pointer-events: none;
    height: 0;
    position: sticky;
    top: 0;
    overflow: visible;
  }

  [data-file-tree-virtualized-root="true"][data-scroll-at-top="true"]:not([data-overlay-reveal]) [data-file-tree-sticky-overlay="true"] {
    visibility: hidden;
  }

  [data-file-tree-sticky-overlay-content="true"] {
    background-color: var(--trees-bg);
    pointer-events: none;
    position: relative;
  }

  [data-file-tree-virtualized-list="true"] {
    background-color: var(--trees-bg);
    overflow-anchor: none;
    width: 100%;
    min-height: 100%;
    position: relative;

    &[data-is-scrolling] {
      pointer-events: none;
    }
  }

  [data-file-tree-virtualized-sticky-offset="true"] {
    contain: layout size;
  }

  [data-file-tree-virtualized-sticky="true"] {
    isolation: isolate;
    will-change: transform;
    flex-direction: column;
    width: 100%;
    display: flex;
    position: sticky;
    top: 0;
  }

  [data-file-tree-search-container] {
    padding: 0;
    padding-inline: var(--trees-padding-inline);
    margin-bottom: var(--trees-item-row-gap);
    display: flex;
  }

  [data-file-tree-search-input] {
    --trees-focus-ring-width: 2px;
    font-family: var(--trees-font-family);
    font-size: var(--trees-font-size);
    height: var(--trees-row-height);
    padding-inline: var(--trees-item-padding-x);
    line-height: var(--trees-row-height);
    color: var(--trees-search-fg);
    background-color: var(--trees-search-bg);
    border: 1px solid var(--trees-border-color);
    border-radius: var(--trees-border-radius);
    outline: none;
    flex: 1;
    margin-block: 1px;

    &::placeholder {
      color: color-mix(in lab,
        var(--trees-search-fg) 65%,
        var(--trees-search-bg));
    }

    &:focus-visible, &[data-file-tree-search-input-fake-focus="true"] {
      outline: var(--trees-focus-ring-width) solid var(--trees-focus-ring-color);
      outline-offset: var(--trees-focus-ring-offset);
    }
  }

  [role="tree"] {
    gap: var(--trees-gap-override, 0);
    flex-direction: column;
    display: flex;
    position: relative;
  }

  [data-type="item"] {
    color: inherit;
    font-family: var(--trees-font-family);
    font-size: var(--trees-font-size);
    text-align: start;
    background-color: var(--trees-bg);
    padding: 0 var(--trees-item-padding-x);
    margin: 0 var(--trees-item-margin-x);
    cursor: pointer;
    user-select: none;
    -webkit-touch-callout: none;
    touch-action: manipulation;
    flex: 0 0 var(--trees-row-height);
    height: var(--trees-row-height);
    line-height: var(--trees-row-height);
    align-items: center;
    gap: var(--trees-item-row-gap);
    border-radius: var(--trees-border-radius);
    --truncate-marker-background-color: var(--trees-bg);
    --truncate-marker-background-overlay-color: transparent;
    --truncate-marker-block-inset: 0px;
    border: none;
    outline: none;
    display: flex;
    position: relative;

    &:hover, &[data-item-context-hover="true"] {
      background-color: var(--trees-bg-muted);
      --truncate-marker-background-overlay-color: var(--trees-bg-muted);
    }

    &[data-item-focused="true"], &:focus-visible {
      z-index: 2;

      & [data-item-flattened-subitems] {
        --truncate-marker-block-inset: var(--trees-focus-ring-width);
      }

      &:before {
        content: "";
        border-radius: var(--trees-border-radius);
        outline: var(--trees-focus-ring-width) solid
          var(--trees-focus-ring-color);
        outline-offset: var(--trees-focus-ring-offset);
        pointer-events: none;
        display: block;
        position: absolute;
        inset: 0;
      }

      &[data-item-selected="true"]:before {
        outline-color: var(--trees-selected-focused-border-color);
      }
    }

    &[data-item-selected="true"] {
      color: var(--trees-selected-fg);
      background-color: var(--trees-selected-bg);
      --truncate-marker-background-overlay-color: var(--trees-selected-bg);
      z-index: 3;

      & [data-item-section="icon"] {
        color: var(--trees-selected-fg);
      }
    }

    &[data-item-search-match="true"] {
      font-weight: var(--trees-search-font-weight);
    }
  }

  [data-type="item"][data-file-tree-sticky-row="true"] {
    pointer-events: auto;
  }

  [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="item"][data-file-tree-sticky-row="true"] {
    pointer-events: none;
  }

  [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="item"][data-file-tree-sticky-row="true"]:hover:not([data-item-selected="true"]), [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="item"][data-file-tree-sticky-row="true"][data-item-context-hover="true"]:not([data-item-selected="true"]) {
    background-color: var(--trees-bg);
    --truncate-marker-background-overlay-color: transparent;
  }

  [data-item-selected="true"]:has( + [data-item-selected="true"]) {
    border-bottom-right-radius: 0;
    border-bottom-left-radius: 0;
  }

  [data-item-selected="true"] + [data-item-selected="true"] {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }

  [data-item-flattened-subitems] {
    align-items: center;
    gap: 2px;
    display: inline-flex;
  }

  [data-item-flattened-subitem]:hover, [data-item-flattened-subitem-drag-target="true"] {
    text-decoration: underline;
  }

  [data-item-section="icon"] {
    color: var(--trees-fg-muted);
    fill: currentColor;
    width: var(--trees-icon-width);
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    display: flex;
  }

  :where([data-item-section="icon"] > [data-icon-token]) {
    color: var(--trees-fg-muted);
  }

  [data-file-tree-colored-icons="true"] {
    & [data-icon-token="astro"] {
      color: var(--trees-file-icon-color-astro);
    }

    & [data-icon-token="babel"] {
      color: var(--trees-file-icon-color-babel);
    }

    & [data-icon-token="bash"] {
      color: var(--trees-file-icon-color-bash);
    }

    & [data-icon-token="biome"] {
      color: var(--trees-file-icon-color-biome);
    }

    & [data-icon-token="bootstrap"] {
      color: var(--trees-file-icon-color-bootstrap);
    }

    & [data-icon-token="browserslist"] {
      color: var(--trees-file-icon-color-browserslist);
    }

    & [data-icon-token="bun"] {
      color: var(--trees-file-icon-color-bun);
    }

    & [data-icon-token="c"] {
      color: var(--trees-file-icon-color-c);
    }

    & [data-icon-token="cpp"] {
      color: var(--trees-file-icon-color-cpp);
    }

    & [data-icon-token="claude"] {
      color: var(--trees-file-icon-color-claude);
    }

    & [data-icon-token="css"] {
      color: var(--trees-file-icon-color-css);
    }

    & [data-icon-token="database"] {
      color: var(--trees-file-icon-color-database);
    }

    & [data-icon-token="default"] {
      color: var(--trees-file-icon-color-default);
    }

    & [data-icon-token="docker"] {
      color: var(--trees-file-icon-color-docker);
    }

    & [data-icon-token="eslint"] {
      color: var(--trees-file-icon-color-eslint);
    }

    & [data-icon-token="git"] {
      color: var(--trees-file-icon-color-git);
    }

    & [data-icon-token="go"] {
      color: var(--trees-file-icon-color-go);
    }

    & [data-icon-token="graphql"] {
      color: var(--trees-file-icon-color-graphql);
    }

    & [data-icon-token="html"] {
      color: var(--trees-file-icon-color-html);
    }

    & [data-icon-token="image"] {
      color: var(--trees-file-icon-color-image);
    }

    & [data-icon-token="javascript"] {
      color: var(--trees-file-icon-color-javascript);
    }

    & [data-icon-token="json"] {
      color: var(--trees-file-icon-color-json);
    }

    & [data-icon-token="markdown"] {
      color: var(--trees-file-icon-color-markdown);
    }

    & [data-icon-token="mcp"] {
      color: var(--trees-file-icon-color-mcp);
    }

    & [data-icon-token="npm"] {
      color: var(--trees-file-icon-color-npm);
    }

    & [data-icon-token="oxc"] {
      color: var(--trees-file-icon-color-oxc);
    }

    & [data-icon-token="postcss"] {
      color: var(--trees-file-icon-color-postcss);
    }

    & [data-icon-token="prettier"] {
      color: var(--trees-file-icon-color-prettier);
    }

    & [data-icon-token="python"] {
      color: var(--trees-file-icon-color-python);
    }

    & [data-icon-token="react"] {
      color: var(--trees-file-icon-color-react);
    }

    & [data-icon-token="ruby"] {
      color: var(--trees-file-icon-color-ruby);
    }

    & [data-icon-token="rust"] {
      color: var(--trees-file-icon-color-rust);
    }

    & [data-icon-token="sass"] {
      color: var(--trees-file-icon-color-sass);
    }

    & [data-icon-token="svg"] {
      color: var(--trees-file-icon-color-svg);
    }

    & [data-icon-token="svelte"] {
      color: var(--trees-file-icon-color-svelte);
    }

    & [data-icon-token="svgo"] {
      color: var(--trees-file-icon-color-svgo);
    }

    & [data-icon-token="swift"] {
      color: var(--trees-file-icon-color-swift);
    }

    & [data-icon-token="table"] {
      color: var(--trees-file-icon-color-table);
    }

    & [data-icon-token="text"] {
      color: var(--trees-file-icon-color-text);
    }

    & [data-icon-token="tailwind"] {
      color: var(--trees-file-icon-color-tailwind);
    }

    & [data-icon-token="terraform"] {
      color: var(--trees-file-icon-color-terraform);
    }

    & [data-icon-token="typescript"] {
      color: var(--trees-file-icon-color-typescript);
    }

    & [data-icon-token="vite"] {
      color: var(--trees-file-icon-color-vite);
    }

    & [data-icon-token="vscode"] {
      color: var(--trees-file-icon-color-vscode);
    }

    & [data-icon-token="vue"] {
      color: var(--trees-file-icon-color-vue);
    }

    & [data-icon-token="wasm"] {
      color: var(--trees-file-icon-color-wasm);
    }

    & [data-icon-token="webpack"] {
      color: var(--trees-file-icon-color-webpack);
    }

    & [data-icon-token="yml"] {
      color: var(--trees-file-icon-color-yml);
    }

    & [data-icon-token="zig"] {
      color: var(--trees-file-icon-color-zig);
    }

    & [data-icon-token="zip"] {
      color: var(--trees-file-icon-color-zip);
    }
  }

  [data-icon-name="file-tree-icon-chevron"] {
    &[data-align-capitals="false"] {
      transform: translate(0, var(--trees-icon-nudge));
    }

    &[data-align-capitals="true"] {
      transform: translate(0);
    }
  }

  [data-item-section="content"] {
    text-align: start;
    text-overflow: ellipsis;
    flex: 0 auto;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
  }

  [data-item-section="decoration"] {
    text-align: end;
    min-width: 0;
    color: var(--trees-fg-muted);
    flex: 1 1 0;
    justify-content: flex-end;
    display: flex;
    overflow: hidden;
  }

  [data-item-section="decoration"] > span {
    text-overflow: ellipsis;
    white-space: nowrap;
    justify-content: flex-end;
    align-items: center;
    min-width: 0;
    max-width: 100%;
    display: inline-flex;
    overflow: hidden;
  }

  [data-item-section="git"], [data-item-section="action"] {
    flex: none;
    justify-content: center;
    align-items: center;
    display: flex;
  }

  [data-item-section="git"] {
    width: var(--trees-git-lane-width);
  }

  [data-item-section="action"] {
    width: var(--trees-action-lane-width);
    color: var(--trees-fg-muted);
    fill: currentColor;
    pointer-events: none;
  }

  [data-item-section="git"] > span, [data-item-section="action"] > span {
    justify-content: center;
    align-items: center;
    width: 100%;
    display: inline-flex;
  }

  [data-item-action-affordance="decorative"] {
    opacity: .85;
  }

  [data-item-rename-input] {
    appearance: none;
    width: 100%;
    min-width: 0;
    height: calc(var(--trees-row-height) - 4px);
    font-family: inherit;
    font-size: inherit;
    color: inherit;
    box-sizing: border-box;
    background-color: #0000;
    border: 0;
    outline: none;
    padding-inline: 6px;
  }

  [data-item-section="content"]:has([data-item-rename-input]) ~ [data-item-section="action"], [data-item-section="content"]:has([data-item-rename-input]) ~ [data-item-section="decoration"] {
    display: none;
  }

  [aria-expanded="false"][data-item-type="folder"] > [data-item-section="icon"] > [data-icon-name="file-tree-icon-chevron"] {
    &[data-align-capitals="true"] {
      transform: rotate(-90deg)
        translate(calc(var(--trees-icon-nudge) / 2),
          calc(var(--trees-icon-nudge) / 2));
    }

    &[data-align-capitals="false"] {
      transform: rotate(-90deg)
        translate(calc(var(--trees-icon-nudge) / 2 * -1),
          calc(var(--trees-icon-nudge) / 2));
    }
  }

  [data-item-section="spacing"] {
    height: var(--trees-row-height);
    padding-left: calc(calc(var(--trees-icon-width) / 2) - .5px);
    flex-direction: row;
    justify-content: center;
    align-items: center;
    display: flex;

    &:empty {
      padding-left: 0;
    }
  }

  [data-item-section="spacing-item"] {
    border-left: 1px solid var(--trees-indent-guide-bg);
    height: 100%;
    margin-right: calc(var(--trees-level-gap) - 1px);
    opacity: 0;
    transition: opacity .15s;
    display: inline-block;
    transform: translateX(-.25px);

    & + & {
      margin-left: calc(var(--trees-item-row-gap) + calc(var(--trees-icon-width) / 2) - .5px);
    }
  }

  :host(:hover) [data-item-section="spacing-item"] {
    opacity: .75;
  }

  [data-item-contains-git-change="true"] > [data-item-section="git"] {
    color: var(--trees-git-modified-color);
    opacity: .5;
    fill: currentColor;
  }

  [data-item-git-status] {
    & > :where([data-item-section="icon"]) > :where(:not([data-icon-name="file-tree-icon-chevron"])), & > [data-item-section="content"] {
      color: var(--trees-item-git-status-color);
    }

    & > [data-item-section="git"] {
      color: var(--trees-item-git-status-color);
      font-weight: var(--trees-font-weight-semibold);
    }
  }

  [data-item-git-status="added"] {
    --trees-item-git-status-color: var(--trees-git-added-color);
  }

  [data-item-git-status="deleted"] {
    --trees-item-git-status-color: var(--trees-git-deleted-color);
  }

  [data-item-git-status="ignored"] {
    --trees-item-git-status-color: var(--trees-git-ignored-color);

    & > [data-item-section="icon"] {
      opacity: .5;
    }
  }

  [data-item-section="git"] [data-icon-name="file-tree-icon-dot"] {
    transform: translateY(calc(.65ex - 50%));
  }

  [data-item-git-status="modified"] {
    --trees-item-git-status-color: var(--trees-git-modified-color);
  }

  [data-item-git-status="renamed"] {
    --trees-item-git-status-color: var(--trees-git-renamed-color);
  }

  [data-item-git-status="untracked"] {
    --trees-item-git-status-color: var(--trees-git-untracked-color);
  }

  [data-item-drag-target="true"] {
    background-color: var(--trees-selected-bg);
  }

  [data-item-dragging="true"] {
    opacity: .5;
  }

  [data-item-section="lock"] {
    color: var(--trees-fg-muted);
    flex: none;
    align-items: center;
    margin-left: auto;
    display: flex;
  }

  [data-item-section="lock"] svg {
    display: block;
  }

  [data-type="header-slot"] {
    flex: none;
    display: block;
  }

  [data-type="context-menu-wash"] {
    z-index: 3;
    touch-action: none;
    background-color: #0000;
    position: absolute;
    inset: 0;
  }

  [data-type="context-menu-anchor"] {
    top: 0;
    right: var(--trees-context-menu-trigger-inline-offset);
    z-index: 4;
    align-items: center;
    display: none;
    position: absolute;

    &[data-visible="true"] {
      display: flex;
    }
  }

  [data-file-tree-virtualized-root="true"][data-is-scrolling] [data-type="context-menu-anchor"] {
    display: none;
  }

  [data-type="context-menu-anchor"] > slot[name="context-menu"] {
    flex: 0 0 0;
    width: 0;
    min-width: 0;
    display: block;
    overflow: visible;
  }

  [data-type="context-menu-trigger"] {
    all: unset;
    width: var(--trees-action-lane-width);
    color: var(--trees-fg-muted);
    fill: currentColor;
    cursor: pointer;
    font-family: var(--trees-font-family);
    font-size: var(--trees-font-size);
    border-top-right-radius: var(--trees-border-radius);
    border-bottom-right-radius: var(--trees-border-radius);
    margin: var(--trees-focus-ring-width);
    height: calc(var(--trees-row-height) - var(--trees-focus-ring-width) * 2);
    border-width: 0;
    justify-content: center;
    align-items: center;
    transition: color .12s;
    display: flex;
  }

  [data-type="context-menu-trigger"]:hover, [data-type="context-menu-trigger"][aria-expanded="true"] {
    color: var(--trees-fg);
  }

  [data-truncate-container] {
    --truncate-internal-marker-fade-width: var(--truncate-marker-fade-width, 2px);
    --truncate-internal-marker-gap: var(--truncate-marker-gap, 0px);
    --truncate-internal-marker-opacity: var(--truncate-marker-opacity, 50%);
    --truncate-internal-middle-marker-opacity: var(--truncate-middle-marker-opacity, 80%);
    --truncate-internal-marker-background-color: var(--truncate-marker-background-color, light-dark(#fff, #000));
    --truncate-internal-marker-background-overlay-color: var(--truncate-marker-background-overlay-color, transparent);
    --truncate-internal-marker-block-inset: var(--truncate-marker-block-inset, 0px);
    --truncate-internal-marker-fade-out-duration: var(--truncate-marker-fade-out-duration, 0s);
    --truncate-internal-marker-fade-in-duration: var(--truncate-marker-fade-in-duration, .1s);
    --truncate-internal-fade-marker-color: var(--truncate-fade-marker-color, #000);
    --truncate-internal-fade-marker-width: var(--truncate-fade-marker-width, .2lh);
    --truncate-internal-single-line-height: 1lh;
    height: var(--truncate-internal-single-line-height);
    min-width: 0;
    margin-top: -1px;
    margin-bottom: -1px;
    overflow: hidden;
  }

  [data-truncate-marker] {
    height: var(--truncate-internal-single-line-height);
    padding-block: var(--truncate-internal-marker-block-inset);
    box-sizing: border-box;
    z-index: 2;
    color: color-mix(in srgb,
      currentColor var(--truncate-internal-marker-opacity),
      transparent);
    opacity: 0;
    transition: opacity var(--truncate-internal-marker-fade-out-duration)
      ease-in-out;
    background-clip: content-box;
    align-items: center;
    display: flex;
    position: absolute;
  }

  @container measure (height > 1lh) {
    [data-truncate-marker] {
      opacity: 1;
      transition: opacity var(--truncate-internal-marker-fade-in-duration)
        ease-in-out;
    }
  }

  [data-truncate-grid] {
    display: grid;
    position: relative;
  }

  [data-truncate-content="visible"] {
    white-space: nowrap;
  }

  [data-truncate-content="overflow"] {
    opacity: 0;
    pointer-events: none;
    user-select: none;
    word-break: break-all;
    margin-top: calc(-1 * var(--truncate-internal-single-line-height));
  }

  [data-truncate-marker-cell] {
    user-select: none;
    pointer-events: none;
    overflow: visible;
    container: measure / size;
  }

  [data-truncate-container="truncate"] {
    & [data-truncate-grid] {
      grid-template-columns: minmax(0, max-content) 0;
    }

    & [data-truncate-marker] {
      right: 0;
    }

    & [data-truncate-fade] {
      margin-right: calc(-2 * var(--truncate-internal-fade-marker-width));
    }
  }

  [data-truncate-container="fruncate"] {
    & [data-truncate-grid] {
      grid-template-columns: 0 minmax(0, max-content) auto;
    }

    & [data-truncate-content] {
      direction: rtl;
    }

    & [data-truncate-content] > span {
      unicode-bidi: plaintext;
    }

    & [data-truncate-fade] {
      margin-left: calc(-2 * var(--truncate-internal-fade-marker-width));
    }
  }

  [data-truncate-variant="default"] {
    & [data-truncate-marker] {
      background-color: var(--truncate-internal-marker-background-color);
      background-image: linear-gradient(var(--truncate-internal-marker-background-overlay-color),
        var(--truncate-internal-marker-background-overlay-color));
    }

    & [data-truncate-marker]:after, & [data-truncate-marker]:before {
      content: "";
      width: calc(var(--truncate-internal-marker-fade-width) +
          var(--truncate-internal-marker-gap));
      height: max(0px,
        calc(var(--truncate-internal-single-line-height) -
            var(--truncate-internal-marker-block-inset) * 2));
      background-color: var(--truncate-internal-marker-background-color);
      background-image: linear-gradient(var(--truncate-internal-marker-background-overlay-color),
        var(--truncate-internal-marker-background-overlay-color));
      -webkit-mask-image: linear-gradient(var(--truncate-internal-fade-dir),
        #000 0%,
        #000 var(--truncate-internal-marker-gap),
        transparent 100%);
      mask-image: linear-gradient(var(--truncate-internal-fade-dir),
        #000 0%,
        #000 var(--truncate-internal-marker-gap),
        transparent 100%);
      position: absolute;
      inset-block-start: var(--truncate-internal-marker-block-inset);
    }

    & [data-truncate-marker]:after {
      --truncate-internal-fade-dir: to right;
      right: calc(-1 *
          (
            var(--truncate-internal-marker-fade-width) +
              var(--truncate-internal-marker-gap)
          ));
    }

    & [data-truncate-marker]:before {
      --truncate-internal-fade-dir: to left;
      left: calc(-1 *
          (
            var(--truncate-internal-marker-fade-width) +
              var(--truncate-internal-marker-gap)
          ));
    }
  }

  [data-truncate-variant="fade"] {
    & [data-truncate-marker] {
      background: none;
    }
  }

  [data-truncate-fade] {
    box-shadow: 0 0 calc(var(--truncate-internal-fade-marker-width) / 2)
        var(--truncate-internal-fade-marker-color),
      0 0 var(--truncate-internal-fade-marker-width)
        var(--truncate-internal-fade-marker-color);
    width: calc(var(--truncate-internal-fade-marker-width) * 2);
    height: calc(var(--truncate-internal-single-line-height) -
        (var(--truncate-internal-fade-marker-width) * 2));
    margin: var(--truncate-internal-fade-marker-width) 0;
  }

  [data-truncate-group-container="middle"] {
    & [data-truncate-container] {
      --truncate-marker-opacity: var(--truncate-internal-middle-marker-opacity);
    }

    min-width: 0;
    display: flex;

    & > div {
      min-width: 0;
    }

    & > div[data-truncate-segment-priority="1"] {
      flex: 0 1 max-content;
    }

    & > div[data-truncate-segment-priority="2"] {
      flex: 0 999999 max-content;
    }
  }
}

@layer theme, unsafe;
`,fl=`@layer base, unsafe;`;function pl(e){return`${fl}
@layer base {
  ${e}
}`}function ml(e){return`${fl}
@layer unsafe {
  ${e}
}`}var hl=new WeakMap;function gl(e){let t=hl.get(e);if(t!=null)return t;let n=document.createElement(`div`);n.setAttribute(S,`true`);let r=document.createElement(`div`);r.style.position=`relative`,r.style.height=`200%`,n.appendChild(r),e.appendChild(n);let i=Math.max(n.offsetWidth-n.clientWidth,0);return n.remove(),hl.set(e,i),i}function _l(e,t){if(!e.isConnected)return;let n=gl(t);if(n==null)return;let r=t.querySelector(`style[${C}]`),i=r instanceof HTMLStyleElement?r:document.createElement(`style`);r instanceof HTMLStyleElement||(i.setAttribute(C,``),t.appendChild(i)),i.textContent=`:host { ${ee}: ${n}px; }`}var eu;function tu(e){if(typeof CSSStyleSheet<`u`&&typeof CSSStyleSheet.prototype.replaceSync==`function`&&`adoptedStyleSheets`in e){eu??(eu=new CSSStyleSheet).replaceSync(pl(dl));let t=!1;try{e.adoptedStyleSheets=[eu],t=!0}catch{}if(t){e.querySelector(`style[${b}]`)?.remove();return}}if(e.querySelector(`style[data-file-tree-style]`)==null){let t=document.createElement(`style`);t.setAttribute(b,``),t.textContent=pl(dl),e.prepend(t)}}function nu(e,t){(function(e,t){let n=e.querySelector(`template[shadowrootmode="open"], template[data-file-tree-shadowrootmode="open"]`);n instanceof HTMLTemplateElement&&(t.childNodes.length>0||(t.appendChild(n.content.cloneNode(!0)),n.hasAttribute(`shadowrootmode`)&&n.remove()))})(e,t),tu(t),_l(e,t)}if(typeof HTMLElement<`u`&&customElements.get(`file-tree-container`)==null){class e extends HTMLElement{constructor(){super()}connectedCallback(){let e=this.shadowRoot??this.attachShadow({mode:`open`});nu(this,e)}}if(customElements.define(y,e),typeof document<`u`)for(let e of Array.from(document.querySelectorAll(y)))e instanceof HTMLElement&&nu(e,e.shadowRoot??e.attachShadow({mode:`open`}))}var ru=e=>e.startsWith(`f::`)?e.slice(3):e;function iu({files:e,path:t,isFolder:n,nextBasename:r}){let i=ru(t),a=r.trim();if(a.length===0)return{error:`Name cannot be empty.`};if(a.includes(`/`))return{error:`Name cannot include "/".`};let{parentPath:o,baseName:s}=function(e){let t=e.lastIndexOf(`/`);return t<0?{parentPath:``,baseName:e}:{parentPath:e.slice(0,t),baseName:e.slice(t+1)}}(i);if(a===s)return{nextFiles:e,sourcePath:i,destinationPath:i,isFolder:n};let c=function(e,t){return e===``?t:`${e}/${t}`}(o,a),l=Array(e.length),u=new Set;if(!n){let t=`${c}/`,r=!1;for(let n=0;n<e.length;n++){let a=e[n];if(a!==i&&a.startsWith(t))return{error:`"${c}" already exists.`};let o=a===i?c:a;if(u.has(o))return{error:`"${c}" already exists.`};u.add(o),l[n]=o,a===i&&(r=!0)}return r?{nextFiles:l,sourcePath:i,destinationPath:c,isFolder:n}:{error:`Could not find the selected file to rename.`}}let d=`${i}/`,f=`${c}/`,p=0;for(let t=0;t<e.length;t++){let n=e[t],r=n===i||n.startsWith(d);if(!r&&(n===c||n.startsWith(f)))return{error:`"${c}" already exists.`};let a=r?`${c}${n.slice(i.length)}`:n;if(u.has(a))return{error:`"${c}" already exists.`};u.add(a),l[t]=a,r&&p++}return p===0?{error:`Could not find the selected folder to rename.`}:{nextFiles:l,sourcePath:i,destinationPath:c,isFolder:n}}function au(e){return e.endsWith(`/`)}function ou(e){let t=[],n=new Set;for(let r of e)n.has(r)||(n.add(r),t.push(r));let r=new Set;for(let e of t.toSorted((e,t)=>e.length===t.length?e.localeCompare(t):e.length-t.length)){let t=(e.endsWith(`/`)?e.slice(0,-1):e).split(`/`),n=!1;for(let e=0;e<t.length-1;e+=1){let i=`${t.slice(0,e+1).join(`/`)}/`;if(r.has(i)){n=!0;break}}n||r.add(e)}return t.filter(e=>r.has(e))}function su(e,t){return t.includes(e)?ou(t):[e]}function cu(e,t){return e===t?!0:e==null||t==null?!1:e.kind===t.kind&&e.directoryPath===t.directoryPath&&e.flattenedSegmentPath===t.flattenedSegmentPath&&e.hoveredPath===t.hoveredPath}function lu(e,t){return{draggedPaths:e,target:t}}function uu(e,t){if(t.kind!==`directory`||t.directoryPath==null)return!1;for(let n of e)if(au(n)&&(t.directoryPath===n||t.directoryPath.startsWith(n)))return!0;return!1}function du(e,t){let n=e.map(e=>{let n=function(e,t){return t.kind===`root`||t.directoryPath==null?function(e){let t=e.endsWith(`/`)?e.slice(0,-1):e,n=t.lastIndexOf(`/`),r=n<0?t:t.slice(n+1);return e.endsWith(`/`)?`${r}/`:r}(e):t.directoryPath}(e,t);return n===e?null:{from:e,to:n,type:`move`}}).filter(e=>e!=null);return n.length===0?null:{operations:n,result:{draggedPaths:e,operation:n.length===1?`move`:`batch`,target:t}}}function fu(e,t){if(e===t)return!0;if(e.length!==t.length)return!1;for(let n=0;n<e.length;n+=1)if(e[n]!==t[n])return!1;return!0}function pu(e,t,n){let{paths:r,preparedInput:i}=e;if(i==null){if(r==null)throw Error(`FileTree requires paths or preparedInput`);return{paths:r,preparedInput:void 0}}let a=i.paths;if(r==null)return{paths:a,preparedInput:i};if(!fu(ol.preparePaths(r,n==null?{}:{sort:n}),a))throw Error(`FileTree ${t} received paths and preparedInput for different path lists`);return{paths:a,preparedInput:i}}function mu(e){return e.operation===`add`||e.operation===`remove`||e.operation===`move`||e.operation===`batch`}function hu(e,t,n){if(e===t)return n;let r=t.endsWith(`/`)?t:`${t}/`;return e.startsWith(r)?`${n.endsWith(`/`)?n:`${n}/`}${e.slice(r.length)}`:e}function gu(e,t){if(e===t)return!0;let n=t.endsWith(`/`)?t:`${t}/`;return e.startsWith(n)}function _u(e,t,n=!1){if(e==null)return null;switch(t.operation){case`add`:case`expand`:case`collapse`:case`mark-directory-unloaded`:case`begin-child-load`:case`apply-child-patch`:case`complete-child-load`:case`fail-child-load`:case`cleanup`:return e;case`remove`:return gu(e,t.path)?n?e:null:e;case`move`:return hu(e,t.from,t.to);case`batch`:{let r=e;for(let e of t.events)if((r=_u(r,e,n))==null)return null;return r}}}function ed(e){return{canonicalChanged:e.canonicalChanged,projectionChanged:e.projectionChanged,visibleCountDelta:e.visibleCountDelta}}function td(e){switch(e.operation){case`add`:return{...ed(e),operation:`add`,path:e.path};case`remove`:return{...ed(e),operation:`remove`,path:e.path,recursive:e.recursive};case`move`:return{...ed(e),from:e.from,operation:`move`,to:e.to}}}function nd(e){return{...ed(e),events:e.events.filter(e=>e.operation===`add`||e.operation===`remove`||e.operation===`move`).map(e=>td(e)),operation:`batch`}}function rd(e){switch(e.operation){case`add`:case`remove`:case`move`:return td(e);case`batch`:return nd(e);default:return null}}function id(e,t){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}function ad(e){let t=e.endsWith(`/`)?e.slice(0,-1):e;if(t.length===0)return[];let n=t.split(`/`);return n.slice(0,-1).map((e,t)=>`${n.slice(0,t+1).join(`/`)}/`)}function od(e){return ad(e).at(-1)??null}function sd(e,t){return t==null?e:e.startsWith(t)?e.slice(t.length):e}function cd(e){return e.endsWith(`/`)}var ld=e=>e.toLowerCase();function ud(e){let t=e.endsWith(`/`)?e.slice(0,-1):e,n=t.lastIndexOf(`/`);return n<0?t:t.slice(n+1)}function dd(e){return e.endsWith(`/`)?e.slice(0,-1):e}function fd(e,t){return t&&!e.endsWith(`/`)?`${e}/`:e}var pd=e=>{let t=e.trim();return t.length===0?``:(t.includes(`\\`)?t.replaceAll(`\\`,`/`):t).toLowerCase()},md=Symbol(`FILE_TREE_RENAME_VIEW`),hd=512,gd=512;function _d(e){return e===`top`||e===`center`?e:`nearest`}function ef(e,t,n){if(e===0)return-1;if(n!=null){let e=t(n);if(e!=null)return e;let r=ad(n);for(let e=r.length-1;e>=0;--e){let n=r[e];if(n==null)continue;let i=t(n);if(i!=null)return i}}return 0}function tf(e,t,n){if(e.paths.length===0)return{focusedIndex:-1,getParentIndex:e.getParentIndex,paths:e.paths,posInSetByIndex:e.posInSetByIndex,setSizeByIndex:e.setSizeByIndex};if(t==null)return{focusedIndex:0,getParentIndex:e.getParentIndex,paths:e.paths,posInSetByIndex:e.posInSetByIndex,setSizeByIndex:e.setSizeByIndex};let r=n??(t=>e.visibleIndexByPath.get(t)??null);return{focusedIndex:ef(e.paths.length,r,t),getParentIndex:e.getParentIndex,paths:e.paths,posInSetByIndex:e.posInSetByIndex,setSizeByIndex:e.setSizeByIndex}}var nf=class e{static{Object.defineProperty(e.prototype,md,{configurable:!0,value(){return{cancel:()=>{this.#J()},commit:()=>{this.#Y()},getPath:()=>this.#T,getValue:()=>this.#E,isActive:()=>this.#T!=null,setValue:e=>{this.#X(e)}}},writable:!0})}#e;#t=new Set;#n=new Map;#r=null;#i=null;#a=new Map;#o=new Map;#s=-1;#c=null;#l=!1;#u=e=>-1;#d=new Map;#f=null;#p=null;#m=null;#h=null;#g=null;#_;#v;#y;#b=[];#x=new Int32Array;#S=new Int32Array;#C=void 0;#w=!1;#T=null;#E=``;#D=!1;#O=new Set;#k=new Set;#A=[];#j;#M=null;#N=null;#P=null;#F=null;#I=null;#L=null;#R=null;#z=0;#B=null;#V=new Set;#H=0;#U;#W=0;#G=!1;#K=0;#q;constructor(e){let{dragAndDrop:t,fileTreeSearchMode:n,initialSearchQuery:r,initialSelectedPaths:i,renaming:a,onSearchChange:o,paths:s,preparedInput:c,...l}=e,u=pu({paths:s,preparedInput:c},`constructor`,l.sort);this.#e=l,t!=null&&t!==!1&&(this.#r=t===!0?{}:t),this.#w=a!=null&&a!==!1,a!=null&&a!==!1&&a!==!0&&(this.#C=a.canRename,this.#v=a.onError,this.#_=a.onRename),this.#y=o,this.#j=n??`hide-non-matches`,this.#U=this.#ue(u.paths,u.preparedInput);let d=i?.map(e=>this.#Pe(e)).filter(e=>e!=null)??[],f=d.at(-1)??null;d.length>0&&(this.#V=new Set(d),this.#B=f,this.#H=1),this.#Me(f,!1),r!=null&&this.#Ee(r,!1),this.#q=this.#Ve()}destroy(){this.#q?.(),this.#q=null,this.#n.clear(),this.#t.clear(),this.#d.clear(),this.#i=null,this.#ge()}focusFirstItem(){this.#xe().length>0&&this.#Ie(0)}focusLastItem(){this.#K<=0||(this.#Le(),this.#Ie(this.#K-1))}focusNextItem(){this.#je(1)}focusParentItem(){if(this.#c==null)return;let e=od(this.#c);if(e==null)return;let t=this.#Q(e);t>=0&&this.#Ie(t)}focusPath(e){let t=this.#U.getPathInfo(e)?.path??null;if(t==null)return;this.#Le();let n=this.#Q(t);n>=0&&this.#Ie(n)}scrollToPath(e,t){let n=this.#U.getPathInfo(e)?.path??null;if(n==null)return;this.#Le();let r=this.#Se(n);r<0||this.#Ne(r)!=null&&(t?.focus!==!1&&this.#Ie(r,!1),this.#R={id:this.#z+=1,offset:_d(t?.offset),visibleIndex:r},this.#Oe())}focusMountedPathFromInput(e){let t=this.#U.getPathInfo(e)?.path??null;if(t==null)return;let n=this.#Q(t);n>=0&&this.#Ie(n)}focusNearestPath(e){let t=this.resolveNearestVisiblePath(e);if(t==null)return null;let n=this.#Q(t);return n>=0?(this.#Ie(n),this.#xe()[n]??t):null}focusPreviousItem(){this.#je(-1)}getFocusedIndex(){return this.#s}getFocusedItem(){return this.#c==null?null:this.#$(this.#c)}getFocusedPath(){return this.#c}getScrollRequest(){return this.#R}clearScrollRequest(e){this.#R?.id===e&&(this.#R=null)}resolveNearestVisiblePath(e){let t=this.#xe();if(this.#K===0)return null;if(e==null)return this.#c??t[0]??null;let n=this.#U.getPathInfo(e)?.path??e,r=this.#Q(n);return r>=0?t[r]??n:this.#Z(n)??this.#c??t[0]??null}getSelectedPaths(){return[...this.#V]}getSelectionVersion(){return this.#H}getVisibleCount(){return this.#K}getVisibleRows(e,t){if(t<e||this.#K===0)return[];let n=Math.max(0,e),r=Math.min(this.#K-1,t);if(r<n)return[];let i=r-n+1;if(this.#I==null&&!this.#l&&r>=this.#b.length&&i<=gd){let e=[];for(let t=n;t<=r;t+=1){let n=this.#U.getVisibleRowContext(t);if(n==null)break;e.push(this.#te(n))}return e}if(!this.#l&&r>=this.#b.length&&this.#Le(),this.#I!=null){let e=Array.from({length:r-n+1},(e,t)=>this.#Ce(n+t)),t=new Map,i=e[0]??-1,a=i;for(let n=1;n<=e.length;n+=1){let r=e[n];r!=null&&r===a+1?a=r:(i>=0&&this.#U.getVisibleSlice(i,a).forEach((e,n)=>{t.set(i+n,e)}),r==null?(i=-1,a=-1):(i=r,a=r))}return Array.from({length:r-n+1},(e,r)=>{let i=n+r,a=this.#Ce(i),o=t.get(a),s=this.#b[a];if(o==null||s==null)throw Error(`Missing projection row for filtered visible index ${String(i)}`);return this.#ee(o,i,a,{ancestorPaths:this.#ie(a),path:s})})}return this.#U.getVisibleSlice(n,r).map((e,t)=>{let r=n+t,i=this.#b[r];if(i==null)throw Error(`Missing projection path for visible index ${String(r)}`);return this.#ee(e,r,r,{ancestorPaths:this.#ie(r),path:i})})}getStickyRowCandidates(e,t){if(this.#I!=null)return null;if(this.#K===0||e<=0||t<=0)return[];let n=[];for(let r=0;r<this.#K;r+=1){let i=e+r*t,a=Math.min(this.#K-1,Math.floor(i/t)),o=this.#ne(a,r)??(a>0?this.#ne(a-1,r):void 0);if(o==null)break;n.push({row:this.#te(o),subtreeEndIndex:o.subtreeEndIndex})}return n}getItem(e){let t=this.#U.getPathInfo(e);return t==null?null:this.#$(t.path,t)}resolveMountedDirectoryPathFromInput(e){let t=this.#U.getPathInfo(e);return t?.kind===`directory`?t.path:null}toggleMountedDirectoryFromInput(e){let t=this.resolveMountedDirectoryPathFromInput(e);t!=null&&(this.#N!=null&&this.#N.length>0&&(this.#O.has(t)?this.#O.delete(t):this.#U.isExpanded(t)&&this.#O.add(t)),this.#He(t))}selectAllVisiblePaths(){this.#Le();let e=[...this.#xe()];this.#oe(e,this.#c??this.#B)}selectOnlyPath(e){let t=this.#Pe(e);t!=null&&this.#oe([t],t)}selectOnlyMountedPathFromInput(e){this.#oe([e],e)}selectPath(e){let t=this.#Pe(e);t==null||this.#V.has(t)||this.#oe([...this.#V,t])}deselectPath(e){let t=this.#Pe(e);t!=null&&this.#V.has(t)&&this.#oe([...this.#V].filter(e=>e!==t))}toggleFocusedSelection(){this.#c!=null&&this.togglePathSelectionFromInput(this.#c)}togglePathSelection(e){let t=this.#Pe(e);t!=null&&(this.#V.has(t)?this.deselectPath(t):this.selectPath(t))}togglePathSelectionFromInput(e){let t=this.#Pe(e);t!=null&&(this.#V.has(t)?this.#oe([...this.#V].filter(e=>e!==t),t):this.#oe([...this.#V,t],t))}selectPathRange(e,t){let n=this.#Pe(e);if(n==null)return;this.#Le();let r=this.#B,i=r==null?-1:this.#we(r),a=this.#we(n);if(i===-1||a===-1){let e=t?[...this.#V,n]:[n];this.#oe(e,n);return}let[o,s]=i<=a?[i,a]:[a,i],c=this.#xe().slice(o,s+1),l=t?[...this.#V,...c]:c;this.#oe(l,r)}extendSelectionFromFocused(e){if(this.#c==null)return;let t=this.#s;if(t===-1)return;let n=Math.min(this.#K-1,Math.max(0,t+e));if(n===t)return;!this.#l&&n>=this.#b.length&&this.#Le();let r=this.#xe(),i=r[t]??null,a=r[n]??null;if(i==null||a==null)return;let o=new Set(this.#V);o.has(i)&&o.has(a)?o.delete(i):o.add(a),this.#oe([...o],this.#B??i,!1),this.#Ie(n)}getDragAndDropConfig(){return this.#r}isDragAndDropEnabled(){return this.#r!=null}getDragSession(){return this.#i==null?null:{draggedPaths:[...this.#i.draggedPaths],primaryPath:this.#i.primaryPath,target:this.#i.target==null?null:{...this.#i.target}}}startDrag(e){if(this.#r==null)return!1;let t=this.#Pe(e);if(t==null||this.#N!=null&&this.#N.length>0)return!1;let n=this.getSelectedPaths(),r=su(t,n);return this.#r.canDrag?.(r)!==!1&&(n.includes(t)||this.#oe([t],t,!1),this.#Fe(t),this.#i={draggedPaths:r,primaryPath:t,target:null},this.#Oe(),!0)}setDragTarget(e){let t=this.#i;if(t==null)return;let n=e;if(n!=null){let e=lu(t.draggedPaths,n);(uu(t.draggedPaths,n)||this.#r?.canDrop?.(e)===!1)&&(n=null)}cu(t.target,n)||(this.#i={...t,target:n},this.#Oe())}cancelDrag(){this.#i!=null&&(this.#i=null,this.#Oe())}completeDrag(){let e=this.#i;if(e==null)return!1;this.#i=null;let t=e.target==null?null:{...e.target};if(t==null)return this.#Oe(),!1;let n=lu(e.draggedPaths,t);if(uu(e.draggedPaths,t)||this.#r?.canDrop?.(n)===!1)return this.#Oe(),!1;let r=du(e.draggedPaths,t);if(r==null)return this.#Oe(),!1;try{if(r.operations.length===1){let e=r.operations[0];if(e==null||e.type!==`move`)throw Error(`Expected a single move operation for one-item drops`);this.#U.move(e.from,e.to,{collision:e.collision})}else this.#le(r.operations),this.#U.batch(r.operations)}catch(e){return this.#Oe(),this.#r?.onDropError?.(e instanceof Error?e.message:String(e),n),!1}return this.#r?.onDropComplete?.(r.result),!0}subscribe(e){return this.#t.add(e),e(),()=>{this.#t.delete(e)}}add(e){this.#U.add(e)}remove(e,t={}){this.#U.remove(e,t)}move(e,t,n={}){this.#U.move(e,t,n)}batch(e){this.#U.batch(e)}onMutation(e,t){let n=e,r=t,i=this.#n.get(n);return i??(i=new Set,this.#n.set(n,i)),i.add(r),()=>{let e=this.#n.get(n);e?.delete(r),e?.size===0&&this.#n.delete(n)}}setSearch(e){this.#Ee(e,!0)}openSearch(e=``){this.#Ee(e,!0)}closeSearch(){this.#Ee(null,!0)}isSearchOpen(){return this.#N!==null}getSearchValue(){return this.#N??``}getSearchMatchingPaths(){return this.#A}focusNextSearchMatch(){this.#Te(1)}focusPreviousSearchMatch(){this.#Te(-1)}startRenaming(e=this.#c??``,t={}){if(!this.#w)return!1;let n=this.#U.getPathInfo(e);if(n==null)return!1;let r=n.path,i=cd(r),a=dd(r);if(this.#C?.({isFolder:i,path:a})===!1)return!1;for(let e of ad(r))this.#U.isExpanded(e)||this.#U.expand(e);return this.#oe([r],r,!1),this.#N!=null&&(this.#Ee(null,!1),this.#y?.(this.#N)),this.#Fe(r),this.#T=r,this.#E=ud(r),this.#D=t.removeIfCanceled??!1,this.#Oe(),!0}#J(){if(this.#T==null)return;let e=this.#T,t=this.#D;this.#T=null,this.#E=``,this.#D=!1,t?this.remove(e,cd(e)?{recursive:!0}:void 0):(this.#Fe(e),this.#Oe())}#Y(){let e=this.#T;if(e==null)return;if(this.#D&&this.#E.trim().length===0){this.#T=null,this.#E=``,this.#D=!1,this.remove(e,cd(e)?{recursive:!0}:void 0);return}let t=cd(e),n=iu({files:this.#U.list(),isFolder:t,nextBasename:this.#E,path:dd(e)});this.#T=null,this.#E=``,this.#D=!1,`error`in n?(this.#Fe(e),this.#v?.(n.error),this.#Oe()):n.sourcePath===n.destinationPath?(this.#Fe(e),this.#Oe()):(this.#_?.({destinationPath:n.destinationPath,isFolder:n.isFolder,sourcePath:n.sourcePath}),this.move(fd(n.sourcePath,t),fd(n.destinationPath,t)))}#X(e){this.#T!=null&&this.#E!==e&&(this.#E=e,this.#Oe())}resetPaths(e,t={}){let n=!Array.isArray(e),r=n?void 0:e,i=n?e:t,a=this.#U.list().length,o=this.#K,s=pu({paths:r,preparedInput:i.preparedInput},`resetPaths`,this.#e.sort),c=this.#ue(s.paths,s.preparedInput,i.initialExpandedPaths),l=this.#c,u=this.#T,d=this.getSelectedPaths(),f=this.#B;this.#q?.(),this.#U=c,this.#d.clear(),this.#ge();let p=d.map(e=>c.getPathInfo(e)?.path??null).filter(e=>e!=null),m=!id(this.#V,p);this.#V=new Set(p),m&&(this.#H+=1),this.#B=f==null?null:c.getPathInfo(f)?.path??null,this.#T=u==null?null:c.getPathInfo(u)?.path??null,this.#T??(this.#E=``,this.#D=!1),this.#Me(l,l!=null||p.length>0||this.#B!=null),this.#q=this.#Ve(),this.#Oe(),this.#ke({canonicalChanged:!0,operation:`reset`,pathCountAfter:s.paths.length,pathCountBefore:a,projectionChanged:!0,usedPreparedInput:i.preparedInput!=null,visibleCountDelta:this.#K-o})}#Z(e){this.#Le();let t=od(e),n=sd(e,t),r=null,i=null;for(let e of this.#xe()){if(od(e)!==t)continue;let a=sd(e,t);if(a<n)r=e;else if(a>n){i=e;break}}return r??i}#Q(e){let t=this.#we(e);if(t!==-1)return t;let n=ad(e);for(let e=n.length-1;e>=0;--e){let t=n[e];if(t==null)continue;let r=this.#we(t);if(r!==-1)return r}return this.#xe().length>0?0:-1}#$(e,t){let n=this.#d.get(e);if(n!=null)return n;let r=t??this.#U.getPathInfo(e);if(r==null)return null;let i=r.kind===`directory`?this.#se(r.path):this.#ce(r.path);return this.#d.set(r.path,i),i}#ee(e,t,n,r){return{ancestorPaths:r.ancestorPaths,depth:e.depth,flattenedSegments:e.flattenedSegments?.map(e=>({isTerminal:e.isTerminal,name:e.name,path:e.path})),hasChildren:e.hasChildren,index:t,isExpanded:e.isExpanded,isFlattened:e.isFlattened,isFocused:r.path===this.#c,isSelected:this.#V.has(r.path),kind:e.kind,level:e.depth,name:e.name,path:r.path,posInSet:r.posInSet??this.#x[n]??0,setSize:r.setSize??this.#S[n]??0}}#te(e){return this.#ee(e.row,e.index,e.index,{ancestorPaths:e.ancestorPaths,path:e.row.path,posInSet:e.posInSet,setSize:e.setSize})}#ne(e,t){let n=this.#U.getVisibleRowContext(e);return n==null?void 0:n.ancestorRows[t]??(t===n.ancestorRows.length&&n.row.kind===`directory`&&n.row.isExpanded?n:void 0)}#re(e){let t=this.#a.get(e);if(t!=null)return t;let n=this.#u(e),r=n<0?[]:[...this.#re(n),n];return this.#a.set(e,r),r}#ie(e){let t=this.#o.get(e);if(t!=null)return t;let n=this.#re(e).map(e=>this.#b[e]??``).filter(e=>e!==``);return this.#o.set(e,n),n}#ae(e){this.#U.collapse(e)}#oe(e,t=this.#B,n=!0){let r=[...new Set(e)],i=!id(this.#V,r),a=this.#B!==t;(i||a)&&(this.#V=new Set(r),this.#B=t,i&&(this.#H+=1),n&&this.#Oe())}#se(e){return{collapse:()=>{this.#ae(e)},deselect:()=>{this.deselectPath(e)},expand:()=>{this.#Ae(e)},focus:()=>{this.focusPath(e)},getPath:()=>e,isDirectory:()=>!0,isExpanded:()=>this.#U.isExpanded(e),isFocused:()=>this.#c===e,isSelected:()=>this.#V.has(e),select:()=>{this.selectPath(e)},toggleSelect:()=>{this.togglePathSelection(e)},toggle:()=>{this.#He(e)}}}#ce(e){return{deselect:()=>{this.deselectPath(e)},focus:()=>{this.focusPath(e)},getPath:()=>e,isDirectory:()=>!1,isFocused:()=>this.#c===e,isSelected:()=>this.#V.has(e),select:()=>{this.selectPath(e)},toggleSelect:()=>{this.togglePathSelection(e)}}}#le(e){let t=this.#U.list();this.#ue(t).batch(e)}#ue(e,t,n){return new ol({...this.#e,paths:e,preparedInput:t,...n===void 0?{}:{initialExpandedPaths:n}})}#de(){return this.#h??=this.#U.list(),this.#h}#fe(){if(this.#m!=null)return this.#m;let e=new Set;for(let t of this.#de()){e.add(t);for(let n of ad(t))e.add(n)}return this.#m=[...e].sort(),this.#m}#pe(){return this.#g??=this.#de().map(ld),this.#g}#me(){return this.#f??=this.#fe().filter(e=>e.endsWith(`/`)),this.#f}#he(){return this.#p??=this.#me().map(ld),this.#p}#ge(){this.#f=null,this.#p=null,this.#m=null,this.#h=null,this.#g=null}#_e(){return this.#me().filter(e=>this.#U.isExpanded(e))}#ve(e){let t=new Set(this.#M??[]);if(e)for(let e of this.#V)for(let n of ad(e))t.add(n);this.#ye(t)}#ye(e){this.#G=!0;try{for(let t of this.#me()){let n=e.has(t),r=this.#U.isExpanded(t);n&&!r?this.#U.expand(t):!n&&r&&this.#U.collapse(t)}}finally{this.#G=!1}}#be(){if(this.#N==null||this.#N.length===0){this.#I=null,this.#L=null,this.#F=null,this.#K=this.#W;return}let e=this.#b;if(this.#j!==`hide-non-matches`||this.#k.size===0){this.#I=null,this.#L=null,this.#F=null,this.#K=this.#W;return}let t=[],n=[],r=new Map,i=this.#P;for(let[a,o]of e.entries())i?.has(o)===!0&&(r.set(o,n.length),t.push(a),n.push(o));this.#I=t,this.#L=n,this.#F=r,this.#K=n.length}#xe(){return this.#L??this.#b}#Se(e){return this.#L==null?this.#U.getVisibleIndex(e)??-1:this.#F?.get(e)??-1}#Ce(e){return this.#I?.[e]??e}#we(e){return this.#F?.get(e)??this.#U.getVisibleIndex(e)??-1}#Te(e){let t=this.#A;if(t.length===0)return;let n=this.#c,r=n==null?-1:t.indexOf(n),i=t[r<0?e>0?0:t.length-1:Math.min(t.length-1,Math.max(0,r+e))];i!=null&&this.focusPath(i)}#Ee(e,t){let n=e==null?null:pd(e),r=this.#N;if(r!==n){if(r==null&&n!=null&&(this.#M=this.#_e()),this.#N=n,n==null)this.#O.clear(),this.#ve(!0),this.#M=null,this.#k.clear(),this.#A=[],this.#P=null,this.#Me(this.#c,!0);else if(n.length===0)this.#O.clear(),this.#ve(!1),this.#k.clear(),this.#A=[],this.#P=null,this.#Me(this.#c,!0);else{let e=this.#De();this.#Me(e,!0)}t&&(this.#y?.(this.#N),this.#Oe())}}#De(){if(this.#N==null||this.#N.length===0)return this.#k.clear(),this.#A=[],this.#c;this.#Re();let e=this.#N,t=this.#de(),n=this.#pe(),r=[],i=new Set,a=null;for(let o=0;o<t.length;o+=1){if(!n[o].includes(e))continue;let s=t[o];r.push(s),i.add(s),a??=s}let o=this.#me(),s=this.#he();for(let t=0;t<o.length;t+=1){if(!s[t].includes(e))continue;let n=o[t];i.has(n)||(r.push(n),i.add(n),a??=n)}this.#k=i,this.#A=r;let c=this.#j===`hide-non-matches`&&r.length>0?new Set:null;this.#P=c;let l=this.#j===`expand-matches`?new Set(this.#M??[]):new Set;for(let e of r){c?.add(e),e.endsWith(`/`)&&l.add(e);for(let t of ad(e))l.add(t),c?.add(t)}for(let e of this.#O)if(l.delete(e),c!=null){c.add(e);for(let t of ad(e))c.add(t)}return this.#ye(l),a??this.#c}#Oe(){for(let e of this.#t)e()}#ke(e){this.#n.get(e.operation)?.forEach(t=>{t(e)}),this.#n.get(`*`)?.forEach(t=>{t(e)})}#Ae(e){for(let t of ad(e))this.#U.isExpanded(t)||this.#U.expand(t);this.#U.isExpanded(e)||this.#U.expand(e)}#je(e){let t=this.#K;if(t===0)return;let n=this.#s===-1?0:this.#s,r=Math.min(t-1,Math.max(0,n+e));(r!==n||this.#s===-1)&&(!this.#l&&this.#I==null&&r>=this.#b.length&&this.#Le(),this.#Ie(r))}#Me(e,t=!0){let n=this.#U.getVisibleCount();this.#W=n;let r=tf(this.#U.getVisibleTreeProjectionData(t?void 0:Math.min(n,hd)),e,t?e=>this.#U.getVisibleIndex(e):void 0);this.#a.clear(),this.#o.clear(),this.#l=r.paths.length>=n,this.#u=r.getParentIndex,this.#b=r.paths,this.#x=r.posInSetByIndex,this.#S=r.setSizeByIndex,this.#be(),this.#s=e==null?this.#xe().length>0?0:-1:this.#Q(e),this.#c=this.#s<0?null:this.#Ne(this.#s)}#Ne(e){return this.#xe()[e]??(this.#I==null?this.#U.getVisibleRowContext(e)?.row.path??null:null)}#Pe(e){return this.#U.getPathInfo(e)?.path??null}#Fe(e){if(e==null)return;let t=this.#Q(e);t>=0&&this.#Ie(t,!1)}#Ie(e,t=!0){let n=this.#Ne(e);n!=null&&(this.#s!==e||this.#c!==n)&&(this.#s=e,this.#c=n,t&&this.#Oe())}#Le(){this.#l||this.#Me(this.#c,!0)}#Re(){if(this.#O.size!==0)for(let e of[...this.#O])this.resolveMountedDirectoryPathFromInput(e)!==e&&this.#O.delete(e)}#ze(e){if(this.#O.size===0)return;let t=new Set;for(let n of this.#O){let r=_u(n,e);if(r==null)continue;let i=this.#U.getPathInfo(r)?.path??null;i!=null&&i.endsWith(`/`)&&t.add(i)}this.#O=t}#Be(e){this.#ze(e);let t=_u(this.#T,e);t==null&&this.#T!=null&&(this.#E=``),this.#T=t;let n=_u(this.#c,e,!0),r=[...this.#V].map(t=>_u(t,e)).filter(e=>e!=null).map(e=>this.#U.getPathInfo(e)?.path??null).filter(e=>e!=null),i=_u(this.#B,e),a=i==null?null:this.#U.getPathInfo(i)?.path??null,o=[...new Set(r)];return id(this.#V,o)||(this.#V=new Set(o),this.#H+=1),this.#B=a,n}#Ve(){return this.#U.on(`*`,e=>{if(this.#G)return;e.canonicalChanged&&(this.#d.clear(),this.#ge()),this.#i!=null&&mu(e)&&(this.#i=null);let t=mu(e)?this.#Be(e):this.#c,n;if(this.#N!=null&&this.#N.length>0){let e=this.#De();n=this.#c!=null&&this.#P?.has(this.#c)===!0?this.#c:e}else n=this.#N===``?this.#c:t;let r=this.#N!=null||e.operation!==`expand`&&e.operation!==`collapse`;this.#Me(n,r),this.#Oe();let i=rd(e);i!=null&&this.#ke(i)})}#He(e){this.#U.isExpanded(e)?this.#ae(e):this.#Ae(e)}},rf=e=>{if(e==null||e.length===0)return`0`;let t=`${e.length}`;for(let n of e)t+=` ${n.path} ${n.status}`;return t};function af(e){let t=e.endsWith(`/`),n=``,r=-1;for(let t=0;t<=e.length;t+=1)e[t]!==`/`&&t!==e.length?r===-1&&(r=t):r!==-1&&(n!==``&&(n+=`/`),n+=e.slice(r,t),r=-1);return n===``?null:{isDirectory:t,path:n}}function of(e){let t=e.endsWith(`/`)?e.slice(0,-1):e;if(t.length===0)return[];let n=[],r=0;for(;;){let e=t.indexOf(`/`,r);if(e===-1)break;n.push(t.slice(0,e+1)),r=e+1}return n}function sf(e,t=null){let n=rf(e==null?void 0:[...e]);if(n===`0`)return null;if(t?.signature===n)return t;let r=new Map,i=new Set,a=new Set,o=new Map;for(let t of e??[]){let e=lf(t);e!=null&&ff({canonicalPath:e.canonicalPath,changeCountByDirectoryPath:o,directoriesWithChanges:i,ignoredDirectoryPaths:a,isDirectory:e.isDirectory,status:t.status,statusByPath:r})}return r.size===0?null:{changeCountByDirectoryPath:o,directoriesWithChanges:i,ignoredDirectoryPaths:a,signature:n,statusByPath:r}}function cf(e,t){let n=t?.remove??[],r=t?.set??[];if(n.length===0&&r.length===0)return e;let i=new Map(e?.statusByPath),a=new Set(e?.directoriesWithChanges),o=new Set(e?.ignoredDirectoryPaths),s=new Map(e?.changeCountByDirectoryPath),c=!1;for(let e of n){let t=uf(e);t!=null&&(c=df({canonicalPath:t.canonicalPath,changeCountByDirectoryPath:s,directoriesWithChanges:a,ignoredDirectoryPaths:o,statusByPath:i})||c)}for(let e of r){let t=lf(e);t!=null&&(c=ff({canonicalPath:t.canonicalPath,changeCountByDirectoryPath:s,directoriesWithChanges:a,ignoredDirectoryPaths:o,isDirectory:t.isDirectory,status:e.status,statusByPath:i})||c)}return c?i.size===0?null:{changeCountByDirectoryPath:s,directoriesWithChanges:a,ignoredDirectoryPaths:o,signature:mf(i),statusByPath:i}:e}function lf(e){return uf(e.path)}function uf(e){let t=af(e);if(t!=null)return{canonicalPath:function(e,t){return t?`${e}/`:e}(t.path,t.isDirectory),isDirectory:t.isDirectory}}function df({canonicalPath:e,changeCountByDirectoryPath:t,directoriesWithChanges:n,ignoredDirectoryPaths:r,statusByPath:i}){let a=i.get(e);return a!=null&&(i.delete(e),a===`ignored`&&e.endsWith(`/`)&&r.delete(e),pf(t,n,e),!0)}function ff({canonicalPath:e,changeCountByDirectoryPath:t,directoriesWithChanges:n,ignoredDirectoryPaths:r,isDirectory:i,status:a,statusByPath:o}){let s=o.get(e);return s!==a&&(s??function(e,t,n){for(let r of of(n))e.set(r,(e.get(r)??0)+1),t.add(r)}(t,n,e),o.set(e,a),a===`ignored`&&i?r.add(e):i&&r.delete(e),!0)}function pf(e,t,n){for(let r of of(n)){let n=(e.get(r)??0)-1;n>0?e.set(r,n):(e.delete(r),t.delete(r))}}function mf(e){let t=`${e.size}`;for(let[n,r]of e)t+=` ${n} ${r}`;return t}var J,hf,gf,_f,ep,tp,np,rp,ip,ap,op={},sp=[],cp=Array.isArray,lp=sp.slice,up=Object.assign;function dp(e){e&&e.parentNode&&e.remove()}function fp(e,t,n){var r,i,a,o={};for(a in t)a==`key`?r=t[a]:a==`ref`&&typeof e!=`function`?i=t[a]:o[a]=t[a];return arguments.length>2&&(o.children=arguments.length>3?lp.call(arguments,2):n),pp(e,o,r,i,null)}function pp(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++hf,__i:-1,__u:0};return i==null&&J.vnode!=null&&J.vnode(a),a}function mp(e){return e.children}function hp(e,t){this.props=e,this.context=t,this.__g=0}function gp(e,t){if(t==null)return e.__?gp(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type==`function`?gp(e):null}function _p(e){var t,n;if((e=e.__)!=null&&e.__c!=null){for(e.__e=null,t=0;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null){e.__e=n.__e;break}return _p(e)}}function em(e){(8&e.__g||!(e.__g|=8)||!gf.push(e)||ep++)&&_f==J.debounceRendering||((_f=J.debounceRendering)||queueMicrotask)(tm)}function tm(){for(var e,t,n,r,i,a,o,s,c=1;gf.length;)gf.length>c&&gf.sort(tp),e=gf.shift(),c=gf.length,8&e.__g&&(n=void 0,i=(r=(t=e).__v).__e,a=[],o=[],(s=t.__P)&&((n=up({},r)).__v=r.__v+1,J.vnode&&J.vnode(n),lm(s,n,r,t.__n,s.namespaceURI,32&r.__u?[i]:null,a,i??gp(r),!!(32&r.__u),o,s.ownerDocument),n.__v=r.__v,n.__.__k[n.__i]=n,dm(a,n,o),n.__e!=i&&_p(n)));ep=0}function nm(e,t,n,r,i,a,o,s,c,l,u,d){var f,p,m,h,g,_,v,y=r&&r.__k||sp,b=t.length;for(c=rm(n,t,y,c,b),f=0;f<b;f++)(m=n.__k[f])!=null&&(p=m.__i==-1?op:y[m.__i]||op,m.__i=f,_=lm(e,m,p,i,a,o,s,c,l,u,d),h=m.__e,m.ref&&p.ref!=m.ref&&(p.ref&&mm(p.ref,null,m),u.push(m.ref,m.__c||h,m)),g==null&&h!=null&&(g=h),(v=!!(4&m.__u))||p.__k===m.__k?c=im(m,c,e,v):typeof m.type==`function`&&_!==void 0?c=_:h&&(c=h.nextSibling),m.__u&=-7);return n.__e=g,c}function rm(e,t,n,r,i){var a,o,s,c,l,u=n.length,d=u,f=0;for(e.__k=Array(i),a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(c=a+f,(o=e.__k[a]=typeof o==`string`||typeof o==`number`||typeof o==`bigint`||o.constructor==String?pp(null,o,null,null,null):cp(o)?pp(mp,{children:o},null,null,null):o.constructor==null&&o.__b>0?pp(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):o).__=e,o.__b=e.__b+1,s=null,(l=o.__i=am(o,n,c,d))!=-1&&(d--,(s=n[l])&&(s.__u|=2)),s==null||s.__v==null?(l==-1&&(i>u?f--:i<u&&f++),typeof o.type!=`function`&&(o.__u|=4)):l!=c&&(l==c-1?f--:l==c+1?f++:(l>c?f--:f++,o.__u|=4))):e.__k[a]=null;if(d)for(a=0;a<u;a++)(s=n[a])!=null&&!(2&s.__u)&&(s.__e==r&&(r=gp(s)),hm(s,s));return r}function im(e,t,n,r){var i,a;if(typeof e.type==`function`){for(i=e.__k,a=0;i&&a<i.length;a++)i[a]&&(i[a].__=e,t=im(i[a],t,n,r));return t}e.__e!=t&&(r&&(t&&e.type&&!t.parentNode&&(t=gp(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t&&=t.nextSibling;while(t!=null&&t.nodeType==8);return t}function am(e,t,n,r){var i,a,o,s=e.key,c=e.type,l=t[n],u=l!=null&&!(2&l.__u);if(l===null&&e.key==null||u&&s==l.key&&c==l.type)return n;if(r>+!!u){for(i=n-1,a=n+1;i>=0||a<t.length;)if((l=t[o=i>=0?i--:a++])!=null&&!(2&l.__u)&&s==l.key&&c==l.type)return o}return-1}function om(e,t,n){t[0]==`-`?e.setProperty(t,n??``):e[t]=n??``}function sm(e,t,n,r,i){var a;e:if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||om(e.style,t,``);if(n)for(t in n)r&&n[t]==r[t]||om(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)a=t!=(t=t.replace(np,`$1`)),(t=t.slice(2))[0].toLowerCase()!=t[0]&&(t=t.toLowerCase()),e.__l||={},e.__l[t+a]=n,n?r?n.l=r.l:(n.l=rp,e.addEventListener(t,a?ap:ip,a)):e.removeEventListener(t,a?ap:ip,a);else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;break e}catch{}typeof n==`function`||(n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n))}}function cm(e){return function(t){if(this.__l){var n=this.__l[t.type+e];if(t.u==null)t.u=rp++;else if(t.u<n.l)return;return n(J.event?J.event(t):t)}}}function lm(e,t,n,r,i,a,o,s,c,l,u){var d,f,p,m,h,g,_,v,y,b,x,S,C,ee,te,w,T,E,D,ne,re,O=t.type;if(t.constructor!=null)return null;128&n.__u&&(c=!!(32&n.__u),n.__c.__z&&(s=t.__e=n.__e=(a=n.__c.__z)[0],n.__c.__z=null)),(d=J.__b)&&d(t);e:if(typeof O==`function`)try{if(v=t.props,y=`prototype`in O&&O.prototype.render,b=(d=O.contextType)&&r[d.__c],x=d?b?b.props.value:d.__:r,n.__c?2&(f=t.__c=n.__c).__g&&(f.__g|=1,_=!0):(y?t.__c=f=new O(v,x):(t.__c=f=new hp(v,x),f.constructor=O,f.render=gm),b&&b.sub(f),f.props=v,f.state||(f.state={}),f.context=x,f.__n=r,p=!0,f.__g|=8,f.__h=[],f._sb=[]),y&&f.__s==null&&(f.__s=f.state),y&&O.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=up({},f.__s)),up(f.__s,O.getDerivedStateFromProps(v,f.__s))),m=f.props,h=f.state,f.__v=t,p)y&&O.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),y&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(y&&O.getDerivedStateFromProps==null&&v!==m&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(v,x),!(4&f.__g)&&f.shouldComponentUpdate!=null&&!1===f.shouldComponentUpdate(v,f.__s,x)||t.__v==n.__v){for(t.__v!=n.__v&&(f.props=v,f.state=f.__s,f.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),S=0;S<f._sb.length;S++)f.__h.push(f._sb[S]);f._sb=[],f.__h.length&&o.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(v,f.__s,x),y&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(m,h,g)})}if(f.context=x,f.props=v,f.__P=e,f.__g&=-5,C=J.__r,ee=0,y){for(f.state=f.__s,f.__g&=-9,C&&C(t),d=f.render(f.props,f.state,f.context),te=0;te<f._sb.length;te++)f.__h.push(f._sb[te]);f._sb=[]}else do f.__g&=-9,C&&C(t),d=f.render(f.props,f.state,f.context),f.state=f.__s;while(8&f.__g&&++ee<25);f.state=f.__s,f.getChildContext!=null&&(r=up({},r,f.getChildContext())),y&&!p&&f.getSnapshotBeforeUpdate!=null&&(g=f.getSnapshotBeforeUpdate(m,h)),w=d,d!=null&&d.type===mp&&d.key==null&&(w=fm(d.props.children)),s=nm(e,cp(w)?w:[w],t,n,r,i,a,o,s,c,l,u),t.__u&=-161,f.__h.length&&o.push(f),_&&(f.__g&=-4)}catch(e){if(t.__v=null,c||a!=null){if(e.then){for(T=0,E=!1,t.__u|=c?160:128,t.__c.__z=[],D=0;D<a.length;D++)(ne=a[D])==null||E||(ne.nodeType==8&&ne.data==`$s`?(T>0&&t.__c.__z.push(ne),T++,a[D]=null):ne.nodeType==8&&ne.data==`/$s`?(--T>0&&t.__c.__z.push(ne),E=T===0,s=a[D],a[D]=null):T>0&&(t.__c.__z.push(ne),a[D]=null));if(!E){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;a[a.indexOf(s)]=null,t.__c.__z=[s]}t.__e=s}else{for(re=a.length;re--;)dp(a[re]);um(t)}}else t.__e=n.__e,t.__k=n.__k,e.then||um(t);J.__e(e,t,n)}else s=t.__e=pm(n.__e,t,n,r,i,a,o,c,l,u);return(d=J.diffed)&&d(t),128&t.__u?void 0:s}function um(e){e&&e.__c&&(e.__c.__g|=4),e&&e.__k&&e.__k.forEach(um)}function dm(e,t,n){for(var r=0;r<n.length;r++)mm(n[r],n[++r],n[++r]);J.__c&&J.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){J.__e(e,t.__v)}})}function fm(e){return typeof e!=`object`||!e||e.__b&&e.__b>0?e:cp(e)?e.map(fm):up({},e)}function pm(e,t,n,r,i,a,o,s,c,l){var u,d,f,p,m,h,g,_,v=n.props,y=t.props,b=t.type;if(b==`svg`?i=`http://www.w3.org/2000/svg`:b==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a!=null){for(u=0;u<a.length;u++)if((m=a[u])&&`setAttribute`in m==!!b&&(b?m.localName==b:m.nodeType==3)){e=m,a[u]=null;break}}if(e==null){if(b==null)return l.createTextNode(y);e=l.createElementNS(i,b,y.is&&y),s&&=(J.__m&&J.__m(t,a),!1),a=null}if(b==null)v===y||s&&e.data==y||(e.data=y);else{if(a&&=lp.call(e.childNodes),v=n.props||op,!s&&a!=null)for(v={},u=0;u<e.attributes.length;u++)v[(m=e.attributes[u]).name]=m.value;for(u in v)if(m=v[u],u!=`children`){if(u==`dangerouslySetInnerHTML`)f=m;else if(!(u in y)){if(u==`value`&&`defaultValue`in y||u==`checked`&&`defaultChecked`in y)continue;sm(e,u,null,m,i)}}for(u in _=1&n.__u,y)m=y[u],u==`children`?p=m:u==`dangerouslySetInnerHTML`?d=m:u==`value`?h=m:u==`checked`?g=m:s&&typeof m!=`function`||v[u]===m&&!_||sm(e,u,m,v[u],i);if(d)s||f&&(d.__html==f.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(f&&(e.innerHTML=``),nm(b==`template`?e.content:e,cp(p)?p:[p],t,n,r,b==`foreignObject`?`http://www.w3.org/1999/xhtml`:i,a,o,a?a[0]:n.__k&&gp(n,0),s,c,l),a!=null)for(u=a.length;u--;)dp(a[u]);s||(u=`value`,b==`progress`&&h==null?e.removeAttribute(`value`):h==null||h===e[u]&&(b!==`progress`||h)||sm(e,u,h,v[u],i),u=`checked`,g!=null&&g!=e[u]&&sm(e,u,g,v[u],i))}return e}function mm(e,t,n){try{if(typeof e==`function`){var r=typeof e.__u==`function`;r&&e.__u(),r&&t==null||(e.__u=e(t))}else e.current=t}catch(e){J.__e(e,n)}}function hm(e,t,n){var r,i;if(J.unmount&&J.unmount(e),(r=e.ref)&&(r.current&&r.current!=e.__e||mm(r,null,t)),(r=e.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){J.__e(e,t)}r.__P=null}if(r=e.__k)for(i=0;i<r.length;i++)r[i]&&hm(r[i],t,n||typeof e.type!=`function`);n||dp(e.__e),e.__e&&e.__e.__l&&(e.__e.__l=null),e.__e=e.__c=e.__=null}function gm(e,t,n){return this.constructor(e,n)}function _m(e,t){var n,r,i,a;t==document&&(t=document.documentElement),J.__&&J.__(e,t),r=(n=!!(e&&32&e.__u))?null:t.__k,e=t.__k=fp(mp,null,[e]),i=[],a=[],lm(t,e,r||op,op,t.namespaceURI,r?null:t.firstChild?lp.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a,t.ownerDocument),dm(i,e,a)}J={__e:function(e,t,n,r){for(var i,a,o;t=t.__;)if((i=t.__c)&&!(1&i.__g)){i.__g|=4;try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),o=8&i.__g),i.componentDidCatch!=null&&(i.componentDidCatch(e,r||{}),o=8&i.__g),o)return void(i.__g|=2)}catch(t){e=t}}throw ep=0,e}},hf=0,hp.prototype.setState=function(e,t){var n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=up({},this.state);typeof e==`function`&&(e=e(up({},n),this.props)),e&&up(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),em(this))},hp.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),em(this))},hp.prototype.render=mp,gf=[],ep=0,tp=function(e,t){return e.__v.__b-t.__v.__b},np=/(PointerCapture)$|Capture$/i,rp=0,ip=cm(!1),ap=cm(!0);var eh=0;function Y(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--eh,__i:-1,__u:0,__source:i,__self:a};return J.vnode&&J.vnode(l),l}var th=16,nh=16,rh={};function ih({name:e,remappedFrom:t,token:n,width:r,height:i,viewBox:a,label:o,alignCapitals:s=!1}){"use no memo";let c=`#${e.replace(/^#/,``)}`,{width:l,height:u,viewBox:d}=rh[e]??{width:th,height:nh},f=r??l,p=i??u,m=a??d??`0 0 ${l} ${u}`;return Y(`svg`,{"data-icon-name":t??e,"data-icon-token":n,"data-align-capitals":s,...o==null?{"aria-hidden":!0}:{"aria-label":o,role:`img`},viewBox:m,width:f,height:p,children:Y(`use`,{href:c})})}var ah=e=>e!==void 0&&/\s/.test(e),oh=(e,t)=>{let n=t=>ah(e[t-1])||ah(e[t]);if(!n(t))return t;for(let r=1;r<e.length;r++){let i=t-r;if(i>0&&!n(i))return i;let a=t+r;if(a<e.length&&!n(a))return a}return t},sh=e=>oh(e,Math.ceil(e.length/2)),ch=e=>{if(e.length<2)return[e,``];let t=sh(e);return[e.slice(0,t),e.slice(t)]},lh=e=>{if(e.length<4)return[e,``];let t=e.lastIndexOf(`.`)+1,n=e.length-t>10,r=t>=1&&!n?t:sh(e);return[e.slice(0,r),e.slice(r)]},uh=e=>{if(e.length<4)return[e,``];let t=e.lastIndexOf(`/`)+1,n=e.length-t>25,r=t>=1&&!n?t:Math.ceil(e.length/2);return[e.slice(0,r),e.slice(r)]},dh=(e,{splitIndex:t}={})=>{if(typeof t!=`number`){let t=Math.ceil(e.length/2);return[e.slice(0,t),e.slice(t)]}return[e.slice(0,t),e.slice(t)]},fh=(e,{splitOffset:t}={})=>{if(typeof t!=`number`||t<=0||t>=e.length){let t=Math.ceil(e.length/2);return[e.slice(0,t),e.slice(t)]}let n=e.length-t;return[e.slice(0,n),e.slice(n)]},ph=(e,{splitOffset:t}={})=>{if(typeof t!=`number`||t<=0||t>=e.length){let t=Math.ceil(e.length/2);return[e.slice(0,t),e.slice(t)]}let n=t;return[e.slice(0,n),e.slice(n)]},mh=/[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc\u{10800}-\u{10fff}\u{1e800}-\u{1efff}]/u,hh=e=>e!==void 0&&/\p{L}/u.test(e)&&mh.test(e),gh=(e,t)=>{let n=t-1;for(;n>=0&&!/\p{L}/u.test(e[n]);)n--;let r=t;for(;r<e.length&&!/[\p{L}\p{N}]/u.test(e[r]);)r++;return hh(e[n])&&r<e.length&&(hh(e[r])||/\p{N}/u.test(e[r]))};function _h({children:e,marker:t,variant:n=`default`}){"use no memo";return Y(`div`,{"aria-hidden":!0,"data-truncate-marker-cell":!0,children:Y(`div`,{"data-truncate-marker":!0,children:typeof t==`function`?t({children:e}):n===`fade`?Y(`span`,{"data-truncate-fade":!0}):t})})}function eg(e){"use no memo";let{mode:t,children:n,dir:r}=e;return Y(`div`,{children:[Y(`div`,{"data-truncate-content":`visible`,dir:r,children:t===`fruncate`?Y(`span`,{children:n}):n}),Y(`div`,{"data-truncate-content":`overflow`,dir:r,"aria-hidden":!0,children:t===`fruncate`?Y(`span`,{children:n}):n})]})}function tg({children:e,mode:t=`truncate`,marker:n=`…`,variant:r=`default`,contentDir:i,...a}){"use no memo";let o=Y(eg,{mode:t,dir:i,children:e},`content`),s=Y(_h,{marker:n,mode:t,variant:r},`marker`),c=Y(`div`,{"data-truncate-fill":!0},`fill`);return Y(`div`,{"data-truncate-container":t,"data-truncate-variant":r,...a,children:Y(`div`,{"data-truncate-grid":!0,children:t===`truncate`?[o,s]:[s,o,c]})})}function ng({children:e,...t}){"use no memo";return Y(tg,{mode:`truncate`,...t,children:e})}function rg({children:e,...t}){"use no memo";return Y(tg,{mode:`fruncate`,...t,children:e})}function ig({children:e,contents:t,priority:n=`end`,split:r=`center`,minimumLength:i=12,className:a,style:o,...s}){"use no memo";let c=null,l=null;if(Array.isArray(t)){if(t.length!==2)return console.error(`MiddleTruncate: contents must be an array of two items`),null;c=Y(ng,{...s,children:t[0]}),l=Y(rg,{...s,children:t[1]})}else{if(typeof e!=`string`)return console.error(`MiddleTruncate: children must be a string`),null;if(e.length===0)return Y(`div`,{className:a,style:o});if(e.length<i)return Y(n===`end`?rg:ng,{...s,className:a,style:o,children:e});let t=null,u=null,d=null;if(typeof r==`string`)r===`center`?t=ch:r===`extension`?t=lh:r===`leaf-path`&&(t=uh);else if(typeof r==`number`)t=dh,u=r;else if(Array.isArray(r)){let[e,n]=r;d=n,e===`last`?t=fh:e===`first`&&(t=ph)}else typeof r==`function`&&(t=r);t??=ch;let[f,p]=t(e,{priority:n,variant:s.variant,splitIndex:typeof u==`number`?u:void 0,splitOffset:typeof d==`number`?d:void 0});if(gh(e,f.length))return Y(ng,{...s,className:a,style:o,contentDir:`auto`,children:e});let m=f.length>=p.length,h=n===`equal`&&!m,g=n===`equal`&&m,_={},v={};h&&(_.marker=``),g&&(v.marker=``),c=Y(ng,{...s,..._,children:f}),l=Y(rg,{...s,...v,children:p})}return Y(`div`,{"data-truncate-group-container":`middle`,className:a,style:o,children:[Y(`div`,{"data-truncate-segment-priority":n===`start`||n===`equal`?`1`:`2`,children:c}),Y(`div`,{"data-truncate-segment-priority":n===`end`||n===`equal`?`1`:`2`,children:l})]})}var ag={endIndex:-1,startIndex:-1};function og(e,t){return e<0||t<e?ag:{endIndex:t,startIndex:e}}function sg(e){return e.startIndex<0||e.endIndex<e.startIndex}function cg(e,t,n){if(t<=0)return-1;let r=t*n;return e<=0?0:e>=r?t:Math.floor(e/n)}function lg(e){let t=new Map;return e.forEach((e,n)=>{if(e.kind!==`directory`||!e.isExpanded)return;let r=e.ancestorPaths.length,i=t.get(r);i==null?t.set(r,[n]):i.push(n)}),t}function ug(e,t){let n=0,r=e.length-1,i=-1;for(;n<=r;){let a=Math.floor((n+r)/2),o=e[a];if(o==null)break;o<=t?(i=a,n=a+1):r=a-1}return i}function dg(e){let t=new Map,n=[];for(let r=0;r<e.length;r+=1){let i=e[r];if(i==null)continue;let a=i.kind===`directory`&&i.isExpanded?[...i.ancestorPaths,i.path]:i.ancestorPaths,o=0;for(;o<n.length&&o<a.length&&n[o]===a[o];)o+=1;for(let e=n.length-1;e>=o;--e){let i=n[e];i!=null&&t.set(i,r-1)}n.length=o;for(let e=o;e<a.length;e+=1){let t=a[e];t!=null&&n.push(t)}}let r=e.length-1;for(let e of n)t.set(e,r);return t}function fg(e,t,n){if(e.length===0||t<=0)return[];let r=dg(e),i=lg(e),a=[];for(let r=0;r<e.length;r+=1){let o=i.get(r);if(o==null||o.length===0)break;let s=t+r*n,c=ug(o,Math.min(e.length-1,Math.floor(s/n))),l=null;for(;c>=0;){let t=o[c],n=t==null?null:e[t]??null;if(n!=null&&(r===0||n.ancestorPaths[r-1]===a[r-1]?.path)){l=n;break}--c}if(l==null)break;a.push(l)}return a.map((i,a)=>{let o=a*n,s=(r.get(i.path)??e.length-1)+1;if(s>=e.length)return{row:i,top:o};let c=s*n-t;return{row:i,top:Math.min(o,c-n)}}).filter(e=>e.top+n>0)}function pg(e,t){let n=t.totalRowCount??e.length,r=n*t.itemHeight,i=Math.max(0,t.viewportHeight),a=Math.max(0,Math.floor(t.overscan)),o=Math.max(0,r-i),s=function(e,t,n){return Math.min(Math.max(e,t),n)}(t.scrollTop,0,o),c=t.stickyRows??fg(e,s,t.itemHeight),l=c.reduce((e,n)=>Math.max(e,n.top+t.itemHeight),0),u=Math.min(r,s+l),d=Math.max(0,i-l),f=Math.max(0,r-u),p=cg(s,n,t.itemHeight),m=cg(u,n,t.itemHeight),h=l<=0||p<0||p>=n?-1:p,g=h===-1?-1:Math.min(n-1,m-1),_=h===-1||g<h?0:g-h+1,v=d<=0||m>=n?ag:og(m,function(e,t,n){return t<=0||e<=0?-1:e>=t*n?t-1:Math.ceil(e/n)-1}(u+d,n,t.itemHeight)),y=g+1,b=sg(v)?ag:og(Math.max(y,v.startIndex-a),Math.min(n-1,v.endIndex+a)),x=function(e,t){return sg(e)?0:(e.endIndex-e.startIndex+1)*t}(b,t.itemHeight);return{occlusion:{firstOccludedIndex:h,lastOccludedIndex:g,occludedCount:_},physical:{itemHeight:t.itemHeight,maxScrollTop:o,overscan:a,scrollTop:s,totalHeight:r,totalRowCount:n,viewportHeight:i},projected:{contentHeight:f,paneHeight:d,paneTop:u},sticky:{height:l,rows:c},visible:v,window:{endIndex:b.endIndex,height:x,offsetTop:sg(b)?0:b.startIndex*t.itemHeight,startIndex:b.startIndex}}}var mg={added:`A`,deleted:`D`,ignored:null,modified:`M`,renamed:`R`,untracked:`U`};function hg(e){let{currentScrollTop:t,focusedIndex:n,itemHeight:r,topInset:i=0,viewportHeight:a}=e;if(n<0)return null;let o=Math.max(0,i),s=n*r,c=s+r;if(s<t+o){let e=Math.max(0,s-o);return e===t?null:e}if(c>t+a){let e=c-a;return e===t?null:e}return null}function gg(e){let{currentScrollTop:t,focusedIndex:n,itemHeight:r,offset:i,topInset:a=0,totalHeight:o,viewportHeight:s}=e;if(i===`nearest`)return hg({currentScrollTop:t,focusedIndex:n,itemHeight:r,topInset:a,viewportHeight:s});if(n<0)return null;let c=Math.max(0,a),l=n*r,u=Math.max(0,s-c),d=i===`center`?c+Math.max(0,(u-r)/2):c,f=Math.max(0,o-s),p=Math.max(0,Math.min(l-d,f));return p===t?null:p}function _g(e){let{currentScrollTop:t,focusedIndex:n,itemHeight:r,targetViewportOffset:i,totalHeight:a,viewportHeight:o}=e;if(n<0)return null;let s=Math.max(0,i),c=n*r,l=c+r,u=t+s,d=t+o;if(c>=u&&l<=d)return null;let f=Math.max(0,a-o),p=Math.max(0,Math.min(c-s,f));return p===t?null:p}function e_(e){if(e==null||!e.isConnected||e===document.body||e===document.documentElement)return!1;e.focus({preventScroll:!0});let t=e.getRootNode();return t instanceof ShadowRoot?t.activeElement===e:document.activeElement===e}function t_(e){let t=e.getRootNode();if(t instanceof ShadowRoot){let e=t.activeElement;return e instanceof HTMLElement?e:null}let n=document.activeElement;return n instanceof HTMLElement&&e.contains(n)?n:null}function n_(e,t){if(e==null)return t;let n=e.getBoundingClientRect().height;return n>0?n:e.clientHeight>0?e.clientHeight:t}function r_(e,t){return e!=null&&e>0?e:t}function i_(e,t,n,r,i=0){let a=hg({currentScrollTop:e.scrollTop,focusedIndex:t,itemHeight:n,topInset:i,viewportHeight:r});return a!=null&&(e.scrollTop=a,!0)}function a_(e,t,n,r,i,a,o=0){let s=gg({currentScrollTop:e.scrollTop,focusedIndex:t,itemHeight:n,offset:a,topInset:o,totalHeight:i,viewportHeight:r});return s!=null&&(e.scrollTop=s,!0)}function o_(e,t,n,r,i,a){let o=_g({currentScrollTop:e.scrollTop,focusedIndex:t,itemHeight:n,targetViewportOffset:a,totalHeight:i,viewportHeight:r});return o!=null&&(e.scrollTop=o,!0)}function s_(e,t,n,r){return n.end<n.start?null:e<n.start?-t:e>n.end?r:null}function c_({ariaLabel:e,isFlattened:t=!1,ref:n,value:r,onBlur:i,onInput:a}){return Y(`input`,{ref:n,"data-item-rename-input":!0,...t?{"data-item-flattened-rename-input":!0}:{},"aria-label":e,value:r,onBlur:i,onInput:a,onClick:e=>e.stopPropagation(),onMouseDown:e=>e.stopPropagation(),onPointerDown:e=>e.stopPropagation()})}function l_(e){let{row:t,mode:n,targetPath:r,ariaLabel:i,domId:a,isParked:o,itemHeight:s,features:c,state:l,extraStyle:u}=e,d=n===`sticky`,f=t.ancestorPaths.at(-1)??``,p={};return l.isFocusRinged&&(p[`data-item-focused`]=!0),t.isSelected&&(p[`data-item-selected`]=!0),l.isContextHovered&&(p[`data-item-context-hover`]=`true`),l.isDragTarget&&(p[`data-item-drag-target`]=!0),l.isDragging&&(p[`data-item-dragging`]=!0),l.effectiveGitStatus!=null&&(p[`data-item-git-status`]=l.effectiveGitStatus),l.containsGitChange&&(p[`data-item-contains-git-change`]=`true`),{"aria-expanded":!d&&t.kind===`directory`?t.isExpanded:void 0,"aria-haspopup":c.contextMenuEnabled?`menu`:void 0,"aria-label":i,"aria-level":d?void 0:t.level+1,"aria-posinset":d?void 0:t.posInSet+1,"aria-selected":d?void 0:t.isSelected?`true`:`false`,"aria-setsize":d?void 0:t.setSize,"data-file-tree-sticky-path":d?r:void 0,"data-file-tree-sticky-row":d?`true`:void 0,"data-item-context-menu-button-visibility":c.actionLaneEnabled?c.contextMenuButtonVisibility:void 0,"data-item-context-menu-trigger-mode":c.contextMenuEnabled?c.contextMenuTriggerMode:void 0,"data-item-has-context-menu-action-lane":c.actionLaneEnabled?`true`:void 0,"data-item-has-git-lane":c.gitLaneActive?`true`:void 0,"data-item-parent-path":f.length>0?f:void 0,"data-item-parked":o?`true`:void 0,"data-item-path":r,"data-item-type":t.kind===`directory`?`folder`:`file`,"data-type":`item`,id:d?void 0:a,role:d?void 0:`treeitem`,style:{minHeight:`${s}px`,...u},tabIndex:!d&&t.isFocused?0:-1,...p}}var u_,X,d_,f_,p_=Object.is,m_=0,h_=[],Z=J,g_=Z.__b,__=Z.__r,e1=Z.diffed,t1=Z.__c,n1=Z.unmount,r1=Z.__;function i1(e,t){Z.__h&&Z.__h(X,e,m_||t),m_=0;var n=X.__H||(X.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function a1(e){return m_=1,o1(g1,e)}function o1(e,t,n){var r=i1(u_++,2);if(r.t=e,!r.__c&&(r.__=[n?n(t):g1(void 0,t),function(e){var t=r.__N?r.__N[0]:r.__[0],n=r.t(t,e);p_(t,n)||(r.__N=[n,r.__[1]],r.__c.setState({}))}],r.__c=X,!X.__f)){var i=function(e,t,n){if(!r.__c.__H)return!0;var i=r.__c.__H.__.filter(function(e){return!!e.__c});if(i.every(function(e){return!e.__N}))return!a||a.call(this,e,t,n);var o=r.__c.props!==e;return i.forEach(function(e){if(e.__N){var t=e.__[0];e.__=e.__N,e.__N=void 0,p_(t,e.__[0])||(o=!0)}}),a&&a.call(this,e,t,n)||o};X.__f=!0;var a=X.shouldComponentUpdate,o=X.componentWillUpdate;X.componentWillUpdate=function(e,t,n){if(4&this.__g){var r=a;a=void 0,i(e,t,n),a=r}o&&o.call(this,e,t,n)},X.shouldComponentUpdate=i}return r.__N||r.__}function s1(e,t){var n=i1(u_++,3);!Z.__s&&h1(n.__H,t)&&(n.__=e,n.u=t,X.__H.__h.push(n))}function c1(e,t){var n=i1(u_++,4);!Z.__s&&h1(n.__H,t)&&(n.__=e,n.u=t,X.__h.push(n))}function Q(e){return m_=5,l1(function(){return{current:e}},[])}function l1(e,t){var n=i1(u_++,7);return h1(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function $(e,t){return m_=8,l1(function(){return e},t)}function u1(){for(var e;e=h_.shift();)if(e.__P&&e.__H)try{e.__H.__h.forEach(p1),e.__H.__h.forEach(m1),e.__H.__h=[]}catch(t){e.__H.__h=[],Z.__e(t,e.__v)}}Z.__b=function(e){X=null,g_&&g_(e)},Z.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),r1&&r1(e,t)},Z.__r=function(e){__&&__(e),u_=0;var t=(X=e.__c).__H;t&&(d_===X?(t.__h=[],X.__h=[],t.__.forEach(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})):(t.__h.forEach(p1),t.__h.forEach(m1),t.__h=[],u_=0)),d_=X},Z.diffed=function(e){e1&&e1(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(h_.push(t)!==1&&f_===Z.requestAnimationFrame||((f_=Z.requestAnimationFrame)||f1)(u1)),t.__H.__.forEach(function(e){e.u&&(e.__H=e.u),e.u=void 0})),d_=X=null},Z.__c=function(e,t){t.some(function(e){try{e.__h.forEach(p1),e.__h=e.__h.filter(function(e){return!e.__||m1(e)})}catch(n){t.some(function(e){e.__h&&=[]}),t=[],Z.__e(n,e.__v)}}),t1&&t1(e,t)},Z.unmount=function(e){n1&&n1(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.forEach(function(e){try{p1(e)}catch(e){t=e}}),n.__H=void 0,t&&Z.__e(t,n.__v))};var d1=typeof requestAnimationFrame==`function`;function f1(e){var t,n=function(){clearTimeout(r),d1&&cancelAnimationFrame(t),setTimeout(e)},r=setTimeout(n,35);d1&&(t=requestAnimationFrame(n))}function p1(e){var t=X,n=e.__c;typeof n==`function`&&(e.__c=void 0,n()),X=t}function m1(e){var t=X;e.__c=e.__(),X=t}function h1(e,t){return!e||e.length!==t.length||t.some(function(t,n){return!p_(t,e[n])})}function g1(e,t){return typeof t==`function`?t(e):t}function _1(e,t=null,n=null){"use no memo";let r=e.flattenedSegments;return r==null||r.length===0?t??e.name:Y(`span`,{"data-item-flattened-subitems":!0,children:r.map((e,i)=>{let a=i===r.length-1;return Y(mp,{children:[Y(`span`,{"data-item-flattened-subitem":e.path,"data-item-flattened-subitem-drag-target":n===e.path?`true`:void 0,children:a&&t!=null?t:Y(ng,{children:e.name})}),i<r.length-1?` / `:``]},e.path)})})}function e0(e){return e.isFlattened?e.flattenedSegments?.findLast(e=>e.isTerminal)?.path??e.path:e.path}function t0(e){let t=e.flattenedSegments;return t==null||t.length===0?e.name:t.map(e=>e.name).join(` / `)}function n0(e,t,n,r){return e.map((e,i)=>{let a=i*n,o=e.subtreeEndIndex+1;if(o>=r)return{row:e.row,top:a};let s=o*n-t;return{row:e.row,top:Math.min(a,s-n)}}).filter(e=>e.top+n>0)}function r0({controller:e,itemHeight:t,overscan:n,scrollTop:r,stickyFolders:i,viewportHeight:a}){let o=e.getVisibleCount(),s=i&&o>0?e.getStickyRowCandidates(r,t):[],c=s==null&&i&&o>0?e.getVisibleRows(0,o-1):[],l=pg(c,{itemHeight:t,overscan:n,scrollTop:r,stickyRows:s==null?void 0:n0(s,r,t,o),totalRowCount:o,viewportHeight:a}),u=i&&r<=0&&o>0?e.getStickyRowCandidates(1,t):[],d=u!=null&&r<=0?n0(u,1,t,o):i&&r<=0&&c.length>0?fg(c,1,t):l.sticky.rows;return{overlayHeight:d.reduce((e,n)=>Math.max(e,n.top+t),0),overlayRows:d,snapshot:l,visibleRows:c}}var i0=400,a0=40,o0=18;function s0(e,t,n){let r=Array.from(e.querySelectorAll(`[data-type="item"], [data-item-flattened-subitem]`));for(let e=r.length-1;e>=0;e--){let i=r[e],a=i.getBoundingClientRect();if(t>=a.left&&t<=a.right&&n>=a.top&&n<=a.bottom)return i}return null}function c0(e){let t=e?.closest?.(`[data-type="item"]`);if(!(t instanceof HTMLElement))return null;let n=t.dataset.itemPath??null;if(n==null)return null;let r=e?.closest?.(`[data-item-flattened-subitem]`),i=r instanceof HTMLElement?r.getAttribute(`data-item-flattened-subitem`)??null:null;if(i!=null&&i.endsWith(`/`))return{directoryPath:i,flattenedSegmentPath:i,hoveredPath:n,kind:`directory`};if(t.dataset.itemType===`folder`)return{directoryPath:n,flattenedSegmentPath:null,hoveredPath:n,kind:`directory`};let a=t.dataset.itemParentPath??null;return a==null||a.length===0?{directoryPath:null,flattenedSegmentPath:null,hoveredPath:n,kind:`root`}:{directoryPath:a,flattenedSegmentPath:null,hoveredPath:n,kind:`directory`}}function l0(e){let t=e.cloneNode(!0);return t.removeAttribute(`id`),t.dataset.fileTreeDragPreview=`true`,t.setAttribute(`aria-hidden`,`true`),t.tabIndex=-1,Object.assign(t.style,{boxShadow:`0 4px 12px rgba(0, 0, 0, 0.15)`,left:`0px`,margin:`0`,pointerEvents:`none`,position:`fixed`,top:`0px`,willChange:`transform`,zIndex:`10000`}),t}function u0(e,t){let n=e-t.top;if(n<a0)return-Math.ceil((a0-Math.max(0,n))/a0*o0);let r=t.bottom-e;return r<a0?Math.ceil((a0-Math.max(0,r))/a0*o0):0}function d0(e,t,n){if(e!=null){let t=mg[e];return t==null?null:{text:t,title:n.gitStatusTitles[e]}}return t?{icon:{name:`file-tree-icon-dot`,width:6,height:6},title:n.containsGitStatusTitle}:null}function f0(e,t,n){if(t==null||t.size===0)return null;let r=[];for(let i=e.length-1;i>=0;--i){let a=e[i],o=n.get(a);if(o!=null){for(let e of r)n.set(e,o);return o?`ignored`:null}if(t.has(a)){n.set(a,!0);for(let e of r)n.set(e,!0);return`ignored`}r.push(a)}for(let e of r)n.set(e,!1);return null}function p0(e){return e!=null&&`toggle`in e}function m0(e){return e.code===`Space`||e.key===` `||e.key===`Spacebar`}function h0(e){return e.shiftKey&&e.key===`F10`||e.key===`ContextMenu`}function g0(e,t){return t&&h0(e)||(e.ctrlKey||e.metaKey)&&m0(e)?!0:e.key===`ArrowDown`||e.key===`ArrowLeft`||e.key===`ArrowRight`||e.key===`ArrowUp`}var _0=new Set([`ArrowDown`,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`End`,`Home`,`PageDown`,`PageUp`]);function ev(e){for(let t of e.composedPath())if(t instanceof HTMLElement&&(t.dataset.fileTreeContextMenuRoot===`true`||t.dataset.type===`context-menu-anchor`||t.dataset.type===`context-menu-trigger`||t.getAttribute(`slot`)===`context-menu`))return!0;return!1}function tv(e,t){if(e==null)return t.offsetTop;let n=t.getBoundingClientRect(),r=e.getBoundingClientRect();return n.top-r.top}function nv(e,t,n){n==null?e.delete(t):e.set(t,n)}function rv(e,t,n){if(e==null)return null;let r=t.get(e)??null;if(r!=null)return r;let i=n.get(e)??null;return i?.dataset.itemParked===`true`?null:i}function iv(e){if(e==null)return[];let t=[];for(let n of e.querySelectorAll(`button[data-file-tree-sticky-row="true"]`)){if(!(n instanceof HTMLElement))continue;let e=n.dataset.fileTreeStickyPath;e!=null&&t.push(e)}return t}function av(e,t){if(e==null||t==null)return null;for(let n of e.querySelectorAll(`button[data-item-focused="true"][data-item-parked="true"]`))if(n instanceof HTMLElement&&n.dataset.itemPath===t)return n;return null}function ov(e,t,n,r,i,a,o){let s=Math.max(0,a-i),c=t?.getBoundingClientRect()??null,l=c==null||n==null?null:n.getBoundingClientRect().top-c.top,u=av(e,r),d=c==null||u==null?null:u.getBoundingClientRect().top-c.top;return Math.max(0,Math.min(d??Math.max(l??0,s),Math.max(0,o-i)))}function sv(e,t){return{kind:e.kind,name:t0(e),path:t}}function cv(e,t,n){if(e!=null)return`${e}__focused-item-${encodeURIComponent(t)}${n?`__parked`:``}`}function lv(e){return e===`file-tree-icon-chevron`||e===`file-tree-icon-dot`||e===`file-tree-icon-file`||e===`file-tree-icon-lock`}function uv(e,t){if(e==null)return null;if(`text`in e)return e.parts==null?Y(`span`,{title:e.title,children:e.text}):Y(`span`,{title:e.title,children:e.parts.map((e,t)=>Y(`span`,{style:{color:e.color},children:e.text},t))});let n=typeof e.icon==`string`?lv(e.icon)?t(e.icon):{name:e.icon}:lv(e.icon.name)?(()=>{let n=t(e.icon.name),{name:r,...i}=e.icon;return{...n,...i}})():e.icon;return Y(`span`,{title:e.title,children:Y(ih,{...n})})}function dv(e){e!=null&&e_(e.querySelector(`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)??e)}function fv(e,t,{actionLaneEnabled:n=!1,customDecoration:r=null,decorationLaneEnabled:i=!1,dragTargetFlattenedSegmentPath:a=null,gitDecoration:o=null,gitLaneActive:s=!1,renameInput:c=null,showDecorativeActionAffordance:l=!1}={}){let u=e0(e);return Y(mp,{children:[e.depth>0?Y(`div`,{"data-item-section":`spacing`,children:Array.from({length:e.depth}).map((t,n)=>Y(`div`,{"data-item-section":`spacing-item`,"data-ancestor-path":e.ancestorPaths[n]},n))}):null,Y(`div`,{"data-item-section":`icon`,children:e.kind===`directory`?Y(ih,{...t(`file-tree-icon-chevron`)}):Y(ih,{...t(`file-tree-icon-file`,u)})}),Y(`div`,{"data-item-section":`content`,children:e.isFlattened?_1(e,c,a):c??Y(ig,{minimumLength:5,split:`extension`,children:e.name})}),i?Y(`div`,{"data-item-section":`decoration`,children:r==null?null:uv(r,t)}):null,s?Y(`div`,{"data-item-section":`git`,children:uv(o,t)}):null,n?Y(`div`,{"data-item-section":`action`,children:l?Y(`span`,{"aria-hidden":`true`,"data-item-action-affordance":`decorative`,children:Y(ih,{...t(`file-tree-icon-ellipsis`)})}):null}):null]})}function pv(e,t,n,r={}){let{controller:i,renameView:a,visualFocusPath:o,contextHoverPath:s,draggedPathSet:c,dragTarget:l,dragAndDropEnabled:u,shouldSuppressContextMenu:d,handleRowDragStart:f,handleRowDragEnd:p,handleRowTouchStart:m,instanceId:h,itemHeight:g,gitStatusByPath:_,ignoredGitDirectories:v,ignoredInheritanceCache:y,directoriesWithGitChanges:b,gitLaneActive:x,labels:S,contextMenuEnabled:C,contextMenuTriggerMode:ee,contextMenuButtonTriggerEnabled:te,contextMenuButtonVisibility:w,contextMenuRightClickEnabled:T,registerRenameInput:E,registerButton:D,resolveIcon:ne,renderDecorationForRow:re,openContextMenuForRow:O,onRowClick:ie,onKeyDown:ae}=e,k=e0(t),{isParked:oe=!1,mode:se=`flow`,style:ce}=r,A=se===`sticky`,le=_?.get(k)??null??f0(t.ancestorPaths,v,y),ue=t.kind===`directory`&&(b?.has(k)??!1),de=re(t,k),fe=d0(le,ue,S),pe=C&&te,me=de!=null||x||pe,he=pe&&w===`always`,ge=a.getPath()===k,_e=ge?a.getValue():``,et=A||!ge?null:Y(c_,{ref:E,ariaLabel:S.renameItem(t0(t)),isFlattened:t.isFlattened,value:_e,onBlur:()=>{a.commit()},onInput:e=>{a.setValue(e.currentTarget.value)}}),tt=fv(t,ne,{actionLaneEnabled:pe,customDecoration:de,decorationLaneEnabled:me,dragTargetFlattenedSegmentPath:l?.flattenedSegmentPath??null,gitDecoration:fe,gitLaneActive:x,renameInput:et,showDecorativeActionAffordance:he}),j={...l_({ariaLabel:t0(t),domId:t.isFocused?cv(h,k,oe):void 0,extraStyle:ce,features:{actionLaneEnabled:pe,contextMenuButtonVisibility:pe?w:null,contextMenuEnabled:C,contextMenuTriggerMode:C?ee:null,gitLaneActive:x},isParked:oe,itemHeight:g,mode:se,row:t,state:{containsGitChange:ue,effectiveGitStatus:le,isContextHovered:s===k,isDragTarget:l?.kind===`directory`&&l.directoryPath===k,isDragging:c?.has(k)===!0,isFocusRinged:t.isFocused&&o===k},targetPath:k}),key:n,onContextMenu:C||u?e=>{d()?e.preventDefault():C&&(e.preventDefault(),T&&(i.focusMountedPathFromInput(k),O(t,k,{anchorRect:function(e,t){return{bottom:t,height:0,left:e,right:e,top:t,width:0,x:e,y:t}}(e.clientX,e.clientY),source:`right-click`})))}:void 0,onFocus:A?void 0:()=>{i.focusMountedPathFromInput(k)},onKeyDown:A?void 0:ae,ref:e=>{D(k,e)}};return!A&&ge?Y(`div`,{...j,children:tt}):Y(`button`,{...j,type:`button`,draggable:u&&!oe,onDragEnd:u&&!oe?p:void 0,onDragStart:u&&!oe?e=>{f(e,t,k)}:void 0,onMouseDown:e=>{(A||i.isSearchOpen())&&e.preventDefault()},onTouchStart:u&&!oe?e=>{m(e,t,k)}:void 0,onClick:e=>{ie(e,t,k,se)},children:tt})}function mv(e,t,n){return t.end<t.start?[]:e.controller.getVisibleRows(t.start,t.end).filter(e=>!n.has(e0(e))).map((n,r)=>pv(e,n,t.start+r))}function hv({composition:e,controller:t,gitStatusByPath:n,ignoredGitDirectories:r,directoriesWithGitChanges:i,icons:a,instanceId:o,itemHeight:s=ul,labels:c=ne,overscan:l=10,renamingEnabled:u=!1,renderRowDecoration:f,searchBlurBehavior:p=`close`,searchEnabled:m=!1,searchFakeFocus:h=!1,slotHost:g,stickyFolders:_=!1,initialViewportHeight:v=420}){"use no memo";var y;let b=Q(null),x=Q(null),S=Q(!1),C=Q(null),ee=Q(null),E=Q(null),D=Q(null),re=Q(null),O=Q(new Map),ie=Q(new Map),ae=Q(()=>{}),k=Q(null),oe=Q(0),se=Q(!1),ce=Q(null);ce.current!==t&&(se.current=!1,ce.current=t);let A=Q(!1),le=Q(null),ue=Q(null),de=Q(!1),fe=Q(null),pe=Q(null),me=Q(null),he=Q(null),ge=Q(null),_e=Q(null),et=Q(null),tt=Q(null),j=Q(!1),nt=Q(null),rt=Q(null),M=Q(null),it=Q(null),N=l1(()=>new Map,[]),[,at]=a1(0),ot=Q(!1),[st,P]=a1(null),[ct,lt]=a1(null),[ut,dt]=a1(null),[ft,pt]=a1(null),[mt,ht]=a1(0),[F,gt]=a1(null),_t=Q(F);_t.current=F;let en=Q(0),tn=$((e,t)=>{let n=_t.current;return n!=null&&n.path===e&&n.source===t?n.token:(en.current+=1,en.current)},[]),nn=Q(null),rn=Q(null),an=Q(null),on=Q(null),sn=Q(null),cn=Q(!1),ln=()=>{rn.current=null,an.current=null,on.current=null},un=(e,t)=>{rn.current=e,an.current=null,on.current=t==null?null:{path:e,scrollTop:t}},dn=(e,t)=>{rn.current=null,an.current={path:e,viewportOffset:t},on.current=null},fn=Q(p===`retain`&&t.isSearchOpen()),[pn,mn]=a1(h);s1(()=>{h||mn(!1)},[h]);let hn=Q(!1),gn=$(()=>{hn.current=!0,mn(e=>e&&!1)},[]),[_n,er]=a1(()=>r0({controller:t,itemHeight:s,overscan:l,scrollTop:0,stickyFolders:_,viewportHeight:v})),[tr,nr]=a1(!1);s1(()=>{nr(!0)},[]);let I=e?.contextMenu?.enabled===!0||e?.contextMenu?.render!=null||e?.contextMenu?.onOpen!=null||e?.contextMenu?.onClose!=null,rr=e?.contextMenu?.triggerMode??(I?`right-click`:`both`),ir=rr===`both`||rr===`button`,ar=e?.contextMenu?.buttonVisibility??`when-needed`,or=rr===`both`||rr===`right-click`;c1(()=>{let e=E.current;if(e==null)return;let t=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail?.path??null;sn.current=t,lt(t),pt(t==null?null:`pointer`)},n=e=>{if(!(e instanceof CustomEvent))return;let t=e.detail;cn.current=t?.disabled===!0};return e.addEventListener(`file-tree-debug-set-context-menu-trigger`,t),e.addEventListener(`file-tree-debug-set-scroll-suppression`,n),()=>{e.removeEventListener(`file-tree-debug-set-context-menu-trigger`,t),e.removeEventListener(`file-tree-debug-set-scroll-suppression`,n)}},[]);let sr=$((e,t)=>{nv(O.current,e,t)},[]),cr=$((e,t)=>{nv(ie.current,e,t)},[]),L=$(e=>{ee.current=e},[]),lr=$(e=>rv(e,ie.current,O.current),[]),ur=n!=null||r!=null||i!=null,{resolveIcon:dr}=l1(()=>d(a),[a]),fr=t[md](),pr=fr.getPath(),mr=pr!=null,hr=t.isSearchOpen(),gr=t.getSearchValue(),R=t.getFocusedPath(),z=t.getFocusedIndex(),_r=t.getScrollRequest(),ei=t.isDragAndDropEnabled(),ti=t.getDragSession(),ni=l1(()=>ti==null?null:new Set(ti.draggedPaths),[ti]),ri=ti?.target??null,ii=ti?.primaryPath??null,B=o==null?void 0:`${o}__tree`,{overlayHeight:ai,overlayRows:oi,snapshot:V,visibleRows:si}=_n,H=V.physical.viewportHeight,ci=l1(()=>({end:V.window.endIndex,start:V.window.startIndex}),[V.window.endIndex,V.window.startIndex]),li=oi,ui=V.sticky.rows,di=V.physical.totalHeight,fi=V.sticky.height,pi=l1(()=>new Set(ui.map(e=>e0(e.row))),[ui]),mi=z>=0&&z>=ci.start&&z<=ci.end,hi=$((e,t)=>f?.({item:sv(e,t),row:e})??null,[f]),gi=$(e=>e_(e==null?null:O.current.get(e)??null)?!0:e_(E.current),[]),_i=$(e=>{let n=t.focusNearestPath(e);gi(n)},[t,gi]),ea=Q(_i);ea.current=_i;let ta=Q(!0),na=Q(()=>{}),U=$((t=!0,n)=>{let r=_t.current;r!=null&&(n==null||n===r.token)&&(ta.current=ta.current&&t,gt(null),e?.contextMenu?.onClose?.(),ta.current&&_i(r.path))},[e?.contextMenu,_i]);na.current=U;let ra=$(e=>{let t=e==null?null:tv(E.current,e);dt(e=>e===t?e:t)},[]),ia=$((e,n,r)=>{let i=t.getItem(n);if(i==null)return;let a=lr(n);if(a?.dataset.fileTreeStickyRow===`true`){let e=D.current;un(n,e?.scrollTop??null),A.current=!0,P(e=>e===n?e:n)}i.focus(),ra(a),ta.current=!0;let o=r?.source??`keyboard`;gt({anchorRect:r?.anchorRect??null,item:sv(e,n),path:n,source:o,token:tn(n,o)})},[t,lr,tn,ra]),aa=$(e=>{if(u){if(t.isSearchOpen()){let e=D.current,t=n_(e,H);fe.current=z<0||e==null?null:Math.max(0,Math.min(z*s-e.scrollTop,Math.max(0,t-s))),de.current=!0}t.startRenaming(e)!==!1&&(pt(`focus`),at(e=>e+1))}},[t,z,s,u,H]),W=$((e,{restoreTreeFocus:n=!0,targetOffset:r=`live-overlay`}={})=>{let i=D.current;if(i==null)return!1;t.focusPath(e);let a=t.getFocusedIndex();if(a<0)return!1;let o=t.getVisibleRows(a,a)[0]??null;if(o==null)return!1;let c=n_(i,H),u=t.getVisibleCount()*s,d=r===`sticky-parents`?o.ancestorPaths.length*s:r0({controller:t,itemHeight:s,overscan:l,scrollTop:i.scrollTop,stickyFolders:_,viewportHeight:c}).snapshot.sticky.height;return A.current=!0,o_(i,a,s,c,u,d),ae.current(),nn.current=n?e:null,!0},[t,s,l,H,_]),oa=()=>S.current===!0||it.current!=null||j.current===!0,G=e=>typeof window.requestAnimationFrame==`function`?window.requestAnimationFrame(()=>{e()}):window.setTimeout(e,16),K=e=>{e!=null&&(typeof window.cancelAnimationFrame==`function`?window.cancelAnimationFrame(e):window.clearTimeout(e))},sa=()=>{he.current!=null&&(clearTimeout(he.current),he.current=null),me.current=null},ca=()=>{_e.current?.remove(),_e.current=null},la=()=>{K(pe.current),pe.current=null,ge.current=null},ua=e=>{let t=E.current?.getRootNode();t instanceof ShadowRoot?t.append(e):document.body.append(e)},da=()=>{tt.current?.(),tt.current=null,it.current!=null&&(clearTimeout(it.current),it.current=null),j.current=!1,nt.current=null,M.current=null,rt.current!=null&&(rt.current.setAttribute(`draggable`,`true`),rt.current.style.removeProperty(`touch-action`),rt.current=null),ca(),sa(),la(),et.current=null},fa=(e,n)=>{let r=E.current?.getRootNode(),i=c0(function(e,t,n){let r=e,i=document.elementFromPoint?.bind(document)??null,a=r.elementFromPoint?.(t,n)??i?.(t,n)??null;return e instanceof ShadowRoot&&(a==null||!e.contains(a))?s0(e,t,n):a instanceof HTMLElement?a:null}(r instanceof ShadowRoot?r:document,e,n));return t.setDragTarget(i),t.getDragSession()?.target??null},pa=e=>{let n=t.getDragAndDropConfig()?.openOnDropDelay??800;if(e==null||e.kind!==`directory`||e.directoryPath==null||n<=0){sa();return}let r=t.getItem(e.directoryPath),i=p0(r)?r:null;if(i==null||i.isExpanded()){sa();return}let a=`${e.directoryPath}::${e.flattenedSegmentPath??``}`;me.current!==a&&(sa(),me.current=a,he.current=setTimeout(()=>{let n=t.getDragSession()?.target;n?.kind===`directory`&&n.directoryPath===e.directoryPath&&n.flattenedSegmentPath===e.flattenedSegmentPath&&i.expand()},n))},ma=()=>{pe.current=null;let e=ge.current,n=D.current;if(e==null||n==null||t.getDragSession()==null)return;let r=n.getBoundingClientRect(),i=u0(e.clientY,r);if(i===0)return;let a=Math.max(0,n.scrollHeight-n.clientHeight),o=Math.max(0,Math.min(a,n.scrollTop+i));o!==n.scrollTop&&(n.scrollTop=o,ae.current());let s=fa(e.clientX,e.clientY);pa(s),pe.current=G(ma)},ha=(e,t)=>{ge.current={clientX:e,clientY:t},pe.current??=G(ma)},ga=(e,n,r)=>{let i=e.currentTarget;if(i!=null){if(da(),ca(),sa(),la(),t.startDrag(r)===!1)e.preventDefault();else if(et.current=n,e.dataTransfer!=null&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.dropEffect=`move`,e.dataTransfer.setData(`text/plain`,r),navigator.vendor!==`Apple Computer, Inc.`)){let t=l0(i),n=i.getBoundingClientRect();Object.assign(t.style,{height:`${n.height}px`,opacity:`0.85`,transform:`translate3d(-9999px, 0px, 0)`,width:`${n.width}px`}),ua(t),_e.current=t,e.dataTransfer.setDragImage(t,Math.max(0,e.clientX-n.left),Math.max(0,e.clientY-n.top))}}},_a=()=>{ca(),sa(),la(),et.current=null,t.cancelDrag()},eo=(e,n,r)=>{if(it.current!=null||j.current)return;let i=e.touches[0],a=e.currentTarget;if(i==null||a==null)return;M.current={clientX:i.clientX,clientY:i.clientY},rt.current=a,a.setAttribute(`draggable`,`false`);let o=(e={})=>{let t=e.restoreNativeDraggable??!j.current;it.current!=null&&(clearTimeout(it.current),it.current=null),document.removeEventListener(`touchmove`,s),document.removeEventListener(`touchend`,c),document.removeEventListener(`touchcancel`,c),tt.current===o&&(tt.current=null),t&&(a.setAttribute(`draggable`,`true`),rt.current===a&&(rt.current=null),M.current=null)},s=e=>{let t=e.touches[0],n=M.current;if(t==null||n==null)return;let r=t.clientX-n.clientX,i=t.clientY-n.clientY;r*r+i*i<=100||o()},c=()=>{o()};document.addEventListener(`touchmove`,s,{passive:!0}),document.addEventListener(`touchend`,c),document.addEventListener(`touchcancel`,c),tt.current=o,it.current=setTimeout(()=>{if(o({restoreNativeDraggable:!1}),t.startDrag(r)===!1){a.setAttribute(`draggable`,`true`),rt.current===a&&(rt.current=null),M.current=null;return}j.current=!0,rt.current=a,a.setAttribute(`draggable`,`false`),a.style.setProperty(`touch-action`,`none`),et.current=n;let e=a.getBoundingClientRect(),s=l0(a);Object.assign(s.style,{height:`${e.height}px`,opacity:`0.85`,transform:`translate3d(${e.left}px, ${e.top}px, 0)`,width:`${e.width}px`}),ua(s),_e.current=s,nt.current={x:i.clientX-e.left,y:i.clientY-e.top};let c=e=>{let t=e.touches[0];if(t==null)return;e.preventDefault();let n=nt.current;n!=null&&_e.current!=null&&(_e.current.style.transform=`translate3d(${t.clientX-n.x}px, ${t.clientY-n.y}px, 0)`);let r=fa(t.clientX,t.clientY);pa(r),ha(t.clientX,t.clientY)},l=e=>{let n=e.changedTouches[0];n!=null&&fa(n.clientX,n.clientY),t.completeDrag(),da()},u=()=>{t.cancelDrag(),da()};tt.current=()=>{document.removeEventListener(`touchmove`,c),document.removeEventListener(`touchend`,l),document.removeEventListener(`touchcancel`,u)},document.addEventListener(`touchmove`,c,{passive:!1}),document.addEventListener(`touchend`,l),document.addEventListener(`touchcancel`,u)},i0)},to=e=>{if(F!=null){if(e.key===`Escape`){U(),e.preventDefault(),e.stopPropagation();return}_0.has(e.key)&&(e.preventDefault(),e.stopPropagation());return}if(fr.isActive()){if(e.isComposing||e.keyCode===229)return;if(e.key===`Escape`)fr.cancel();else if(e.key===`Enter`)fr.commit();else return;pt(`focus`),at(e=>e+1),e.preventDefault(),e.stopPropagation();return}if(u&&e.key===`F2`){aa(R??void 0),e.preventDefault(),e.stopPropagation();return}if(hr){if(e.key===`Escape`)de.current=!1,fe.current=null,t.closeSearch();else if(e.key===`Enter`){let e=t.getFocusedPath();e!=null&&t.selectOnlyPath(e)}else if(e.key===`ArrowDown`)t.focusNextSearchMatch();else if(e.key===`ArrowUp`)t.focusPreviousSearchMatch();else return;pt(`focus`),at(e=>e+1),e.preventDefault(),e.stopPropagation();return}if(m&&e.key.length===1&&/^[\p{L}\p{N}]$/u.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){t.openSearch(e.key),at(e=>e+1),e.preventDefault(),e.stopPropagation();return}let n=I&&h0(e),r=g0(e,I),i=r&&E.current!=null?t_(E.current):null,a=r?new Set(iv(E.current)):new Set,o=i?.dataset.fileTreeStickyPath??null,c=i?.dataset.fileTreeStickyRow===`true`&&o!=null;if(c&&o!==R&&a.has(o)){let e=D.current;un(o,e?.scrollTop??null),t.focusPath(o)}let l=t.getFocusedPath(),d=t.getFocusedIndex(),f=t.getFocusedItem();if(f==null)return;let p=p0(f)?f:null,h=l!=null&&(pi.has(l)||c&&o===l&&a.has(l)),g=e.key===`ArrowDown`||e.key===`ArrowUp`||e.key===`ArrowRight`&&p!=null&&p.isExpanded(),_=e.key===`ArrowLeft`&&h&&p!=null&&p.isExpanded(),v=D.current,y=!0;if(e.shiftKey&&e.key===`ArrowDown`)t.extendSelectionFromFocused(1);else if(e.shiftKey&&e.key===`ArrowUp`)t.extendSelectionFromFocused(-1);else if(n&&l!=null&&d>=0){let e=t.getVisibleRows(d,d)[0]??null,n=rv(l,ie.current,O.current);e==null||n==null?y=!1:ia(e,l)}else if((e.ctrlKey||e.metaKey)&&m0(e))t.toggleFocusedSelection();else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`a`)t.selectAllVisiblePaths();else switch(e.key){case`ArrowDown`:t.focusNextItem();break;case`ArrowUp`:t.focusPreviousItem();break;case`ArrowRight`:p==null||p.isExpanded()?t.focusNextItem():p.expand();break;case`ArrowLeft`:p!=null&&p.isExpanded()?p.collapse():t.focusParentItem();break;case`Home`:t.focusFirstItem();break;case`End`:t.focusLastItem();break;default:y=!1}if(!y)return;pt(`focus`);let b=t.getFocusedPath(),x=b!=null&&(pi.has(b)||a.has(b)),S=g&&b!==l,C=n&&c&&o===l&&b===l;if((h||C)&&b!=null&&(S&&x||C))un(b,v?.scrollTop??null),A.current=!0,P(e=>e===b?e:b);else{let t=e.key===`ArrowUp`&&h&&b!==l;b!=null&&(t||_&&b===l)?(dn(b,ov(E.current,v,i,l,s,fi,H)),A.current=!0,P(e=>e===b?e:b)):ln()}at(e=>e+1),e.preventDefault(),e.stopPropagation()};c1(()=>{m&&hr&&(fn.current?fn.current=!1:e_(re.current))},[hr,m]),c1(()=>{let e=ee.current;switch(function(e){let{renamingPath:t,previousRenamingPath:n,hasRenderedInput:r}=e;return t==null?`reset`:r?n===t?`ignore`:`focus-input`:`reveal-canonical`}({hasRenderedInput:e!=null,previousRenamingPath:ue.current,renamingPath:pr})){case`reset`:ue.current=null;return;case`reveal-canonical`:pr!=null&&W(pr,{restoreTreeFocus:!1,targetOffset:`live-overlay`});return;case`ignore`:return;case`focus-input`:e!=null&&(nn.current=null,ue.current=pr,e_(e),e.select())}},[ci.end,ci.start,pr,W,pi]),c1(()=>{let e=E.current;if(e==null)return;let t=null,n=()=>{t!=null&&(clearTimeout(t),t=null)},r=()=>{let t=t_(e)?.dataset.itemPath??null;P(e=>e===t?e:t)},i=()=>{n(),A.current=!0,r()},a=i=>{let a=i.relatedTarget;if(a==null){n(),t=setTimeout(()=>{t=null,t_(e)==null?(A.current=!1,P(null)):r()},0);return}if(!(a instanceof Node)||!e.contains(a)){n(),A.current=!1,P(null);return}let o=a instanceof HTMLElement?a.dataset.itemPath??null:null;P(e=>e===o?e:o)};return e.addEventListener(`focusin`,i),e.addEventListener(`focusout`,a),()=>{n(),e.removeEventListener(`focusin`,i),e.removeEventListener(`focusout`,a)}},[]),c1(()=>{let e=E.current;e!=null&&(V.physical.scrollTop<=0?e.dataset.scrollAtTop=`true`:delete e.dataset.scrollAtTop)},[V.physical.scrollTop]),c1(()=>{let e=null,n=D.current,r=C.current,i=E.current;if(n==null)return;k.current=n_(n,v);let a=()=>{let e=t.getVisibleCount(),r=r_(k.current,v),i=Math.max(0,e*s-r);n.scrollTop>i&&(n.scrollTop=i),er(r0({controller:t,itemHeight:s,overscan:l,scrollTop:Math.min(n.scrollTop,i),stickyFolders:_,viewportHeight:r}))};if(!se.current){se.current=!0;let e=t.getFocusedIndex();if(e>=0){let r=r_(k.current,v),i=t.getVisibleRows(e,e)[0]??null;i_(n,e,s,r,_&&i!=null?Math.max(0,Math.min(i.ancestorPaths.length*s,Math.max(0,r-s))):0)}}ae.current=a;let o=t.subscribe(()=>{var e;((e=ot).current||(e.current=!0,0))&&at(e=>e+1),a()}),c=()=>{cn.current!==!0&&(r!=null&&(r.dataset.isScrolling??=``),i!=null&&(i.dataset.isScrolling??=``),S.current=!0,e!=null&&clearTimeout(e),e=setTimeout(()=>{r!=null&&delete r.dataset.isScrolling,i!=null&&delete i.dataset.isScrolling,S.current=!1,ht(e=>e+1),e=null},50))},u=null,d=()=>{i!=null&&delete i.dataset.overlayReveal,u!=null&&(clearTimeout(u),u=null)},f=()=>{i!=null&&cn.current!==!0&&(n.scrollTop>0||(i.dataset.overlayReveal=`true`,u!=null&&clearTimeout(u),u=setTimeout(()=>{d()},200)))},p=()=>{a(),n.scrollTop>0&&d(),_t.current!=null&&S.current&&na.current(),cn.current===!0?S.current=!1:(lt(e=>e==null?e:null),c())},m=()=>{c(),f()},h=new Set([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`PageUp`,`PageDown`,`Home`,`End`,` `,`Spacebar`]),g=e=>{h.has(e.key)&&m()};n.addEventListener(`scroll`,p,{passive:!0}),n.addEventListener(`wheel`,m,{passive:!0}),n.addEventListener(`touchmove`,m,{passive:!0}),n.addEventListener(`keydown`,g);let y=typeof ResizeObserver<`u`?new ResizeObserver(e=>{let t=e[0]==null?null:function(e){let t=e.borderBoxSize,n=Array.isArray(t)?t[0]:t;return n!=null&&Number.isFinite(n.blockSize)&&n.blockSize>0?n.blockSize:e.contentRect.height>0?e.contentRect.height:null}(e[0]);k.current=t??n_(n,v),a()}):null;return y?.observe(n),()=>{ae.current=()=>{},o(),n.removeEventListener(`scroll`,p),n.removeEventListener(`wheel`,m),n.removeEventListener(`touchmove`,m),n.removeEventListener(`keydown`,g),e!=null&&clearTimeout(e),u!=null&&clearTimeout(u),r!=null&&delete r.dataset.isScrolling,i!=null&&(delete i.dataset.isScrolling,delete i.dataset.overlayReveal),S.current=!1,k.current=null,y?.disconnect()}},[t,v,s,l,_]),c1(()=>{I||F==null||U(!1)},[U,I,F]);let no=l1(()=>F==null?null:`${F.path}::${F.source}`,[F]);c1(()=>{var t;if(no==null){g?.clearSlotContent(w);return}let n=_t.current;if(n==null)return;let r=x.current??b.current;if(r==null)return;let i={anchorElement:r,anchorRect:n.anchorRect??(t=r.getBoundingClientRect(),{bottom:t.bottom,height:t.height,left:t.left,right:t.right,top:t.top,width:t.width,x:t.x,y:t.y}),close:e=>{na.current(e?.restoreFocus??!0,n.token)},restoreFocus:()=>{ta.current&&ea.current(_t.current?.path??null)}},a=e?.contextMenu?.render?.(n.item,i)??null;return g?.setSlotContent(w,a),e?.contextMenu?.onOpen?.(n.item,i),dv(a),queueMicrotask(()=>{a!=null&&a.isConnected&&document.activeElement===a&&dv(a)}),()=>{g?.clearSlotContent(w)}},[no,e?.contextMenu,g]),c1(()=>{F!=null&&t.getItem(F.path)==null&&U()},[U,F,t]),c1(()=>{if(F==null)return;let e=E.current?.getRootNode(),t=e instanceof ShadowRoot?e.host:E.current,n=e=>{let n=e.target;n instanceof Node&&(ev(e)||b.current?.contains(n)!==!0&&t?.contains(n)!==!0&&U())},r=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),U())};return document.addEventListener(`mousedown`,n,!0),document.addEventListener(`keydown`,r,!0),()=>{document.removeEventListener(`mousedown`,n,!0),document.removeEventListener(`keydown`,r,!0)}},[U,F]),c1(()=>{let e=D.current,n=E.current;if(e==null||n==null){le.current=R;return}let r=R==null?null:O.current.get(R)??null,i=t_(n),a=i?.dataset.itemPath??null,o=mr&&ee.current===i,c=m&&re.current===i,l=de.current&&!hr,u=fe.current??0,d=nn.current,f=rn.current,p=an.current,h=on.current,g=i!=null,v=A.current||g,y=le.current!==R,b=f!=null&&f===R&&R!=null,x=!1,S=!1;if(_r!=null&&_r.id!==oe.current){oe.current=_r.id;let n=_r.visibleIndex,r=t.getVisibleRows(n,n)[0]??null;if(r!=null){let t=_?Math.max(0,Math.min(r.ancestorPaths.length*s,Math.max(0,H-s))):fi;x=!0,S=a_(e,n,s,H,di,_r.offset,t)}t.clearScrollRequest(_r.id)}let C=!x&&l&&o_(e,z,s,H,di,u),te=!x&&d!=null&&d===R&&o_(e,z,s,H,di,fi),w=!x&&p!=null&&p.path===R&&o_(e,z,s,H,di,p.viewportOffset),T=!x&&h!=null&&h.path===R&&e.scrollTop!==h.scrollTop;T&&(e.scrollTop=h.scrollTop),(T||S||te||w||C||v&&y&&d!==R&&!b&&i_(e,z,s,H,fi))&&ae.current(),x?le.current=R:v?o||c&&!l?le.current=R:r==null?(l&&z>=0&&(o_(e,z,s,H,di,u),ae.current()),le.current=R):((y||l||d===R||f===R||p?.path===R||h?.path===R||a==null||a!==R)&&(e_(r),d===R&&(nn.current=null),f===R&&(rn.current=null),p?.path===R&&(an.current=null),h?.path===R&&(on.current=null),de.current=!1,fe.current=null),le.current=R):le.current=R},[t,z,R,mi,s,mr,hr,ci,H,m,_r,_,fi,di,si]);let ro=z>=0&&z>=V.visible.startIndex&&z<=V.visible.endIndex,io=R!=null&&li.some(e=>e0(e.row)===R),ao=ro||io,oo=ir&&A.current===!0&&ao?R:null,so=ft===`pointer`?ct:null,co=F?.path??sn.current??so??oo??ct,lo=F?.source===`right-click`;c1(()=>{S.current&&F==null||ra(lr(co))},[F,lr,ci,H,mt,li,co,ra,si]);let uo=$(e=>{if(S.current||ev(e))return;let t=e.target;if(!(t instanceof HTMLElement)||t.closest?.(`[data-type="context-menu-trigger"]`)!=null)return;let n=t.closest?.(`[data-file-tree-sticky-row="true"]`),r=t.closest?.(`[data-type="item"]`),i=n instanceof HTMLElement?n.dataset.fileTreeStickyPath??null:r instanceof HTMLElement?r.dataset.itemPath??null:null;i!=null&&pt(e=>e===`pointer`?e:`pointer`),lt(e=>e===i?e:i)},[]),fo=$(()=>{lt(null)},[]);c1(()=>{if(!ei)return;let e=()=>{da(),t.cancelDrag()};return window.addEventListener(`dragend`,e),()=>{window.removeEventListener(`dragend`,e),da(),t.cancelDrag()}},[t,ei]);let po=e=>{if(!ei||t.getDragSession()==null||j.current)return;let n=c0(e.target instanceof HTMLElement?e.target:null);t.setDragTarget(n);let r=t.getDragSession()?.target??null;pa(r),ha(e.clientX,e.clientY),e.dataTransfer!=null&&(e.dataTransfer.dropEffect=`move`),e.preventDefault()},mo=e=>{if(!ei||t.getDragSession()==null||j.current)return;let n=e.relatedTarget;n instanceof Node&&E.current?.contains(n)===!0||(sa(),la(),t.setDragTarget(null))},ho=e=>{ei&&t.getDragSession()!=null&&!j.current&&(e.preventDefault(),fa(e.clientX,e.clientY),t.completeDrag(),ca(),sa(),la(),et.current=null)},go=V.window.height,_o=V.window.offsetTop,es=Math.min(0,H-go),ts=Math.min(0,H-go-fi),ns=st===R||de.current,rs=R!=null&&ns&&!mi&&z>=0?si[z]??t.getVisibleRows(z,z)[0]??null:null,is=rs==null?null:s_(z,s,ci,go),as=et.current,os=ii!=null&&as!=null&&as.path===ii&&as.index>=ci.start&&as.index<=ci.end,ss=ii!=null&&as!=null&&as.path===ii&&!os&&as.path!==rs?.path?as:null,cs=ss==null?null:s_(ss.index,s,ci,go),ls=(y=(z>=0?si[z]??t.getVisibleRows(z,z)[0]??null:null)?.ancestorPaths.at(-1)??null)==null?``:`[data-item-section="spacing-item"][data-ancestor-path="${y.replaceAll(`\\`,`\\\\`).replaceAll(`"`,`\\"`)}"] { opacity: 1; }`,us=hr&&R!=null?cv(o,R,!mi):void 0,ds=F?.path??(hr?R:st),fs=F?.path??ct,ps=lr(co),q=I&&ir&&!lo&&!mr&&ps!=null&&ut!=null&&co!=null,ms=I&&(q||F!=null),hs=F?.anchorRect,gs=hs==null&&ps!=null&&ut!=null&&(F!=null||q)?ut:null,_s=hs==null?gs==null?void 0:{top:`${gs}px`}:{left:`${hs.left}px`,position:`fixed`,right:`auto`,top:`${hs.top}px`},ec=lo?{opacity:`0`}:void 0,tc=$((e,n,r,i)=>{let a=function(e){let{event:t,mode:n,isDirectory:r}=e,i=t.ctrlKey||t.metaKey,a=t.shiftKey||i,o=t.shiftKey?{additive:i,kind:`range`}:i?{kind:`toggle`}:{kind:`single`};return{closeSearch:!1,revealCanonical:n===`sticky`,selection:o,toggleDirectory:!a&&r}}({event:{ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey},isDirectory:n.kind===`directory`,isSearchOpen:hr,mode:i}),o=a.toggleDirectory&&n.kind===`directory`,s=o?t.resolveMountedDirectoryPathFromInput(r):null;if(o&&s==null)return;let c=s??r;switch(a.selection.kind){case`range`:t.selectPathRange(c,a.selection.additive);break;case`toggle`:t.togglePathSelectionFromInput(c);break;case`single`:t.selectOnlyMountedPathFromInput(c)}let l=e.currentTarget instanceof HTMLElement?e.currentTarget:null,u=n.index>=V.visible.startIndex&&n.index<=V.visible.endIndex,d=i===`flow`&&u&&l!=null&&l.dataset.itemParked!==`true`;t.focusMountedPathFromInput(c),d&&(A.current=!0,P(e=>e===c?e:c),pt(`focus`)),o&&t.toggleMountedDirectoryFromInput(c),a.closeSearch&&t.closeSearch(),a.revealCanonical&&W(c,{targetOffset:`sticky-parents`})},[t,hr,V.visible.endIndex,V.visible.startIndex,W]),nc=()=>{if(S.current||!ir||co==null||ps==null)return;let e=t.getItem(co);if(e==null)return;ra(ps),ta.current=!0;let n=e.getPath();gt({anchorRect:null,item:{kind:e.isDirectory()?`directory`:`file`,name:ps.getAttribute(`aria-label`)??co,path:n},path:n,source:`button`,token:tn(n,`button`)})},rc={contextHoverPath:fs,contextMenuButtonTriggerEnabled:ir,contextMenuButtonVisibility:ar,contextMenuEnabled:I,contextMenuRightClickEnabled:or,contextMenuTriggerMode:rr,controller:t,directoriesWithGitChanges:i,dragAndDropEnabled:ei,draggedPathSet:ni,dragTarget:ri,gitLaneActive:ur,gitStatusByPath:n,handleRowDragEnd:_a,handleRowDragStart:ga,handleRowTouchStart:eo,ignoredGitDirectories:r,ignoredInheritanceCache:N,instanceId:o,itemHeight:s,labels:c,onKeyDown:to,onRowClick:tc,openContextMenuForRow:ia,registerButton:sr,registerRenameInput:L,renameView:fr,renderDecorationForRow:hi,resolveIcon:dr,shouldSuppressContextMenu:oa,visualFocusPath:ds},ic={...rc,registerButton:cr};return Y(`div`,{ref:E,id:B,"data-file-tree-context-menu-button-visibility":I&&ir?ar:void 0,"data-file-tree-context-menu-trigger-mode":I?rr:void 0,"data-file-tree-has-context-menu-action-lane":I&&ir?`true`:void 0,"data-file-tree-has-git-lane":ur?`true`:void 0,"data-file-tree-virtualized-root":`true`,onDragLeave:ei?mo:void 0,onDragOver:ei?po:void 0,onDrop:ei?ho:void 0,onKeyDown:to,onPointerLeave:I?fo:void 0,onPointerOver:I?uo:void 0,role:`tree`,tabIndex:-1,style:{outline:`none`,position:`relative`},children:[Y(`style`,{"data-file-tree-guide-style":`true`,dangerouslySetInnerHTML:{__html:ls}}),Y(`slot`,{name:te,"data-type":`header-slot`}),m?Y(`div`,{"data-file-tree-search-container":!0,"data-open":hr?`true`:`false`,children:Y(`input`,{ref:re,"aria-activedescendant":us,"aria-controls":B,placeholder:c.searchPlaceholder,"data-file-tree-search-input":!0,"data-file-tree-search-input-fake-focus":pn?`true`:void 0,value:gr,onBlur:()=>{(p!==`retain`||hn.current)&&t.closeSearch()},onFocus:gn,onPointerDown:gn,onInput:e=>{gn();let n=e.currentTarget;t.setSearch(n.value)}})}):null,Y(`div`,{ref:D,"data-file-tree-virtualized-scroll":`true`,children:[_&&tr&&li.length>0?Y(`div`,{"aria-hidden":`true`,"data-file-tree-sticky-overlay":`true`,children:Y(`div`,{"data-file-tree-sticky-overlay-content":`true`,style:{height:`${ai}px`},children:li.map((e,t)=>pv(ic,e.row,`sticky:${e0(e.row)}`,{mode:`sticky`,style:{left:`0`,position:`absolute`,right:`0`,top:`${e.top}px`,zIndex:`${li.length-t}`}}))})}):null,Y(`div`,{ref:C,"data-file-tree-virtualized-list":`true`,style:{height:`${di}px`},children:[Y(`div`,{"data-file-tree-virtualized-sticky-offset":`true`,"aria-hidden":`true`,style:{height:`${_o}px`}}),Y(`div`,{"data-file-tree-virtualized-sticky":`true`,style:{height:`${go}px`,top:`${es}px`,bottom:`${ts}px`},children:[mv(rc,ci,pi),rs!=null&&is!=null?pv(rc,rs,`parked:${rs.path}`,{isParked:!0,style:{left:`0`,opacity:`0`,pointerEvents:ii===rs.path?`none`:void 0,position:`absolute`,right:`0`,top:`${is}px`}}):null,ss!=null&&cs!=null?pv(rc,ss,`parked-drag:${ss.path}`,{isParked:!0,style:{left:`0`,opacity:`0`,pointerEvents:`none`,position:`absolute`,right:`0`,top:`${cs}px`}}):null]})]})]}),I?Y(`div`,{ref:b,"data-type":`context-menu-anchor`,"data-visible":ms?`true`:`false`,style:_s,children:[Y(`button`,{ref:x,type:`button`,"data-type":T,"aria-label":c.contextMenuTrigger,"aria-haspopup":`menu`,"aria-expanded":F==null?`false`:`true`,"data-visible":q?`true`:`false`,onMouseDown:e=>{e.preventDefault()},onClick:e=>{e.preventDefault(),e.stopPropagation(),F==null?nc():U()},tabIndex:-1,style:ec,children:Y(ih,{...dr(`file-tree-icon-ellipsis`)})}),F==null?null:Y(`slot`,{name:w})]}):null,F==null?null:Y(`div`,{"data-type":`context-menu-wash`,"aria-hidden":`true`,onMouseDownCapture:e=>{e.preventDefault(),U()},onTouchStartCapture:e=>{e.preventDefault(),e.stopPropagation(),U()},onTouchMoveCapture:e=>{e.preventDefault(),e.stopPropagation()},onWheelCapture:e=>{e.preventDefault(),e.stopPropagation()}})]})}var gv={hydrateRoot:(e,t)=>{{let n=fp(hv,t),r=e;n.__u|=32,_m(n,r)}},renderRoot:(e,t)=>{_m(fp(hv,t),e)},unmountRoot:e=>{_m(null,e)}};function _v(e,t){gv.renderRoot(e,t)}function ey(e,t){gv.hydrateRoot(e,t)}function ty(e){gv.unmountRoot(e)}var ny=class{#e=new Map;#t=null;clearAll(){for(let e of this.#e.values())e.remove();this.#e.clear()}clearSlotContent(e){let t=this.#n(e);t!=null&&(t.remove(),this.#e.delete(e))}setHost(e){if(this.#t=e,e!=null){this.#i(e);for(let[e,t]of this.#e)this.#r(e,t)}}setSlotContent(e,t){let n=this.#n(e);n===t?t!=null&&(this.#e.set(e,t),this.#r(e,t)):(n?.remove(),t==null?this.#e.delete(e):(this.#e.set(e,t),this.#r(e,t)))}setSlotHtml(e,t){let n=t?.trim()??``;if(n.length===0){this.setSlotContent(e,null);return}let r=this.#n(e);if(r!=null&&r.innerHTML===n){this.#e.set(e,r),this.#r(e,r);return}let i=document.createElement(`div`);i.innerHTML=n,this.setSlotContent(e,i)}#n(e){let t=this.#e.get(e)??null;if(t!=null)return t;let n=this.#t;if(n==null)return null;for(let t of Array.from(n.children))if(t instanceof HTMLElement&&t.dataset.fileTreeManagedSlot===e)return t;return null}#r(e,t){t.slot=e,t.dataset.fileTreeManagedSlot=e,this.#t!=null&&t.parentNode!==this.#t&&this.#t.appendChild(t)}#i(e){for(let t of Array.from(e.children)){if(!(t instanceof HTMLElement))continue;let e=t.dataset.fileTreeManagedSlot;e==null||this.#e.has(e)||this.#e.set(e,t)}}},ry=0;function iy(e){return e!=null&&e.length>0?e:(ry+=1,`pst_ft_${ry}`)}function ay({initialVisibleRowCount:e,itemHeight:t}){return e==null?420:Math.max(0,e)*(t??ul)}function oy(e){if(typeof document>`u`)return;let t=document.createElement(`div`);t.innerHTML=e;let n=t.querySelector(`svg`);return n instanceof SVGElement?n:void 0}function sy(e){return e.querySelector(`#file-tree-icon-chevron`)instanceof SVGElement&&e.querySelector(`#file-tree-icon-file`)instanceof SVGElement&&e.querySelector(`#file-tree-icon-dot`)instanceof SVGElement&&e.querySelector(`#file-tree-icon-lock`)instanceof SVGElement}function cy(e){return Array.from(e.children).filter(e=>e instanceof SVGElement)}var ly=class{static LoadedCustomComponent=!0;#e;#t;#n;#r;#i;#a;#o;#s;#c;#l=new ny;#u;#d;#f;#p;#m;#h;#g;#_;#v;#y;#b=null;#x;#S=!1;#C=!1;constructor(e){let{composition:t,density:n,fileTreeSearchMode:r,gitStatus:i,id:a,initialSearchQuery:o,icons:s,itemHeight:c,labels:l,onSearchChange:u,onSelectionChange:d,overscan:f,renderRowDecoration:p,renaming:m,search:h,searchBlurBehavior:g,searchFakeFocus:_,stickyFolders:v,unsafeCSS:y,initialVisibleRowCount:b,...x}=e;this.#e=t,this.#n=iy(a),this.#p=sf(i),this.#m=s,this.#h=re(l),this.#g=y,this.#r=d,this.#i=p,this.#a=m!=null&&m!==!1,this.#o=g,this.#s=h===!0,this.#c=_===!0,this.#u=ll(n,c),this.#d={itemHeight:this.#u.itemHeight,overscan:f,stickyFolders:v,initialVisibleRowCount:b},this.#t=new nf({...x,fileTreeSearchMode:r,initialSearchQuery:o,onSearchChange:u,renaming:m}),this.#y=this.#t.getSelectionVersion(),this.#b=this.#r==null?null:this.subscribe(()=>{this.#O()})}unmount(){this.#x!=null&&(ty(this.#x),delete this.#x.dataset.fileTreeVirtualizedWrapper,this.#x=void 0),this.#l.clearAll(),this.#l.setHost(null),this.#f!=null&&(delete this.#f.dataset.fileTreeVirtualized,this.#L(this.#f),this.#f=void 0)}cleanUp(){this.unmount(),this.#b?.(),this.#b=null,this.#t.destroy()}getFileTreeContainer(){return this.#f}getItem(e){return this.#t.getItem(e)}getFocusedItem(){return this.#t.getFocusedItem()}getFocusedPath(){return this.#t.getFocusedPath()}getFocusedIndex(){return this.#t.getFocusedIndex()}getVisibleCount(){return this.#t.getVisibleCount()}getVisibleRows(e,t){return this.#t.getVisibleRows(e,t)}getSelectedPaths(){return this.#t.getSelectedPaths()}getComposition(){return this.#e}getItemHeight(){return this.#u.itemHeight}getDensityFactor(){return this.#u.factor}subscribe(e){let t=!1;return this.#t.subscribe(()=>{t?e():t=!0})}focusPath(e){this.#t.focusPath(e)}focusFirstItem(){this.#t.focusFirstItem()}focusLastItem(){this.#t.focusLastItem()}focusNextItem(){this.#t.focusNextItem()}focusPreviousItem(){this.#t.focusPreviousItem()}focusParentItem(){this.#t.focusParentItem()}scrollToPath(e,t){this.#t.scrollToPath(e,t)}focusNearestPath(e){return this.#t.focusNearestPath(e)}add(e){this.#t.add(e)}batch(e){this.#t.batch(e)}applyGitStatusPatch(e){let t=cf(this.#p,e);if(t===this.#p)return;this.#p=t;let n=this.#E();n!=null&&_v(n.wrapper,this.#T())}move(e,t,n){this.#t.move(e,t,n)}onMutation(e,t){return this.#t.onMutation(e,t)}setSearch(e){this.#t.setSearch(e)}openSearch(e){this.#t.openSearch(e)}closeSearch(){this.#t.closeSearch()}isSearchOpen(){return this.#t.isSearchOpen()}getSearchValue(){return this.#t.getSearchValue()}getSearchMatchingPaths(){return this.#t.getSearchMatchingPaths()}focusNextSearchMatch(){this.#t.focusNextSearchMatch()}focusPreviousSearchMatch(){this.#t.focusPreviousSearchMatch()}startRenaming(e,t){return this.#t.startRenaming(e,t)}remove(e,t){this.#t.remove(e,t)}resetPaths(e,t){Array.isArray(e)?this.#t.resetPaths(e,t):this.#t.resetPaths(e)}setComposition(e){this.#e=e;let t=this.#E();t!=null&&(this.#k(),_v(t.wrapper,this.#T()))}setGitStatus(e){let t=sf(e,this.#p);if(t===this.#p)return;this.#p=t;let n=this.#E();n!=null&&_v(n.wrapper,this.#T())}setIcons(e){this.#m=e;let t=this.#E();t!=null&&(this.#D(t.host,t.wrapper),_v(t.wrapper,this.#T()))}setLabels(e){this.#h=re(e);let t=this.#E();t!=null&&_v(t.wrapper,this.#T())}hydrate({fileTreeContainer:e}){let t=this.#F(e),n=this.#P(t);this.#k(),ey(n,this.#T())}render({containerWrapper:e,fileTreeContainer:t}){let n=this.#F(t??this.#f,e),r=this.#P(n);this.#k(),_v(r,this.#T())}#w(){return{initialViewportHeight:ay({initialVisibleRowCount:this.#d.initialVisibleRowCount,itemHeight:this.#d.itemHeight}),itemHeight:this.#d.itemHeight,overscan:this.#d.overscan,stickyFolders:this.#d.stickyFolders}}#T(){return{composition:this.#e,controller:this.#t,gitStatusByPath:this.#p?.statusByPath,ignoredGitDirectories:this.#p?.ignoredDirectoryPaths,directoriesWithGitChanges:this.#p?.directoriesWithChanges,icons:this.#m,instanceId:this.#n,labels:this.#h,renamingEnabled:this.#a,renderRowDecoration:this.#i,searchBlurBehavior:this.#o,searchEnabled:this.#s,searchFakeFocus:this.#c,slotHost:this.#l,...this.#w()}}#E(){let e=this.#f,t=this.#x;return e==null||t==null?null:{host:e,wrapper:t}}#D(e,t){let n=e.shadowRoot;n!=null&&(this.#A(n),this.#j(n)),this.#M(t)}#O(){let e=this.#r;if(e==null)return;let t=this.#t.getSelectionVersion();t!==this.#y&&(this.#y=t,e(this.#t.getSelectedPaths()))}#k(){let e=this.#e?.header?.render;e==null?this.#l.setSlotHtml(te,this.#e?.header?.html??null):this.#l.setSlotContent(te,e())}#A(e){let t=cy(e).find(e=>sy(e)),n=oy(f(m(this.#m).set));n!=null&&(t==null||t.outerHTML!==n.outerHTML)&&(t==null?e.prepend(n):t.replaceWith(n))}#j(e){let t=cy(e),n=t.find(e=>sy(e)),r=t.filter(e=>e!==n),i=m(this.#m).spriteSheet?.trim()??``;if(i.length===0){for(let e of r)e.remove();return}let a=oy(i);if(a==null)for(let e of r)e.remove();else if(r.length!==1||r[0].outerHTML!==a.outerHTML){for(let e of r)e.remove();e.appendChild(a)}}#M(e){let t=m(this.#m);t.colored&&p(t.set)?e.dataset.fileTreeColoredIcons=`true`:delete e.dataset.fileTreeColoredIcons}#N(e){let t=e.querySelector(`style[${x}]`);this.#_==null&&t instanceof HTMLStyleElement&&(this.#_=t),this.#g==null||this.#g===``?(this.#_?.remove(),this.#_=void 0,this.#v=void 0):(this.#_?.parentNode!==e||this.#v!==this.#g)&&(this.#_??=document.createElement(`style`),this.#_.setAttribute(x,``),this.#_.parentNode!==e&&e.appendChild(this.#_),this.#_.textContent=ml(this.#g),this.#v=this.#g)}#P(e){if(this.#x!=null)return this.#x;let t=e.shadowRoot;if(t==null)throw Error(`FileTree requires a shadow root`);let n=Array.from(t.children).filter(e=>e instanceof HTMLDivElement&&typeof e.dataset.fileTreeId==`string`&&e.dataset.fileTreeId.length>0),r=n.find(e=>e.dataset.fileTreeId===this.#n)??n[0];return r!=null&&(this.#n=r.dataset.fileTreeId??this.#n),this.#x=r??document.createElement(`div`),this.#x.dataset.fileTreeId=this.#n,this.#x.dataset.fileTreeVirtualizedWrapper=`true`,this.#D(e,this.#x),this.#x.parentNode!==t&&t.appendChild(this.#x),this.#x}#F(e,t){let n=e??this.#f??document.createElement(`file-tree-container`);t!=null&&n.parentNode!==t&&t.appendChild(n);let r=n.shadowRoot??n.attachShadow({mode:`open`});return nu(n,r),this.#N(r),n.dataset.fileTreeVirtualized=`true`,n.style.display=`flex`,this.#I(n),this.#l.setHost(n),this.#f=n,n}#I(e){e.style.getPropertyValue(`--trees-item-height`)===``&&(e.style.setProperty(`--trees-item-height`,`${String(this.#u.itemHeight)}px`),this.#S=!0),e.style.getPropertyValue(`--trees-density-override`)===``&&(e.style.setProperty(`--trees-density-override`,String(this.#u.factor)),this.#C=!0)}#L(e){this.#S&&=(e.style.removeProperty(`--trees-item-height`),!1),this.#C&&=(e.style.removeProperty(`--trees-density-override`),!1)}},uy=typeof window>`u`?D.useEffect:D.useLayoutEffect;function dy(e,t,n){let r=e==null?null:E.jsx(`div`,{slot:te,children:e}),i=t!=null&&n!=null?E.jsx(`div`,{slot:w,children:t(n.item,n.context)}):null;return r==null&&i==null?null:E.jsxs(E.Fragment,{children:[r,i]})}function fy(e,t){return typeof window>`u`&&t!=null?E.jsxs(E.Fragment,{children:[E.jsx(`template`,{shadowrootmode:`open`,dangerouslySetInnerHTML:{__html:t.shadowHtml}}),e]}):E.jsx(E.Fragment,{children:e})}function py(e,t,n,r,i){let a={...e??{}};if(t!=null&&delete a.header,n){let t=e?.contextMenu,n=t?.onClose,o=t?.onOpen;a.contextMenu={...t??{},enabled:!0,onClose:()=>{n?.(),r()},onOpen:(e,t)=>{i(e,t),o?.(e,t)}},delete a.contextMenu.render}return a.header!=null||a.contextMenu!=null?a:void 0}function my({header:e,id:t,model:n,preloadedData:r,renderContextMenu:i,...a}){let[o,s]=D.useState(null),[c,l]=D.useState(null),u=function(e){let t=D.useRef(e.getComposition()),n=D.useRef(e);return n.current!==e&&(n.current=e,t.current=e.getComposition()),t.current}(n),d=i!=null,[f,p]=D.useState(d);f!==d&&(p(d),o!=null&&s(null));let m=D.useCallback(()=>{s(null)},[]),h=D.useCallback((e,t)=>{s({context:t,item:e})},[]),g=D.useMemo(()=>py(u,e,d,m,h),[u,m,h,d,e]),_=D.useCallback(e=>{l(e)},[]);uy(()=>{n.setComposition(g)},[g,n]),uy(()=>{if(c!=null)return r!=null&&function(e){let t=e.shadowRoot;return t?.querySelector(`[data-file-tree-id]`)instanceof HTMLElement||t?.querySelector(`[data-file-tree-id]`)instanceof SVGElement||e.querySelector(`template[shadowrootmode="open"]`)instanceof HTMLTemplateElement}(c)?n.hydrate({fileTreeContainer:c}):n.render({fileTreeContainer:c}),()=>{n.unmount(),n.setComposition(u)}},[u,c,n,r]);let v=fy(dy(e,i,o),r),b=t??r?.id,x={"--trees-item-height":`${String(n.getItemHeight())}px`,"--trees-density-override":n.getDensityFactor(),...a.style};return E.jsx(y,{...a,id:b,ref:_,style:x,suppressHydrationWarning:r!=null,children:v})}function hy(e){let[t]=D.useState(()=>new ly(e)),n=D.useRef({timeout:null,model:t});return D.useEffect(()=>{let{current:e}=n;return e.timeout!=null&&(clearTimeout(e.timeout),e.timeout=null),()=>{e.timeout=setTimeout(()=>e.model.cleanUp(),1)}},[]),{model:t}}var gy=`:host{--trees-bg-override:transparent;--trees-selected-bg-override:color-mix(in srgb, currentColor 12%, transparent);--trees-hover-bg-override:color-mix(in srgb, currentColor 7%, transparent);--trees-border-color-override:color-mix(in srgb, currentColor 14%, transparent);--trees-font-family-override:var(--font-sans);--trees-font-size-override:.75rem}[data-truncate-content=visible]{text-overflow:ellipsis;overflow:hidden}[data-truncate-marker]{display:none}button[data-type=item],button[data-type=item]:before{border-radius:var(--radius-md)}svg[data-icon-name=t3-tree-icon-loading]{opacity:.6}@media (forced-colors:active){:host{--trees-selected-bg-override:Highlight;--trees-selected-fg-override:HighlightText;--trees-selected-focused-border-color-override:HighlightText}button[data-item-selected=true]{forced-color-adjust:none}button[data-item-selected=true] *{color:highlighttext}}@media (prefers-reduced-motion:no-preference){svg[data-icon-name=t3-tree-icon-loading]{animation:1s linear infinite t3-tree-spin}}@keyframes t3-tree-spin{to{transform:rotate(360deg)}}`;function _y(e){return{colorScheme:e,"--trees-fg-override":`var(--contrast-foreground)`,"--trees-fg-muted-override":`var(--contrast-muted-foreground)`,"--trees-status-ignored-override":`var(--contrast-muted-foreground)`}}function e2(e){let t=e.nativeEvent.composedPath().find(e=>e instanceof HTMLElement&&e.matches(`button[data-type='item']`));if(!t)return;let n=t.getAttribute(`aria-label`),r=Array.from(t.querySelectorAll(`[data-truncate-content='visible']`)).some(e=>e.scrollWidth>e.clientWidth);n&&r?t.title=n:t.removeAttribute(`title`)}function t2(e){return typeof e!=`object`||!e||!(`isDirectory`in e)||typeof e.isDirectory!=`function`||!e.isDirectory()||!(`isExpanded`in e)||typeof e.isExpanded!=`function`||!(`expand`in e)||typeof e.expand!=`function`||!(`collapse`in e)||typeof e.collapse!=`function`?null:e}function n2(e,t){let n=!1,r=!0,i=e.subscribe(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,r&&t()}))});return()=>{r=!1,i()}}function r2(e,t){return t.length>0&&t.every(t=>{let n=t2(e.getItem(t));return n!==null&&n.isExpanded()})}function i2(e,t,n){for(let r of t){let t=t2(e.getItem(r));t!==null&&t.isExpanded()!==n&&(n?t.expand():t.collapse())}}function a2(e){let t=new Map;for(let n of e){let e=n.path.slice(0,Math.max(0,n.path.lastIndexOf(`/`)));t.set(e,t.has(e)?null:n)}return t}function o2(e){let t=!1,n=!1;return()=>{if(t)n=!0;else{t=!0;try{do n=!1,e();while(n)}finally{t=!1}}}}var s2=`t3code.fileTreeExpandedDirectories`,c2=20,l2=100,u2=s(u({root:i,paths:s(i)}));function d2(){try{return t(s2,u2)??[]}catch(e){return console.error(e),[]}}function f2(e){return e.length<=l2?e:e.map(e=>({path:e,depth:e.split(`/`).length})).sort((e,t)=>e.depth-t.depth).slice(0,l2).map(({path:e})=>e)}function p2(e){return f2(d2().find(t=>t.root===e)?.paths??[])}function m2(e,t){let r=d2().filter(t=>t.root!==e),i=t.length>0?[{root:e,paths:f2(t)},...r]:r;try{n(s2,i.slice(0,c2),u2)}catch(e){console.error(e)}}var h2=r(),g2=160,_2=560,e4=256;function t4(e){let t=h2.c(33),{resizable:n,children:r,storageKey:i,defaultWidth:o,defaultWidthFraction:s,minWidth:l,resizeLabel:u}=e,d=i===void 0?`t3code.fileExplorerWidth`:i,f=o===void 0?256:o,p=l===void 0?g2:l,m=c(),[h,y]=D.useState(_2),[b,x]=D.useState(f),S;t[0]!==h||t[1]!==p||t[2]!==b||t[3]!==d?(S={storageKey:d,defaultWidth:b,minWidth:p,maxWidth:h,edge:`left`},t[0]=h,t[1]=p,t[2]=b,t[3]=d,t[4]=S):S=t[4];let{width:C,setWidth:ee,handlers:te}=_(S),w,T;t[5]!==f||t[6]!==s||t[7]!==p||t[8]!==n?(w=r4(n,p,f,s,y,x),t[5]=f,t[6]=s,t[7]=p,t[8]=n,t[9]=w):w=t[9],t[10]===m?T=t[11]:(T=m({$_hash:`4f35510f82831e79`,$_tree:`File explorer`}),t[10]=m,t[11]=T);let ne=n?`border-l border-border/60`:`flex-1`,re,O,ie,ae;return t[12]===ne?re=t[13]:(re=a(`relative flex min-h-0 min-w-0 shrink-0 bg-background`,ne),t[12]=ne,t[13]=re),t[14]!==n||t[15]!==C?(O=n?{[v]:`${C}px`,width:`var(${v})`}:void 0,t[14]=n,t[15]=C,t[16]=O):O=t[16],t[17]!==m||t[18]!==te||t[19]!==h||t[20]!==p||t[21]!==n||t[22]!==u||t[23]!==ee||t[24]!==C?(ie=n?E.jsx(g,{handlers:te,label:u??m({$_hash:`6e121d73fc197357`,$_tree:`Resize file explorer`}),tabIndex:0,"aria-valuenow":C,"aria-valuemin":p,"aria-valuemax":h,onKeyDown:n4(C,p,h,ee)}):null,t[17]=m,t[18]=te,t[19]=h,t[20]=p,t[21]=n,t[22]=u,t[23]=ee,t[24]=C,t[25]=ie):ie=t[25],t[26]!==r||t[27]!==ie||t[28]!==w||t[29]!==T||t[30]!==re||t[31]!==O?(ae=E.jsxs(`aside`,{ref:w,"aria-label":T,className:re,style:O,children:[ie,r]}),t[26]=r,t[27]=ie,t[28]=w,t[29]=T,t[30]=re,t[31]=O,t[32]=ae):ae=t[32],ae}function n4(e,t,n,r){return i=>{if(i.altKey||i.ctrlKey||i.metaKey)return;let a;switch(i.key){case`ArrowLeft`:a=e+16;break;case`ArrowRight`:a=e-16;break;case`Home`:a=t;break;case`End`:a=n;break;default:return}i.preventDefault(),i.stopPropagation(),r(a)}}function r4(e,t,n,r,i,a){return o=>{let s=o?.parentElement;if(!s||!e)return;let c=()=>{let e=Math.max(t,Math.min(n,s.clientWidth*(r??1))),o=Math.max(s.clientWidth-e4,r===void 0?t:e);i(Math.max(t,Math.min(_2,o))),a(e)};return c(),h(s,c)}}export{p2 as a,m2 as c,gy as d,hy as f,a2 as i,_y as l,r2 as n,i2 as o,my as p,o2 as r,n2 as s,t4 as t,e2 as u};
//# sourceMappingURL=FileExplorerPane-CKcHGwkM.js.map
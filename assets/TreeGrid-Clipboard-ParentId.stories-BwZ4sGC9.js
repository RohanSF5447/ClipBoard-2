import{j as n}from"./index-Uoq9UM72.js";import{r as h}from"./index-D5jfS-9e.js";import{u as b,G as y,a as w,C as M,b as c,A as D}from"./useGridTheme-BZoikYbv.js";import{u as I}from"./useFilter-ORrpmtM-.js";import{u as T}from"./useToolbar-CXuugd8S.js";import{u as R}from"./useEdit-Yy-ADa60.js";import"./client-Spw3EFno.js";import{u as F}from"./useClipboard-DZ7jUPTE.js";import{u as P}from"./usePager-CPkKf2WC.js";import{u as j}from"./useContextMenu-D6IPJ7W1.js";import{u as A}from"./useColumnChooser-DT8_2F8q.js";const N=e=>{const r=[];let o=1,t=0;const a=i=>`2025-01-${String(i%28+1).padStart(2,"0")}`;for(;r.length<e;){const i={id:o++,name:`Drive ${t+1}`,type:"Drive",size:0,modified:a(t),parentId:null};r.push(i);const d=3+t%3;for(let l=0;l<d;l++){const u={id:o++,name:`Folder ${t+1}.${l+1}`,type:"Folder",size:100+l*10,modified:a(t+l),parentId:i.id};if(r.push(u),l===0&&t%4===0)for(let s=0;s<2;s++)r.push({id:o++,name:`File ${t+1}.1.${s+1}`,type:"File",size:1+s,modified:a(t+s),parentId:u.id})}t++}return r.slice(0,e)},E=e=>{const r=new Map;e.forEach(t=>{r.set(t.id,{id:t.id,name:t.name,type:t.type,size:t.size,modified:t.modified,children:[]})});const o=[];return e.forEach(t=>{var d;const a=r.get(t.id),i=t.parentId==null?void 0:r.get(t.parentId);a&&(i?(d=i.children)==null||d.push(a):o.push(a))}),o},f=e=>e.reduce((r,o)=>r+1+f(o.children??[]),0),S=(e,r)=>{const o=e.findIndex(t=>t.id===r.id);return o>=0?(e[o]={...e[o],...r},!0):e.some(t=>t.children!==void 0&&S(t.children,r))},x=(e,r)=>{for(let o=e.length-1;o>=0;o--){const t=e[o];r.has(t.id)?e.splice(o,1):t.children&&x(t.children,r)}},v=e=>{b("material");const r=h.useRef(null),o=h.useRef([]),t=h.useMemo(()=>{const i=e.recordCount==="Custom"?Math.max(1,Math.floor(e.customRecordCount)):Number(e.recordCount),d=N(i);return o.current=e.dataMode==="Nested Children"?E(d):d,o.current},[e.recordCount,e.customRecordCount,e.dataMode]),a=h.useMemo(()=>f(t),[t]);return n.jsxs("div",{style:{padding:"20px"},children:[n.jsx("h2",{children:"TreeGrid Clipboard"}),n.jsx("p",{children:"Select rows or cells, then use Copy, Cut and Paste from the context menu or the keyboard. Paste replaces the values of the targeted rows or cells by primary key. Use the Controls panel to switch the data mode and to change each grid setting."}),n.jsxs("p",{role:"status","aria-live":"polite",children:[n.jsx("strong",{children:"Records:"})," ",a]}),n.jsx(y,{id:"tree-clipboard-grid",ref:r,dataSource:t,width:e.width,height:e.height,isTreeMode:e.isTreeMode,treeColumnIndex:e.treeColumnIndex,treeDataIdMapping:e.dataMode==="Parent ID"?e.treeDataIdMapping:void 0,treeDataParentIdField:e.dataMode==="Parent ID"?e.treeDataParentIdField:void 0,treeDataChildrenField:e.dataMode==="Nested Children"?e.treeDataChildrenField:void 0,excludeChildrenWithFiltering:e.excludeChildrenWithFiltering,toolbar:e.toolbar,editSettings:e.editSettings,contextMenuSettings:e.contextMenuSettings,clipboardSettings:{...e.clipboardSettings,hierarchyMode:e.clipboardHierarchyMode},onDataChangeComplete:i=>{const d=o.current;if(i.action===D.Delete){const u=new Set((Array.isArray(i.data)?i.data:[i.data]).map(s=>s==null?void 0:s.id));x(d,u);return}const l=i.data;l&&!S(d,l)&&d.push(l)},pageSettings:e.pageSettings,sortSettings:e.sortSettings,filterSettings:e.filterSettings,selectionSettings:{...e.selectionSettings,cellSelectionType:e.cellSelectionType==="None"?void 0:e.cellSelectionType},dragAndDropSettings:e.dragAndDropSettings,modules:{TreeDataModule:w,EditModule:R,ContextMenuModule:j,ClipboardModule:F,PagerModule:P,ToolbarModule:T,FilterModule:I,ColumnChooserModule:A},children:n.jsxs(M,{children:[n.jsx(c,{field:"id",headerText:"ID",isPrimaryKey:!0,width:"90",type:"number"}),n.jsx(c,{field:"name",headerText:"Name",width:"220"}),n.jsx(c,{field:"type",headerText:"Type",width:"110"}),n.jsx(c,{field:"size",headerText:"Size (KB)",width:"110",type:"number",textAlign:"Right"}),n.jsx(c,{field:"modified",headerText:"Modified",width:"130"})]})})]})},q={title:"Grid/Tree Clipboard/Parent ID",component:v,parameters:{layout:"fullscreen"},tags:["autodocs"],argTypes:{dataMode:{control:"radio",options:["Parent ID","Nested Children"],description:"Data shape: parentId references or nested children arrays"},recordCount:{control:"select",options:["50","200","1000","10000","50000","100000","Custom"],description:"Number of records, or Custom to type a count"},customRecordCount:{control:"number",description:"Record count used when recordCount is Custom"},width:{control:"text",description:"Grid width"},height:{control:"text",description:"Grid height"},isTreeMode:{control:"boolean",description:"Render the grid as a TreeGrid"},treeColumnIndex:{control:"number",description:"Column that shows the tree expander"},treeDataIdMapping:{control:"text",description:"Primary key field of each record"},treeDataParentIdField:{control:"text",description:"Parent ID field (Parent ID mode)"},treeDataChildrenField:{control:"text",description:"Children field (Nested Children mode)"},excludeChildrenWithFiltering:{control:"boolean",description:"Hide children of matching parents when filtering"},toolbar:{control:"object",description:"Toolbar items"},pageSettings:{control:"object",description:"Paging settings"},sortSettings:{control:"object",description:"Sorting settings"},filterSettings:{control:"object",description:"Filtering settings"},editSettings:{control:"object",description:"CRUD and inline edit settings"},selectionSettings:{control:"object",description:"Selection mode and selection type (Row or Cell)"},cellSelectionType:{control:"select",options:["None","Flow","Box","BoxWithBorder"],description:"Cell selection type; None leaves it unset"},dragAndDropSettings:{control:"object",description:"Row drag and drop settings"},contextMenuSettings:{control:"object",description:"Context menu settings and items"},clipboardSettings:{control:"object",description:"Clipboard settings and copy with headers"},clipboardHierarchyMode:{control:"select",options:["None","Parent","Child","Both"],description:"Hierarchy mode for row Copy and Cut"}}},p={args:{dataMode:"Nested Children",recordCount:"100000",customRecordCount:1e5,width:"100%",height:"520px",isTreeMode:!0,treeColumnIndex:1,treeDataIdMapping:"id",treeDataParentIdField:"parentId",treeDataChildrenField:"children",excludeChildrenWithFiltering:!1,toolbar:["Add","Edit","Delete","Update","Cancel"],pageSettings:{enabled:!1,pageSize:30},sortSettings:{enabled:!0},filterSettings:{enabled:!1},editSettings:{allowAdd:!0,allowEdit:!0,allowDelete:!0,mode:"Normal"},selectionSettings:{enabled:!0,mode:"Multiple",type:"Cell"},cellSelectionType:"None",dragAndDropSettings:{enabled:!1},contextMenuSettings:{enabled:!0,items:["Edit","Delete","SelectRow","UnselectRow","ClearRowSelection","ClearSelection","Expand","Collapse","ExpandAll","CollapseAll","Cut","Copy","Paste"]},clipboardSettings:{enabled:!0,allowPaste:!0,allowCut:!0,allowRowCopy:!0,copyWithHeaders:!1},clipboardHierarchyMode:"Parent"}};var g,m,C;p.parameters={...p.parameters,docs:{...(g=p.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    dataMode: "Nested Children",
    recordCount: "100000",
    customRecordCount: 100000,
    width: '100%',
    height: '520px',
    isTreeMode: true,
    treeColumnIndex: 1,
    treeDataIdMapping: 'id',
    treeDataParentIdField: 'parentId',
    treeDataChildrenField: 'children',
    excludeChildrenWithFiltering: false,
    toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel'],
    pageSettings: {
      "enabled": false,
      "pageSize": 30
    },
    sortSettings: {
      enabled: true
    },
    filterSettings: {
      enabled: false
    },
    editSettings: {
      allowAdd: true,
      allowEdit: true,
      allowDelete: true,
      mode: 'Normal'
    },
    selectionSettings: {
      "enabled": true,
      "mode": "Multiple",
      "type": "Cell"
    },
    cellSelectionType: "None",
    dragAndDropSettings: {
      enabled: false
    },
    contextMenuSettings: {
      enabled: true,
      items: ['Edit', 'Delete', 'SelectRow', 'UnselectRow', 'ClearRowSelection', 'ClearSelection', 'Expand', 'Collapse', 'ExpandAll', 'CollapseAll', 'Cut', 'Copy', 'Paste']
    },
    clipboardSettings: {
      enabled: true,
      allowPaste: true,
      allowCut: true,
      allowRowCopy: true,
      copyWithHeaders: false
    },
    clipboardHierarchyMode: "Parent"
  }
}`,...(C=(m=p.parameters)==null?void 0:m.docs)==null?void 0:C.source}}};const J=["Showcase"];export{p as Showcase,J as __namedExportsOrder,q as default};

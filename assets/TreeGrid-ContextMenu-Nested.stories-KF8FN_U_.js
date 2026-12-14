import{j as e}from"./index-Uoq9UM72.js";import{r as g}from"./index-D5jfS-9e.js";import{u as R,G as y,a as v,C as M,b as s}from"./useGridTheme-BZoikYbv.js";import{u as S}from"./useColumnReorder-EFwIKjJh.js";import{u as T}from"./useEdit-Yy-ADa60.js";import"./client-Spw3EFno.js";import{u as j}from"./useClipboard-DZ7jUPTE.js";import{u as b}from"./usePager-CPkKf2WC.js";import{u as E}from"./useContextMenu-D6IPJ7W1.js";import"./useToolbar-CXuugd8S.js";const a=["Alice","Brian","Carla","Devon"],d=["Open","In Progress","Done"],P=()=>{var u,c;const i=[];let o=1;for(let t=0;t<8;t++){const h={id:o++,name:`Epic ${t+1}`,owner:a[t%a.length],effort:40+t*5,status:d[t%d.length],children:[]};for(let n=0;n<3;n++){const p={id:o++,name:`Story ${t+1}.${n+1}`,owner:a[(t+n)%a.length],effort:8+n,status:d[(t+n+1)%d.length],children:[]};for(let r=0;r<3;r++)(u=p.children)==null||u.push({id:o++,name:`Task ${t+1}.${n+1}.${r+1}`,owner:a[(t+n+r)%a.length],effort:1+r,status:d[(t+r)%d.length]});(c=h.children)==null||c.push(p)}i.push(h)}return i},l=()=>{R("material");const i=g.useRef(null),o=g.useRef(null);o.current===null&&(o.current=P());const[u,c]=g.useState(0),[t,h]=g.useState("Child"),n={TreeDataModule:v,EditModule:T,ContextMenuModule:E,ClipboardModule:j,PagerModule:b,ReorderModule:S},p=()=>{c(r=>r+1)};return e.jsxs("div",{style:{padding:"20px"},children:[e.jsx("h1",{children:"TreeGrid Context Menu - Nested Children Mode"}),e.jsxs("p",{children:["Right-click a tree row for ",e.jsx("strong",{children:"Edit"}),", ",e.jsx("strong",{children:"Delete"}),",",e.jsx("strong",{children:" Select/Unselect Row"}),", ",e.jsx("strong",{children:"Expand / Collapse"}),",",e.jsx("strong",{children:" Expand All / Collapse All"}),", ",e.jsx("strong",{children:"Cut / Copy / Paste"})," and",e.jsx("strong",{children:" Indent / Outdent"}),". Indent and Outdent need ",e.jsx("code",{children:"ReorderModule"}),", which this sample loads; they are disabled when a move is not valid. Right-click a header cell for ",e.jsx("strong",{children:"Sort Ascending / Descending"})," and",e.jsx("strong",{children:" Auto Fit"}),". Right-click the pager for paging commands."]}),e.jsx("label",{htmlFor:"hierarchy-mode",children:"Hierarchy mode (Copy and Cut): "}),e.jsxs("select",{id:"hierarchy-mode",value:t,onChange:r=>h(r.target.value),children:[e.jsx("option",{value:"None",children:"None (target row only)"}),e.jsx("option",{value:"Parent",children:"Parent (target row and its parent)"}),e.jsx("option",{value:"Child",children:"Child (target row and all descendants)"}),e.jsx("option",{value:"Both",children:"Both (parent and descendants)"})]}),e.jsx(y,{ref:i,dataSource:o.current??[],isTreeMode:!0,treeColumnIndex:1,treeDataChildrenField:"children",editSettings:{allowAdd:!0,allowEdit:!0,allowDelete:!0,mode:"Normal"},contextMenuSettings:{enabled:!0,items:["Edit","Delete","SelectRow","UnselectRow","ClearRowSelection","ClearSelection","Expand","Collapse","ExpandAll","CollapseAll","Cut","Copy","Paste","Indent","Outdent"]},clipboardSettings:{enabled:!0,allowPaste:!0,allowCut:!0,allowRowCopy:!0,hierarchyMode:t},pageSettings:{enabled:!1,pageSize:30},sortSettings:{enabled:!0},selectionSettings:{enabled:!0,mode:"Multiple",type:"Row"},onDataChangeComplete:p,height:"520px",style:{marginTop:"12px"},modules:n,children:e.jsxs(M,{children:[e.jsx(s,{field:"id",headerText:"ID",isPrimaryKey:!0,width:80}),e.jsx(s,{field:"name",headerText:"Task",width:260}),e.jsx(s,{field:"owner",headerText:"Owner",width:120}),e.jsx(s,{field:"effort",headerText:"Effort (h)",width:110,textAlign:"Right"}),e.jsx(s,{field:"status",headerText:"Status",width:120})]})}),e.jsxs("div",{style:{marginTop:"16px"},children:[e.jsxs("h3",{children:["Source data (v",u,")"]}),e.jsx("pre",{style:{maxHeight:"220px",overflow:"auto",background:"#f6f8fa",padding:"12px"},children:JSON.stringify(o.current,null,2)})]})]})},U={title:"Grid/Tree ContextMenu/Nested Children",component:l};var m,x,f,C,w;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:`(): ReactElement => {
  useGridTheme('material');
  const gridRef: RefObject<GridRef> = useRef<GridRef>(null);
  const datasourceRef: MutableRefObject<Task[] | null> = useRef<Task[] | null>(null);
  if (datasourceRef.current === null) {
    datasourceRef.current = createSeedData();
  }
  const [previewVersion, setPreviewVersion] = useState<number>(0);
  const [hierarchyMode, setHierarchyMode] = useState<'None' | 'Parent' | 'Child' | 'Both'>('Child');
  const gridModules: Record<string, unknown> = {
    TreeDataModule,
    EditModule,
    ContextMenuModule,
    ClipboardModule,
    PagerModule,
    ReorderModule
  };
  const refreshPreview: () => void = (): void => {
    setPreviewVersion((version: number): number => version + 1);
  };
  return <div style={{
    padding: '20px'
  }}>\r
            <h1>TreeGrid Context Menu - Nested Children Mode</h1>\r
            <p>\r
                Right-click a tree row for <strong>Edit</strong>, <strong>Delete</strong>,\r
                <strong> Select/Unselect Row</strong>, <strong>Expand / Collapse</strong>,\r
                <strong> Expand All / Collapse All</strong>, <strong>Cut / Copy / Paste</strong> and\r
                <strong> Indent / Outdent</strong>. Indent and Outdent need <code>ReorderModule</code>, which this sample loads;\r
                they are disabled when a move is not valid.\r
                Right-click a header cell for <strong>Sort Ascending / Descending</strong> and\r
                <strong> Auto Fit</strong>. Right-click the pager for paging commands.\r
            </p>\r
            <label htmlFor='hierarchy-mode'>Hierarchy mode (Copy and Cut): </label>\r
            <select id='hierarchy-mode' value={hierarchyMode} onChange={(event: ChangeEvent<HTMLSelectElement>) => setHierarchyMode(event.target.value as 'None' | 'Parent' | 'Child' | 'Both')}>\r
                <option value='None'>None (target row only)</option>\r
                <option value='Parent'>Parent (target row and its parent)</option>\r
                <option value='Child'>Child (target row and all descendants)</option>\r
                <option value='Both'>Both (parent and descendants)</option>\r
            </select>\r
            <Grid ref={gridRef} dataSource={datasourceRef.current ?? []} isTreeMode={true} treeColumnIndex={1} treeDataChildrenField='children' editSettings={{
      allowAdd: true,
      allowEdit: true,
      allowDelete: true,
      mode: 'Normal'
    }} contextMenuSettings={{
      enabled: true,
      items: ['Edit', 'Delete', 'SelectRow', 'UnselectRow', 'ClearRowSelection', 'ClearSelection', 'Expand', 'Collapse', 'ExpandAll', 'CollapseAll', 'Cut', 'Copy', 'Paste', 'Indent', 'Outdent']
    }} clipboardSettings={{
      enabled: true,
      allowPaste: true,
      allowCut: true,
      allowRowCopy: true,
      hierarchyMode
    }} pageSettings={{
      enabled: false,
      pageSize: 30
    }} sortSettings={{
      enabled: true
    }} selectionSettings={{
      enabled: true,
      mode: 'Multiple',
      type: 'Row'
    }} onDataChangeComplete={refreshPreview} height='520px' style={{
      marginTop: '12px'
    }} modules={gridModules}>\r
                <Columns>\r
                    <Column field='id' headerText='ID' isPrimaryKey={true} width={80} />\r
                    <Column field='name' headerText='Task' width={260} />\r
                    <Column field='owner' headerText='Owner' width={120} />\r
                    <Column field='effort' headerText='Effort (h)' width={110} textAlign='Right' />\r
                    <Column field='status' headerText='Status' width={120} />\r
                </Columns>\r
            </Grid>\r
\r
            <div style={{
      marginTop: '16px'
    }}>\r
                <h3>Source data (v{previewVersion})</h3>\r
                <pre style={{
        maxHeight: '220px',
        overflow: 'auto',
        background: '#f6f8fa',
        padding: '12px'
      }}>\r
                    {JSON.stringify(datasourceRef.current, null, 2)}\r
                </pre>\r
            </div>\r
        </div>;
}`,...(f=(x=l.parameters)==null?void 0:x.docs)==null?void 0:f.source},description:{story:`TreeGrid Context Menu - Nested Children Mode.\r

Right-click a tree row to use the CRUD, selection, expansion and clipboard\r
commands; right-click a header cell for sort and auto-fit; right-click the\r
pager for paging. The preview block below the grid prints the authoritative\r
source after every mutation.\r

@returns {ReactElement} The TreeGrid context menu story`,...(w=(C=l.parameters)==null?void 0:C.docs)==null?void 0:w.description}}};const V=["TreeGridContextMenuNested"];export{l as TreeGridContextMenuNested,V as __namedExportsOrder,U as default};

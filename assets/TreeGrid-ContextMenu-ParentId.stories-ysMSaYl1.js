import{j as e}from"./index-Uoq9UM72.js";import{r as t}from"./index-D5jfS-9e.js";import{u as H,G,a as N,C as A,b as g}from"./useGridTheme-BZoikYbv.js";import{u as L}from"./useFilter-ORrpmtM-.js";import{u as O}from"./useToolbar-CXuugd8S.js";import{u as B}from"./useColumnReorder-EFwIKjJh.js";import{u as U}from"./useEdit-Yy-ADa60.js";import"./client-Spw3EFno.js";import{u as V}from"./useClipboard-DZ7jUPTE.js";import{u as $}from"./usePager-CPkKf2WC.js";import{u as K}from"./useContextMenu-D6IPJ7W1.js";import{u as _}from"./useColumnChooser-DT8_2F8q.js";const J=()=>{const i=[];let r=1;for(let o=0;o<4;o++){const c={id:r++,name:`Drive ${String.fromCharCode(65+o)}`,size:0,parentId:null};i.push(c);for(let a=0;a<3;a++){const u={id:r++,name:`Folder ${o+1}.${a+1}`,size:100+a*10,parentId:c.id};i.push(u);for(let l=0;l<3;l++)i.push({id:r++,name:`File ${o+1}.${a+1}.${l+1}`,size:1+l,parentId:u.id})}}return i},d=()=>{H("material");const i=t.useRef(null),r=t.useRef(null);r.current===null&&(r.current=J());const[o,c]=t.useState(0),[a,u]=t.useState("None"),[l,M]=t.useState(!0),[b,w]=t.useState(30),[m,I]=t.useState(!0),[h,R]=t.useState(!1),[s,k]=t.useState(!0),[C,j]=t.useState(!1),[x,P]=t.useState(!1),[p,T]=t.useState(!0),D={TreeDataModule:N,EditModule:U,ContextMenuModule:K,ClipboardModule:V,PagerModule:$,ToolbarModule:O,FilterModule:L,ColumnChooserModule:_,ReorderModule:B},F=[...s?["Add","Edit","Delete","Update","Cancel"]:[],...h?["Search"]:[],...C?["ColumnChooser"]:[]],z=()=>{c(n=>n+1)};return e.jsxs("div",{style:{padding:"20px"},children:[e.jsx("h1",{children:"TreeGrid Context Menu - Parent ID Mode"}),e.jsxs("p",{children:["The data source is a flat array where every record references its parent by ",e.jsx("code",{children:"parentId"}),". Right-click behaviour is identical to the nested-children sample, including ",e.jsx("strong",{children:"Indent / Outdent"}),", which need",e.jsx("code",{children:"ReorderModule"})," (loaded in this sample) and are disabled when a move is not valid."]}),e.jsxs("fieldset",{style:{marginBottom:"12px",padding:"10px 12px"},children:[e.jsx("legend",{children:e.jsx("strong",{children:"Feature controls"})}),e.jsx("label",{htmlFor:"hierarchy-mode",children:"Hierarchy mode (Copy and Cut): "}),e.jsxs("select",{id:"hierarchy-mode",value:a,onChange:n=>u(n.target.value),children:[e.jsx("option",{value:"None",children:"None (target row only)"}),e.jsx("option",{value:"Parent",children:"Parent (target row and its parent)"}),e.jsx("option",{value:"Child",children:"Child (target row and all descendants)"}),e.jsx("option",{value:"Both",children:"Both (parent and descendants)"})]}),e.jsxs("div",{style:{marginTop:"8px",display:"flex",flexWrap:"wrap",gap:"14px"},children:[e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:l,onChange:n=>M(n.target.checked)})," ","Paging"]}),e.jsxs("label",{children:["Page size:"," ",e.jsxs("select",{id:"page-size",value:b,disabled:!l,onChange:n=>w(Number(n.target.value)),children:[e.jsx("option",{value:10,children:"10"}),e.jsx("option",{value:30,children:"30"}),e.jsx("option",{value:100,children:"100"})]})]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:m,onChange:n=>I(n.target.checked)})," ","Sorting"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:h,onChange:n=>R(n.target.checked)})," ","Filtering and search"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:s,onChange:n=>k(n.target.checked)})," ","CRUD toolbar"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:C,onChange:n=>j(n.target.checked)})," ","Column chooser"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:x,onChange:n=>P(n.target.checked)})," ","Column reorder"]}),e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:p,onChange:n=>T(n.target.checked)})," ","Inline edit"]})]})]}),e.jsx(G,{ref:i,dataSource:r.current??[],isTreeMode:!0,treeColumnIndex:0,treeDataIdMapping:"id",treeDataParentIdField:"parentId",editSettings:{allowAdd:s&&p,allowEdit:s&&p,allowDelete:s,mode:"Normal"},toolbar:F,contextMenuSettings:{enabled:!0,items:["Edit","Delete","SelectRow","UnselectRow","ClearRowSelection","ClearSelection","Expand","Collapse","ExpandAll","CollapseAll","Cut","Copy","Paste","Indent","Outdent"]},clipboardSettings:{enabled:!0,allowPaste:!0,allowCut:!0,allowRowCopy:!0,hierarchyMode:a},pageSettings:{enabled:l,pageSize:b},sortSettings:{enabled:m},filterSettings:{enabled:h},reorderSettings:{enabled:x},selectionSettings:{enabled:!0,mode:"Multiple",type:"Row"},onDataChangeComplete:z,height:"520px",style:{marginTop:"12px"},modules:D,children:e.jsxs(A,{children:[e.jsx(g,{field:"id",headerText:"ID",isPrimaryKey:!0,width:80}),e.jsx(g,{field:"name",headerText:"Name",width:260}),e.jsx(g,{field:"size",headerText:"Size (KB)",width:110,textAlign:"Right"})]})}),e.jsxs("div",{style:{marginTop:"16px"},children:[e.jsxs("h3",{children:["Source data (v",o,")"]}),e.jsx("pre",{style:{maxHeight:"220px",overflow:"auto",background:"#f6f8fa",padding:"12px"},children:JSON.stringify(r.current,null,2)})]})]})},oe={title:"Grid/Tree ContextMenu/Parent ID",component:d};var f,v,S,y,E;d.parameters={...d.parameters,docs:{...(f=d.parameters)==null?void 0:f.docs,source:{originalSource:`(): ReactElement => {
  useGridTheme('material');
  const gridRef: RefObject<GridRef> = useRef<GridRef>(null);
  const datasourceRef: MutableRefObject<Folder[] | null> = useRef<Folder[] | null>(null);
  if (datasourceRef.current === null) {
    datasourceRef.current = createSeedData();
  }
  const [previewVersion, setPreviewVersion] = useState<number>(0);
  const [hierarchyMode, setHierarchyMode] = useState<HierarchyMode>('None');
  const [enablePaging, setEnablePaging] = useState<boolean>(true);
  const [pageSize, setPageSize] = useState<number>(30);
  const [enableSorting, setEnableSorting] = useState<boolean>(true);
  const [enableFiltering, setEnableFiltering] = useState<boolean>(false);
  const [enableCrud, setEnableCrud] = useState<boolean>(true);
  const [enableColumnChooser, setEnableColumnChooser] = useState<boolean>(false);
  const [enableColumnReorder, setEnableColumnReorder] = useState<boolean>(false);
  const [enableInlineEdit, setEnableInlineEdit] = useState<boolean>(true);
  const gridModules: Record<string, unknown> = {
    TreeDataModule,
    EditModule,
    ContextMenuModule,
    ClipboardModule,
    PagerModule,
    ToolbarModule,
    FilterModule,
    ColumnChooserModule,
    ReorderModule
  };
  const toolbar: (string | ToolbarItems)[] = [...(enableCrud ? ['Add', 'Edit', 'Delete', 'Update', 'Cancel'] : []), ...(enableFiltering ? ['Search'] : []), ...(enableColumnChooser ? ['ColumnChooser'] : [])];
  const refreshPreview: () => void = (): void => {
    setPreviewVersion((version: number): number => version + 1);
  };
  return <div style={{
    padding: '20px'
  }}>\r
            <h1>TreeGrid Context Menu - Parent ID Mode</h1>\r
            <p>\r
                The data source is a flat array where every record references its\r
                parent by <code>parentId</code>. Right-click behaviour is identical\r
                to the nested-children sample, including <strong>Indent / Outdent</strong>, which need\r
                <code>ReorderModule</code> (loaded in this sample) and are disabled when a move is not valid.\r
            </p>\r
\r
            <fieldset style={{
      marginBottom: '12px',
      padding: '10px 12px'
    }}>\r
                <legend><strong>Feature controls</strong></legend>\r
                <label htmlFor='hierarchy-mode'>Hierarchy mode (Copy and Cut): </label>\r
                <select id='hierarchy-mode' value={hierarchyMode} onChange={(event: ChangeEvent<HTMLSelectElement>) => setHierarchyMode(event.target.value as HierarchyMode)}>\r
                    <option value='None'>None (target row only)</option>\r
                    <option value='Parent'>Parent (target row and its parent)</option>\r
                    <option value='Child'>Child (target row and all descendants)</option>\r
                    <option value='Both'>Both (parent and descendants)</option>\r
                </select>\r
                <div style={{
        marginTop: '8px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px'
      }}>\r
                    <label>\r
                        <input type='checkbox' checked={enablePaging} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnablePaging(event.target.checked)} />\r
                        {' '}Paging\r
                    </label>\r
                    <label>\r
                        Page size:{' '}\r
                        <select id='page-size' value={pageSize} disabled={!enablePaging} onChange={(event: ChangeEvent<HTMLSelectElement>) => setPageSize(Number(event.target.value))}>\r
                            <option value={10}>10</option>\r
                            <option value={30}>30</option>\r
                            <option value={100}>100</option>\r
                        </select>\r
                    </label>\r
                    <label>\r
                        <input type='checkbox' checked={enableSorting} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnableSorting(event.target.checked)} />\r
                        {' '}Sorting\r
                    </label>\r
                    <label>\r
                        <input type='checkbox' checked={enableFiltering} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnableFiltering(event.target.checked)} />\r
                        {' '}Filtering and search\r
                    </label>\r
                    <label>\r
                        <input type='checkbox' checked={enableCrud} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnableCrud(event.target.checked)} />\r
                        {' '}CRUD toolbar\r
                    </label>\r
                    <label>\r
                        <input type='checkbox' checked={enableColumnChooser} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnableColumnChooser(event.target.checked)} />\r
                        {' '}Column chooser\r
                    </label>\r
                    <label>\r
                        <input type='checkbox' checked={enableColumnReorder} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnableColumnReorder(event.target.checked)} />\r
                        {' '}Column reorder\r
                    </label>\r
                    <label>\r
                        <input type='checkbox' checked={enableInlineEdit} onChange={(event: ChangeEvent<HTMLInputElement>) => setEnableInlineEdit(event.target.checked)} />\r
                        {' '}Inline edit\r
                    </label>\r
                </div>\r
            </fieldset>\r
\r
            <Grid ref={gridRef} dataSource={datasourceRef.current ?? []} isTreeMode={true} treeColumnIndex={0} treeDataIdMapping='id' treeDataParentIdField='parentId' editSettings={{
      allowAdd: enableCrud && enableInlineEdit,
      allowEdit: enableCrud && enableInlineEdit,
      allowDelete: enableCrud,
      mode: 'Normal'
    }} toolbar={toolbar} contextMenuSettings={{
      enabled: true,
      items: ['Edit', 'Delete', 'SelectRow', 'UnselectRow', 'ClearRowSelection', 'ClearSelection', 'Expand', 'Collapse', 'ExpandAll', 'CollapseAll', 'Cut', 'Copy', 'Paste', 'Indent', 'Outdent']
    }} clipboardSettings={{
      enabled: true,
      allowPaste: true,
      allowCut: true,
      allowRowCopy: true,
      hierarchyMode
    }} pageSettings={{
      enabled: enablePaging,
      pageSize
    }} sortSettings={{
      enabled: enableSorting
    }} filterSettings={{
      enabled: enableFiltering
    }} reorderSettings={{
      enabled: enableColumnReorder
    }} selectionSettings={{
      enabled: true,
      mode: 'Multiple',
      type: 'Row'
    }} onDataChangeComplete={refreshPreview} height='520px' style={{
      marginTop: '12px'
    }} modules={gridModules}>\r
                <Columns>\r
                    <Column field='id' headerText='ID' isPrimaryKey={true} width={80} />\r
                    <Column field='name' headerText='Name' width={260} />\r
                    <Column field='size' headerText='Size (KB)' width={110} textAlign='Right' />\r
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
}`,...(S=(v=d.parameters)==null?void 0:v.docs)==null?void 0:S.source},description:{story:`TreeGrid Context Menu - Parent ID Mode.\r

Same command surface as the nested-children sample, driven by a flat\r
self-referential data source (\`treeDataIdMapping\` + \`treeDataParentIdField\`).\r
The feature toggles below switch Grid features on and off so each one can be\r
checked against the tree: paging, sorting, filtering, CRUD, column chooser,\r
column reorder, inline edit and the clipboard hierarchy mode.\r

@returns {ReactElement} The TreeGrid context menu story`,...(E=(y=d.parameters)==null?void 0:y.docs)==null?void 0:E.description}}};const ie=["TreeGridContextMenuParentId"];export{d as TreeGridContextMenuParentId,ie as __namedExportsOrder,oe as default};

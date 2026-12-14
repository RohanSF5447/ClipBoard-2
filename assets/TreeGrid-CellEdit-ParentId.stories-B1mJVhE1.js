import{j as r}from"./index-Uoq9UM72.js";import{r as d}from"./index-D5jfS-9e.js";import{P as B,E as u,a as J,u as q,c as W,G as K}from"./useGridTheme-BZoikYbv.js";import{u as Y}from"./useFilter-ORrpmtM-.js";import{u as Q}from"./useToolbar-CXuugd8S.js";import{u as X}from"./useColumnReorder-EFwIKjJh.js";import{u as Z}from"./useEdit-Yy-ADa60.js";import"./client-Spw3EFno.js";import{u as ee}from"./useClipboard-DZ7jUPTE.js";import{u as te}from"./usePager-CPkKf2WC.js";import{u as re}from"./useContextMenu-D6IPJ7W1.js";const ne=["Active","On Leave","Planned","Retired"].map(t=>({status:t})),c=["Bengaluru","Chennai","Hyderabad","Mumbai","Pune","Singapore","Amsterdam"],oe=c.map(t=>({location:t})),C=t=>new Date(2024,0,1+t),le=t=>{if(!t)return"";const l=t instanceof Date?t:new Date(t),s=String(l.getMonth()+1).padStart(2,"0"),g=String(l.getDate()).padStart(2,"0");return`${s}/${g}/${l.getFullYear()}`},ae=()=>{const t=[];let l=1,s=0;const g=12;for(let o=0;o<g;o++){const m=l++;t.push({id:m,parentId:null,name:`Division ${o+1}`,lead:`Lead ${o+1}`,headcount:10+o,budget:1e5+o*25e3,joinedOn:C(s++),status:o%2===0?"Active":"Planned",isBillable:o%3!==0,location:c[o%c.length],email:`lead.${o+1}@example.com`});const f=3+o%4;for(let a=0;a<f;a++){const b=l++;t.push({id:b,parentId:m,name:`Team ${o+1}.${a+1}`,lead:`Lead ${o+1}.${a+1}`,headcount:3+a,budget:2e4+a*5e3,joinedOn:C(s++),status:a%3===0?"Active":"On Leave",isBillable:a%2===0,location:c[(o+a)%c.length],email:`lead.${o+1}.${a+1}@example.com`});const h=a%3===0?2:0;for(let i=0;i<h;i++)t.push({id:l++,parentId:b,name:`Squad ${o+1}.${a+1}.${i+1}`,lead:`Lead ${o+1}.${a+1}.${i+1}`,headcount:1+i,budget:5e3+i*1500,joinedOn:C(s++),status:"Active",isBillable:i%2===0,location:c[(o+a+i)%c.length],email:`lead.${o+1}.${a+1}.${i+1}@example.com`})}}return t},$={TreeDataModule:J,EditModule:Z,ToolbarModule:Q,FilterModule:Y,PagerModule:te,ReorderModule:X,ContextMenuModule:re,ClipboardModule:ee},G=[{field:"id",headerText:"ID",width:"70",type:"number",isPrimaryKey:!0},{field:"name",headerText:"Name",width:"200",validationRules:{required:!0,minLength:3}},{field:"lead",headerText:"Lead",width:"170"},{field:"headcount",headerText:"Head Count",width:"110",type:"number",edit:{type:u.NumericTextBox,params:{min:0,max:999,format:"n0"}}},{field:"budget",headerText:"Budget",width:"120",type:"number",edit:{type:u.NumericTextBox,params:{min:0,max:1e7,format:"n2"}}},{field:"joinedOn",headerText:"Joined On",width:"130",type:"date",edit:{type:u.DatePicker,params:{format:"mm/dd/yyyy"}}},{field:"status",headerText:"Status",width:"130",edit:{type:u.DropDownList,params:{dataSource:ne,fields:{value:"status",text:"status"}}}},{field:"isBillable",headerText:"Billable",width:"100",type:"boolean",edit:{type:u.CheckBox}},{field:"location",headerText:"Location",width:"130",edit:{type:u.DropDownList,params:{dataSource:oe,fields:{value:"location",text:"location"}}}},{field:"email",headerText:"Email",width:"220"}],p=(t={})=>{var I,T,j;q(t.builtInThemes??"material");const l=d.useRef(null),s=d.useRef(ae()),[g,o]=d.useState(0),[m,f]=d.useState(null),[a,b]=d.useState(null),[h,i]=d.useState(null),v=((I=t.editSettings)==null?void 0:I.mode)??"Cell",D=((T=t.dragAndDropSettings)==null?void 0:T.enabled)??!0,w=((j=t.contextMenuSettings)==null?void 0:j.enabled)??!0;d.useEffect(()=>{f(null)},[v]),d.useEffect(()=>{b(null)},[D]),d.useEffect(()=>{i(null)},[w]);const x=t.enableDarkMode??!1;d.useEffect(()=>{x?document.body.classList.add("dark","sf-dark-mode"):document.body.classList.remove("dark","sf-dark-mode")},[x]);const M=m??v,R=a??D,y=h??w,S=t.editScenario??"allowAll",H=t.isStrictMode??!1,E=t.enableRtl??!1,z=e=>{S==="lockLead"&&e.field==="lead"&&(e.cancel=!0),S==="lockBudget"&&e.field==="budget"&&(e.cancel=!0)},F=()=>{o(e=>e+1)},U={allowAdd:!0,allowEdit:!0,allowDelete:!0,...t.editSettings??{},mode:M},V={...t.dragAndDropSettings??{},enabled:R},_={items:["Edit","Delete","SelectRow","UnselectRow","ClearRowSelection","ClearSelection","Expand","Collapse","ExpandAll","CollapseAll","Cut","Copy","Paste"],...t.contextMenuSettings??{},enabled:y},k=()=>r.jsx(W,{dir:E?"rtl":"ltr",ripple:!0,children:r.jsx(K,{id:"treeGridCellEditParentId",ref:l,dataSource:s.current,columns:t.columns??G,isTreeMode:!0,treeColumnIndex:t.treeColumnIndex??1,treeDataIdMapping:"id",treeDataParentIdField:"parentId",editSettings:U,dragAndDropSettings:V,contextMenuSettings:_,clipboardSettings:{enabled:!0,allowPaste:!0,allowCut:!0},selectionSettings:t.selectionSettings??{enabled:!0,mode:"Multiple",type:"Row"},filterSettings:t.filterSettings??{enabled:!0},sortSettings:t.sortSettings??{enabled:!0},pageSettings:t.pageSettings??{enabled:!0,pageSize:8,pageSizeMode:B.Root},enableHover:t.enableHover??!0,enableRtl:E,gridLines:t.gridLines??"Default",width:t.width??"100%",toolbar:t.toolbar??["Add","Edit","Delete","Update","Cancel","Search"],onCellEditStart:S==="allowAll"?void 0:z,onDataChangeComplete:F,height:t.height??"520px",style:{marginTop:"12px"},modules:t.modules??$})});return r.jsxs("div",{className:x?"dark sf-dark-mode":"",children:[r.jsx("h3",{children:"TreeGrid Cell Edit - Parent ID"}),r.jsx("p",{style:{marginBottom:"12px"},children:"Double-click a cell to edit it in place. Switch between Cell and Normal edit modes, drag rows to reorder or reparent, right-click for the context menu, or use the programmatic controls below."}),r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"12px",alignItems:"center",marginBottom:"12px"},children:[r.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[r.jsx("span",{children:"Edit Mode:"}),r.jsxs("select",{value:M,onChange:e=>f(e.target.value),children:[r.jsx("option",{value:"Cell",children:"Cell"}),r.jsx("option",{value:"Normal",children:"Normal"})]})]}),r.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[r.jsx("input",{type:"checkbox",checked:R,onChange:e=>b(e.target.checked)}),r.jsx("span",{children:"Row Drag & Drop"})]}),r.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:"6px"},children:[r.jsx("input",{type:"checkbox",checked:y,onChange:e=>i(e.target.checked)}),r.jsx("span",{children:"Context Menu"})]}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.expandAll)==null||n.call(e)},children:"Expand All"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.collapseAll)==null||n.call(e)},children:"Collapse All"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.clearSelection)==null||n.call(e)},children:"Clear Selection"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.clearFilter)==null||n.call(e)},children:"Clear Filter"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.clearSort)==null||n.call(e)},children:"Clear Sort"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.editCell)==null||n.call(e,1,"name")},children:"Edit Cell (ID 1: Name)"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.saveCellChanges)==null||n.call(e)},children:"Save Cell Edit"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.cancelCellChanges)==null||n.call(e)},children:"Cancel Cell Edit"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.addRecord)==null||n.call(e,{id:Date.now(),parentId:null,name:"New Division",lead:"New Lead",headcount:5,budget:5e4,joinedOn:new Date(2024,0,1),status:"Active",isBillable:!0,location:"Bengaluru",email:"new@example.com"},0)},children:"Add Record"}),r.jsx("button",{type:"button",onClick:()=>{var e,n;(n=(e=l.current)==null?void 0:e.deleteRecord)==null||n.call(e)},children:"Delete Selected"})]}),H?r.jsx(d.StrictMode,{children:k()}):k(),r.jsx("h3",{style:{marginTop:"24px"},children:"Current dataSource (source of truth)"}),r.jsx("pre",{"data-testid":"source-preview",style:{background:"#f5f5f5",padding:"12px",borderRadius:"6px",maxHeight:"260px",overflow:"auto",fontSize:"12px"},children:JSON.stringify((s.current??[]).map(e=>({...e,joinedOn:le(e.joinedOn)})),null,2)},g)]})},xe={title:"Grid/Tree Cell Edit/Parent ID",component:p,args:{treeColumnIndex:1,editSettings:{allowAdd:!0,allowEdit:!0,allowDelete:!0,mode:"Cell"},pageSettings:{enabled:!0,pageSize:8,pageSizeMode:B.Root},sortSettings:{enabled:!0},filterSettings:{enabled:!0},dragAndDropSettings:{enabled:!0},contextMenuSettings:{enabled:!0,items:["Edit","Delete","SelectRow","UnselectRow","ClearRowSelection","ClearSelection","Expand","Collapse","ExpandAll","CollapseAll","Cut","Copy","Paste"]},selectionSettings:{enabled:!0,mode:"Multiple",type:"Row"},height:"520px",enableHover:!0,enableRtl:!1,gridLines:"Default",width:"100%",modules:$,columns:G,toolbar:["Add","Edit","Delete","Update","Cancel","Search"],editScenario:"allowAll",builtInThemes:"material",isStrictMode:!1,enableDarkMode:!1},argTypes:{treeColumnIndex:{control:"number"},editSettings:{control:"object"},pageSettings:{control:"object"},sortSettings:{control:"object"},filterSettings:{control:"object"},dragAndDropSettings:{control:"object"},contextMenuSettings:{control:"object"},selectionSettings:{control:"object"},height:{control:"text"},enableHover:{control:"boolean"},enableRtl:{control:"boolean"},gridLines:{control:"select",options:["Default","Both","Horizontal","Vertical","None"]},width:{control:"text"},modules:{control:"object"},columns:{control:"object"},toolbar:{control:"multi-select",options:["Add","Edit","Delete","Update","Cancel","Search"]},editScenario:{control:"select",options:["allowAll","lockLead","lockBudget"]},builtInThemes:{control:"select",options:["material","bootstrap","tailwind"]},isStrictMode:{control:"boolean"},enableDarkMode:{control:"boolean"}}};var O,A,P,L,N;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`(args: Record<string, any> = {}): React.ReactElement => {
  useGridTheme(args.builtInThemes ?? 'material');
  const gridRef: React.RefObject<GridRef | null> = useRef<GridRef | null>(null);
  const datasourceRef: React.RefObject<Region[]> = useRef<Region[]>(createSeedData());
  const [previewVersion, setPreviewVersion] = useState<number>(0);
  const [editModeOverride, setEditModeOverride] = useState<EditMode | null>(null);
  const [rowDragDropOverride, setRowDragDropOverride] = useState<boolean | null>(null);
  const [contextMenuOverride, setContextMenuOverride] = useState<boolean | null>(null);
  const argsEditMode: EditMode = args.editSettings?.mode ?? 'Cell';
  const argsRowDragDrop: boolean = args.dragAndDropSettings?.enabled ?? true;
  const argsContextMenu: boolean = args.contextMenuSettings?.enabled ?? true;
  useEffect((): void => {
    setEditModeOverride(null);
  }, [argsEditMode]);
  useEffect((): void => {
    setRowDragDropOverride(null);
  }, [argsRowDragDrop]);
  useEffect((): void => {
    setContextMenuOverride(null);
  }, [argsContextMenu]);
  const enableDarkMode: boolean = args.enableDarkMode ?? false;
  useEffect((): void => {
    if (enableDarkMode) {
      document.body.classList.add('dark', 'sf-dark-mode');
    } else {
      document.body.classList.remove('dark', 'sf-dark-mode');
    }
  }, [enableDarkMode]);
  const editMode: EditMode = editModeOverride ?? argsEditMode;
  const enableRowDragDrop: boolean = rowDragDropOverride ?? argsRowDragDrop;
  const enableContextMenu: boolean = contextMenuOverride ?? argsContextMenu;
  const editScenario: 'allowAll' | 'lockLead' | 'lockBudget' = args.editScenario ?? 'allowAll';
  const isStrictMode: boolean = args.isStrictMode ?? false;
  const enableRtl: boolean = args.enableRtl ?? false;
  const onCellEditStart = (event: CellEditEvent<Region>): void => {
    if (editScenario === 'lockLead' && event.field === 'lead') {
      event.cancel = true;
    }
    if (editScenario === 'lockBudget' && event.field === 'budget') {
      event.cancel = true;
    }
  };
  const refreshPreview: () => void = (): void => {
    setPreviewVersion((version: number): number => version + 1);
  };
  const effectiveEditSettings = {
    allowAdd: true,
    allowEdit: true,
    allowDelete: true,
    ...(args.editSettings ?? {}),
    mode: editMode
  };
  const effectiveDragDropSettings = {
    ...(args.dragAndDropSettings ?? {}),
    enabled: enableRowDragDrop
  };
  const effectiveContextMenuSettings = {
    items: ['Edit', 'Delete', 'SelectRow', 'UnselectRow', 'ClearRowSelection', 'ClearSelection', 'Expand', 'Collapse', 'ExpandAll', 'CollapseAll', 'Cut', 'Copy', 'Paste'],
    ...(args.contextMenuSettings ?? {}),
    enabled: enableContextMenu
  };
  const renderGrid = (): React.ReactElement => <Provider dir={enableRtl ? 'rtl' : 'ltr'} ripple={true}>\r
            <Grid id="treeGridCellEditParentId" ref={gridRef} dataSource={datasourceRef.current} columns={args.columns ?? defaultColumns} isTreeMode={true} treeColumnIndex={args.treeColumnIndex ?? 1} treeDataIdMapping="id" treeDataParentIdField="parentId" editSettings={effectiveEditSettings} dragAndDropSettings={effectiveDragDropSettings} contextMenuSettings={effectiveContextMenuSettings} clipboardSettings={{
      enabled: true,
      allowPaste: true,
      allowCut: true
    }} selectionSettings={args.selectionSettings ?? {
      enabled: true,
      mode: 'Multiple',
      type: 'Row'
    }} filterSettings={args.filterSettings ?? {
      enabled: true
    }} sortSettings={args.sortSettings ?? {
      enabled: true
    }} pageSettings={args.pageSettings ?? {
      enabled: true,
      pageSize: 8,
      pageSizeMode: PageSizeMode.Root
    }} enableHover={args.enableHover ?? true} enableRtl={enableRtl} gridLines={args.gridLines ?? 'Default'} width={args.width ?? '100%'} toolbar={args.toolbar ?? ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'Search']} onCellEditStart={editScenario === 'allowAll' ? undefined : onCellEditStart} onDataChangeComplete={refreshPreview} height={args.height ?? '520px'} style={{
      marginTop: '12px'
    }} modules={args.modules ?? gridModules} />\r
        </Provider>;
  return <div className={enableDarkMode ? 'dark sf-dark-mode' : ''}>\r
            <h3>TreeGrid Cell Edit - Parent ID</h3>\r
            <p style={{
      marginBottom: '12px'
    }}>\r
                Double-click a cell to edit it in place. Switch between Cell and Normal edit modes,\r
                drag rows to reorder or reparent, right-click for the context menu, or use the\r
                programmatic controls below.\r
            </p>\r
            <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: '12px',
      alignItems: 'center',
      marginBottom: '12px'
    }}>\r
                <label style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
      }}>\r
                    <span>Edit Mode:</span>\r
                    <select value={editMode} onChange={(e: React.ChangeEvent<HTMLSelectElement>): void => setEditModeOverride(e.target.value as EditMode)}>\r
                        <option value="Cell">Cell</option>\r
                        <option value="Normal">Normal</option>\r
                    </select>\r
                </label>\r
                <label style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
      }}>\r
                    <input type="checkbox" checked={enableRowDragDrop} onChange={(e: React.ChangeEvent<HTMLInputElement>): void => setRowDragDropOverride(e.target.checked)} />\r
                    <span>Row Drag &amp; Drop</span>\r
                </label>\r
                <label style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px'
      }}>\r
                    <input type="checkbox" checked={enableContextMenu} onChange={(e: React.ChangeEvent<HTMLInputElement>): void => setContextMenuOverride(e.target.checked)} />\r
                    <span>Context Menu</span>\r
                </label>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.expandAll?.();
      }}>\r
                    Expand All\r
                </button>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.collapseAll?.();
      }}>\r
                    Collapse All\r
                </button>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.clearSelection?.();
      }}>\r
                    Clear Selection\r
                </button>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.clearFilter?.();
      }}>\r
                    Clear Filter\r
                </button>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.clearSort?.();
      }}>\r
                    Clear Sort\r
                </button>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.editCell?.(1, 'name');
      }}>\r
                    Edit Cell (ID 1: Name)\r
                </button>\r
                <button type="button" onClick={(): void => {
        void gridRef.current?.saveCellChanges?.();
      }}>\r
                    Save Cell Edit\r
                </button>\r
                <button type="button" onClick={(): void => {
        void gridRef.current?.cancelCellChanges?.();
      }}>\r
                    Cancel Cell Edit\r
                </button>\r
                <button type="button" onClick={(): void => {
        gridRef.current?.addRecord?.({
          id: Date.now(),
          parentId: null,
          name: 'New Division',
          lead: 'New Lead',
          headcount: 5,
          budget: 50000,
          joinedOn: new Date(2024, 0, 1),
          status: 'Active',
          isBillable: true,
          location: 'Bengaluru',
          email: 'new@example.com'
        }, 0);
      }}>\r
                    Add Record\r
                </button>\r
                <button type="button" onClick={(): void => {
        void gridRef.current?.deleteRecord?.();
      }}>\r
                    Delete Selected\r
                </button>\r
            </div>\r
            {isStrictMode ? <StrictMode>{renderGrid()}</StrictMode> : renderGrid()}\r
\r
            <h3 style={{
      marginTop: '24px'
    }}>Current dataSource (source of truth)</h3>\r
            <pre data-testid="source-preview" key={previewVersion} style={{
      background: '#f5f5f5',
      padding: '12px',
      borderRadius: '6px',
      maxHeight: '260px',
      overflow: 'auto',
      fontSize: '12px'
    }}>\r
                {JSON.stringify((datasourceRef.current ?? []).map((region: Region): Record<string, unknown> => ({
        ...region,
        joinedOn: formatDate(region.joinedOn)
      })), null, 2)}\r
            </pre>\r
        </div>;
}`,...(P=(A=p.parameters)==null?void 0:A.docs)==null?void 0:P.source},description:{story:`The TreeGrid Cell Edit story for the parent-ID mode.\r

Double-click a cell to edit it in place. The committed value is written into\r
the authoritative hierarchical source, so it survives paging, filtering,\r
sorting and row drag-and-drop. The source preview below the grid shows the\r
authoritative collection.\r

The grid carries one column per editor type, so a single cell edit can be\r
verified against every editor the Cell Edit Form supports: a text box, a\r
numeric text box, a date picker, a drop-down list and a check box.\r

@returns {React.ReactElement} The story element.`,...(N=(L=p.parameters)==null?void 0:L.docs)==null?void 0:N.description}}};const Se=["TreeGridCellEditParentId"];export{p as TreeGridCellEditParentId,Se as __namedExportsOrder,xe as default};

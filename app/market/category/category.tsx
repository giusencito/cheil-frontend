/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { TableComponent } from "@/app/components/table/tableComponent"
import { IButtonGroup, IColumn } from "@/app/interfaces/table/ITable"
import { Button, Tooltip } from "@fluentui/react-components";
import {
  BookSearch24Filled,
  Delete20Regular,
  Edit20Regular,
} from "@fluentui/react-icons";
import { UseCategory } from "./useCategory";
import { Panel } from "@/app/components/panel/panel";
import { PanelNewCategory } from "./newCategory/panelNewCategory";
import { PanelUpdateCategory } from "./updateCategory/panelUpdateCategory";
import { ICategory } from "@/app/interfaces/category/ICategory";
import { PanelDeleteCategory } from "./deleteCategory/panelDeleteCategory";
import { PanelObtainCategory } from "./obtainCategory/panelObtainCategory";
export const Category = () =>{
   const {open,setOpen,items,loading,pagination,getList,refresh,openEdit,setOpenEdit,setCategory,category,openDelete,setOpenDelete,
    openObtain,setOpenObtain,id,setId
   } = UseCategory()
    const leftButtons:IButtonGroup[] = [
    {
      onClick: () => {
        setOpen(true);
      },
      text: "Add",
    },
    {
      onClick:refresh,
      text: "Refresh",
    }
    ]
     const columns: IColumn[] = [
    {
      key: "num",
      name: "N°",
      minWidth: "20px",
    },
    {
      key: "name",
      name: "Nombre",
      minWidth: "120px",
    },
    {
      key: "code",
      name: "Codigo",
      minWidth: "120px",
    },
    {
      key: "render",
      name: "Opciones",
      minWidth: "120px",
      onRender: (item: any) => renderOpciones(item),
    },
  ];
  function renderOpciones(item: ICategory) {
    return (
      <>
        <Tooltip  content="Editar" relationship={"label"}>
          <Button
            style={{ fontSize: "17px" }}
            appearance="transparent"
            icon={<Edit20Regular />}
            onClick={() => {
              setOpenEdit(true)
              setCategory(item)
            }}
          />
        </Tooltip>
        <Tooltip  content="Eliminar" relationship={"label"}>
          <Button
            style={{ fontSize: "17px" }}
            appearance="transparent"
            icon={<Delete20Regular />}
            onClick={() => {
              setOpenDelete(true)
               setCategory(item)
            }}
          />
        </Tooltip>
        <Tooltip  content="Más" relationship={"label"}>
          <Button
            style={{ fontSize: "17px" }}
            appearance="transparent"
            icon={<BookSearch24Filled />}
            onClick={() => {
              setOpenObtain(true)
               setId(item.id)
            }}
          />
        </Tooltip>
        
      </>
    );
  }
    return (
        <>
        <TableComponent data={items} isLoading={loading}
        pagination={pagination}
        leftButtons={leftButtons}
        column = {columns}
        />
        <PanelNewCategory openPanel={open} closePanel={setOpen} reload={getList}/>
        <PanelUpdateCategory openPanel={openEdit} closePanel={setOpenEdit} reload={getList} category={category}/>
        <PanelDeleteCategory openPanel={openDelete} closePanel={setOpenDelete} reload={getList} category={category}/>
         <PanelObtainCategory openPanel={openObtain} closePanel={setOpenObtain} reload={getList} categoryId={id}/>
        </>
    )
}
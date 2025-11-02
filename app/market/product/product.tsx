import { IButtonGroup, IColumn } from "@/app/interfaces/table/ITable";
import { UseProduct } from "./useProduct"
import { IProduct } from "@/app/interfaces/product/IProduct";
import { Button, Tooltip } from "@fluentui/react-components";
import { BookSearch24Filled, Delete20Regular, Edit20Regular } from "@fluentui/react-icons";
import { TableComponent } from "@/app/components/table/tableComponent";
import { PanelNewProduct } from "./newProduct/panelNewProduct";
import { PanelUpdateCategory } from "../category/updateCategory/panelUpdateCategory";
import { PanelUpdateProduct } from "./updateProduct/panelUpdateProduct";
import { PanelDeleteProduct } from "./deleteProduct/panelDeleteProduct";
import { PanelObtainProduct } from "./obtainProduct/panelObtainProduct";

export const Product = () => {
    const {open,openEdit,items,loading,pagination,getList,setOpen,refresh,setOpenEdit,product,setProduct,openDelete,setOpenDelete,setOpenObtain,setId,openObtain,id} = UseProduct()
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
          key: "descripcion",
          name: "Descripción",
          minWidth: "120px",
        },
         {
          key: "price",
          name: "price",
          minWidth: "120px",
        },
          {
          key: "stock",
          name: "stock",
          minWidth: "120px",
        },
        {
          key: "categoryName",
          name: "Categoria",
          minWidth: "120px",
        },
        {
          key: "render",
          name: "Opciones",
          minWidth: "120px",
          onRender: (item: IProduct) => renderOpciones(item),
        },
      ];
      function renderOpciones(item: IProduct) {
        return (
          <>
            <Tooltip  content="Editar" relationship={"label"}>
              <Button
                style={{ fontSize: "17px" }}
                appearance="transparent"
                icon={<Edit20Regular />}
                onClick={() => {
                  setOpenEdit(true)
                  setProduct(item)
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
                   setProduct(item)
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
                      <PanelNewProduct openPanel={open} closePanel={setOpen} reload={getList}/>
                      <PanelUpdateProduct openPanel={openEdit} closePanel={setOpenEdit} reload={getList} product={product}/>
                     <PanelDeleteProduct openPanel={openDelete} closePanel={setOpenDelete} reload={getList} product={product}/>
                      <PanelObtainProduct openPanel={openObtain} closePanel={setOpenObtain} reload={getList} productId={id}/>
                     
              </>
          )
}
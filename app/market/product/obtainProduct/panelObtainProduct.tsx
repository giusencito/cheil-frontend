import { IOpenPanel } from "@/app/interfaces/base/IBase"
import { usePanelObtainProduct } from "./usePanelObtainProduct"
import { Panel } from "@/app/components/panel/panel"
import { Label } from "@fluentui/react-components"

export interface IPanelObtainProduct extends IOpenPanel {
    productId: string
}
export const PanelObtainProduct = (props: IPanelObtainProduct) => {
    const {loading,status,message,response,reset} = usePanelObtainProduct(props)
       return (
           <Panel isOpen={props.openPanel} onDismiss={reset} textHeader={"Información Producto"} loading={loading} status={status} message={message} sendButton={""} send={() => { }} >
               <div style={{
                   display: "flex",
                   flexDirection: "column",
                   width: "100%",
               }}>
                   <Label>Nombre: {response ? response.name : ""}</Label>
                   <Label>Descripción: {response && response.descripcion ? response.descripcion : ""}</Label>
                   <Label>Precio: {response ? response.price : ""}</Label>
                   <Label>Stock: {response ? response.stock : ""}</Label>
                   <Label>Categoria: {response ? response.categoryName : ""}</Label>
                   <Label>Creador Por: {response ? response.createdBy : ""}</Label>
                   <Label>Creado en : {response ? response.createdAt : ""}</Label>
               </div>
           </Panel>
       )
}
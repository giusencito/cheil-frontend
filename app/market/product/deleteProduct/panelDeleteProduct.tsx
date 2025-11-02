import { Body1 } from "@fluentui/react-components";
import { IPanelUpdateProduct } from "../updateProduct/panelUpdateProduct";
import { UsePanelDeleteProduct } from "./usePanelDeleteProduct";
import { Panel } from "@/app/components/panel/panel";

export const PanelDeleteProduct = (props:IPanelUpdateProduct) =>{
    const {deleteCategory,loading,status,message,reset} = UsePanelDeleteProduct(props)
      
      return (
           <Panel isOpen={props.openPanel} textHeader={"Eliminar Producto"} loading={loading} 
                     status={status} message={message} onDismiss={reset}
                     sendButton={"Eliminar"} send={deleteCategory}>
                         <Body1>
                             ¿Desea
                            eliminar la categoria: {props.product.name}?
                          </Body1>
                     </Panel> 
      )
}
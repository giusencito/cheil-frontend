import { Panel } from "@/app/components/panel/panel"
import { IPanelUpdateCategory } from "../updateCategory/panelUpdateCategory"
import { UsePanelDeleteCategory } from "./userPanelDeleteCategory"
import { Body1 } from "@fluentui/react-components"

export const PanelDeleteCategory = (props: IPanelUpdateCategory) => {
       const {deleteCategory,loading,status,message,reset} = UsePanelDeleteCategory(props)
    
    return (
         <Panel isOpen={props.openPanel} textHeader={"Eliminar Categoria"} loading={loading} 
                   status={status} message={message} onDismiss={reset}
                   sendButton={"Eliminar"} send={deleteCategory}>
                       <Body1>
                           ¿Desea
                          eliminar la categoria: {props.category.name}?
                        </Body1>
                   </Panel> 
    )
}
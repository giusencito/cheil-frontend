import { IOpenPanel } from "@/app/interfaces/base/IBase";
import { ICategory } from "@/app/interfaces/category/ICategory";
import { UsePanelUpdateCategory } from "./usePanelUpdateCategory";
import { Panel } from "@/app/components/panel/panel";
import { InputBase } from "@/app/components/input/input";

export interface IPanelUpdateCategory extends IOpenPanel {
    category: ICategory
}
export const PanelUpdateCategory = (props: IPanelUpdateCategory) =>{
   const {putEdit,loading,status,message,reset,onChangeInput} = UsePanelUpdateCategory(props)
   return (
           <Panel isOpen={props.openPanel} textHeader={"Actualizar Categoria"} loading={loading} 
           status={status} message={message} onDismiss={reset}
           sendButton={"Actualizar"} send={putEdit}>
               <InputBase text="Nombre de Categoria" onChange={(ev,data)=>onChangeInput(ev, "name")} defaultValue={props.category.name}/>
               <InputBase text="Codigo de Categoria" onChange={(ev,data)=>onChangeInput(ev, "code")} defaultValue={props.category.code}/>
           </Panel> 
       )
}
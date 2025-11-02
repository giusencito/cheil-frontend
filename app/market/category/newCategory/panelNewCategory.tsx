"use client";

import { Panel } from "@/app/components/panel/panel"
import { IOpenPanel } from "@/app/interfaces/base/IBase"
import { UsePanelNewCategory } from "./usePanelNewCategory"
import { InputBase } from "@/app/components/input/input"

export const PanelNewCategory = (props:IOpenPanel) =>{
    const {loading,status,message,createCategory,onChangeInput,disableForm,closePanel} = UsePanelNewCategory(props)
    return (
        <Panel isOpen={props.openPanel} textHeader={"Nueva Categoria"} loading={loading} 
        status={status} message={message} onDismiss={closePanel}
        sendButton={"Crear"} send={createCategory} disabled={disableForm}>
            <InputBase text="Nombre de Categoria" onChange={(ev,data)=>onChangeInput(ev, "name")}/>
            <InputBase text="Codigo de Categoria" onChange={(ev,data)=>onChangeInput(ev, "code")}/>
        </Panel> 
    )
}
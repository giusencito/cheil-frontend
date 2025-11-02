import { Panel } from "@/app/components/panel/panel"
import { IOpenPanel } from "@/app/interfaces/base/IBase"
import { ICategory, IObtainCategory } from "@/app/interfaces/category/ICategory"
import { Label } from "@fluentui/react-components"
import { usePanelObtainCategory } from "./usePanelObtainCategory"
import { InputBase } from "@/app/components/input/input"

export interface IPanelObtainCategory extends IOpenPanel {
    categoryId: string
}
export const PanelObtainCategory = (props: IPanelObtainCategory) =>{
    const {loading,status,message,response,reset} = usePanelObtainCategory(props)
    return (
        <Panel isOpen={props.openPanel} onDismiss={reset} textHeader={"Información Categoria"} loading={loading} status={status} message={message} sendButton={""} send={() => { }} >
            <div style={{
                display: "flex",
                flexDirection: "column",
                width: "100%",
            }}>
                <Label>Nombre: {response ? response.name : ""}</Label>
                <Label>Codigo: {response ? response.code : ""}</Label>
                <Label>Creador Por: {response ? response.createdBy : ""}</Label>
                <Label>Creado en : {response ? response.createdAt : ""}</Label>
            </div>
        </Panel>
    )
}
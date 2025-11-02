/* eslint-disable react/jsx-no-undef */
import { IOpenPanel } from "@/app/interfaces/base/IBase"
import { IProduct } from "@/app/interfaces/product/IProduct"
import { UsePanelUpdateProduct } from "./usePanelUpdateProduct"
import { Panel } from "@/app/components/panel/panel"
import { InputBase } from "@/app/components/input/input"
import { Combobox, Field, Option } from "@fluentui/react-components"

export interface IPanelUpdateProduct extends IOpenPanel {
    product: IProduct
}
export const PanelUpdateProduct = (props:IPanelUpdateProduct) => {
    const { putEdit, loading, status, message, reset, onChangeInput,comboCategory,onOptionSelect,setSearch ,request} = UsePanelUpdateProduct(props)
    return (
        <Panel isOpen={props.openPanel} textHeader={"Actualizar Producto"} loading={loading}
            status={status} message={message} onDismiss={reset}
            sendButton={"Actualizar"} send={putEdit}>
            <InputBase text="Nombre de Producto" onChange={(ev, data) => onChangeInput(ev, "name")} defaultValue={props.product.name}/>
            <InputBase text="Descripción de Producto" onChange={(ev, data) => onChangeInput(ev, "descripcion")} defaultValue={props.product.descripcion}/>
            <InputBase text="Precio de Producto" type="number" onChange={(ev, data) => onChangeInput(ev, "price")}  defaultValue={props.product.price.toString()}/>
            <InputBase text="Stock de Producto" type="number" onChange={(ev, data) => onChangeInput(ev, "stock")} defaultValue={props.product.stock.toString()}/>
            <Field label="Categoria" >
                              <Combobox
                                
                                style={{ minWidth: "100%" }}
                                selectedOptions={[request.categoryId]}
                                onOptionSelect={onOptionSelect}
                                onChange={(event)=>{
                                   setSearch( event.target.value)
                                }}                    
                              >
                                {comboCategory.map((option) => (
                                  <Option key={option.key} value={option.key}>
                                  {option.text}
                                  </Option>
                                ))}
                              </Combobox>
                            </Field>
        </Panel>
    )
}

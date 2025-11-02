/* eslint-disable react/jsx-no-undef */
import { Panel } from "@/app/components/panel/panel";
import { IOpenPanel } from "@/app/interfaces/base/IBase";
import { UsePanelNewProduct } from "./usePanelNewProduct";
import { InputBase } from "@/app/components/input/input";
import { Combobox, Field, Label, Option } from "@fluentui/react-components";

export const PanelNewProduct = (props: IOpenPanel) => {
  const { loading, status, message, createCategory, onChangeInput, disableForm, closePanel, setSearch, comboCategory, onOptionSelect } = UsePanelNewProduct(props)
  return (
    <Panel isOpen={props.openPanel} textHeader={"Nuevo Producto"} loading={loading}
      status={status} message={message} onDismiss={closePanel}
      sendButton={"Crear"} send={createCategory} disabled={disableForm}>
      <InputBase text="Nombre de Producto" onChange={(ev, data) => onChangeInput(ev, "name")} />
      <InputBase text="Descripción de Producto" onChange={(ev, data) => onChangeInput(ev, "descripcion")} />
      <InputBase text="Precio de Producto" type="number" onChange={(ev, data) => onChangeInput(ev, "price")} />
      <InputBase text="Stock de Producto" type="number" onChange={(ev, data) => onChangeInput(ev, "stock")} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
        }}
      >
        <Label
          style={{ paddingBottom: "1.5%" }}
          weight={"semibold"}
        >Categoria</Label>
        <Combobox

          style={{ minWidth: "100%" }}
          onOptionSelect={onOptionSelect}
          onChange={(event) => {
            setSearch(event.target.value)
          }}
        >
          {comboCategory.map((option) => (
            <Option key={option.key} value={option.key}>
              {option.text}
            </Option>
          ))}
        </Combobox>
      </div>
          </Panel> 
      )
}

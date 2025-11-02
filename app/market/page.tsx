"use client";
import { Button } from "@fluentui/react-components";
import { TabListComponent } from "../components/tab/tabListComponent";
import { ITab } from "../interfaces/tab/ITab";
import { Category } from "./category/category";
import { Product } from "./product/product";
import {  PowerRegular } from "@fluentui/react-icons";
import { useMarket } from "./useMarket";

export default function Market()  { 
    const {logout}=useMarket()
     const tabList: ITab[] = [
    {text: "categorias",
    children:(
       <Category/>
    )
    },
    {  text: "productos",
    children:(
        <Product/>
    )
    }
]

return (
    <>
    <Button appearance="primary" icon={<PowerRegular/>} onClick={logout}>Cerrar Sesión</Button>
    <TabListComponent
            tabList={tabList}
          />
    </>
)
}
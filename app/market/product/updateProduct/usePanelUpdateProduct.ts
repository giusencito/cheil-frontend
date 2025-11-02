/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { IPanelUpdateProduct } from "./panelUpdateProduct";
import { codeAnswer, IItemComboBaseDTO } from "@/app/interfaces/base/IBase";
import { IUpdateProduct } from "@/app/interfaces/product/IProduct";
import ProductService from "@/app/services/product.service";
import { IFilter } from "@/app/interfaces/table/ITable";
import CategoryService from "@/app/services/category.service";
import { OptionOnSelectData, SelectionEvents } from "@fluentui/react-components";

export const UsePanelUpdateProduct = (props:IPanelUpdateProduct) =>{
      const [loading, setLoading] = useState(false);
       const [status,setStatus]=useState<codeAnswer>(0)
       const [message,setMessage]=useState<string>("")
       const [request,setRequest]=useState<IUpdateProduct>({name:"",descripcion:"",id:"",price:0,categoryId:"",stock:0})
       const [search,setSearch]=useState<string>("")
        const [comboCategory, setComboCategory] = useState<IItemComboBaseDTO[]>([]);
          
        useEffect(()=>{
       if(props.openPanel){
            setRequest({...request,name:props.product.name,descripcion:props.product.descripcion,id:props.product.id,
                price:props.product.price,categoryId:props.product.categoryId,stock:props.product.stock
            })
            combo(search)
         }
       },[props.openPanel])
        const combo = (search:string) => {
            const filter:IFilter={
              skip: 0,
              take: 10,
              search:search
            }
              CategoryService.comboCategories(filter)
              .then((res) => {
                if (res.status == 200) {
                  setComboCategory(res.data);
                }
              })
              .catch((err) => console.log(err.message));
          };
          useEffect(()=>{
           if(props.openPanel){
               combo(search)
           }
          },[search])
        const reset=()=>{
           setMessage("")
           setRequest({name:"",descripcion:"",id:"",price:0,categoryId:"",stock:0})
           setStatus(0)
           props.closePanel(false)
       }
         const onChangeInput = (e: any, name: string) => {
        if (e !== undefined) {
            switch (name) {
                case "name":
                    setRequest({ ...request, name: e.target.value });
                    break;
                case "descripcion":
                    setRequest({ ...request, descripcion: e.target.value });
                    break;
                case "price":
                    setRequest({ ...request, price: Number(e.target.value) });
                    break;
                case "stock":
                    setRequest({ ...request, stock: Number(e.target.value) });
                    break;
                default:
                    break;
            }
        }
    };
    const onOptionSelect= (
        ev: SelectionEvents, data: OptionOnSelectData
       ) => {
         if (data != undefined || data != null) {
           setRequest({
             ...request,
             categoryId: data.optionValue ?? '',
           });
         }
       };
       const putEdit=()=>{
           setLoading(true)
           ProductService.putProducts(request).then((res)=>{
               if(res.status==200){
                   setStatus(200)
                   setMessage(res.data.message);
                   setTimeout(()=>{
                     props.reload?.();
                     reset()
                 },3000)
               }else{
                   setStatus(500)
               }
               setLoading(false)
              
           }).catch((e)=>{
             setStatus(500);
             setLoading(false);
             if (e.response.data.message) {
               setMessage(e.response.data.message)
             } else {
               setMessage("Ocurrior un error ")
             }
           })
       }
       return {putEdit,loading,status,message,request,reset,onChangeInput,comboCategory,onOptionSelect,setSearch}
}
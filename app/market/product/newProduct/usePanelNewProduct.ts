/* eslint-disable @typescript-eslint/no-explicit-any */
import { codeAnswer, IItemComboBaseDTO, IOpenPanel } from "@/app/interfaces/base/IBase";
import { ICreateProduct } from "@/app/interfaces/product/IProduct";
import { IFilter } from "@/app/interfaces/table/ITable";
import CategoryService from "@/app/services/category.service";
import ProductService from "@/app/services/product.service";
import { OptionOnSelectData, SelectionEvents } from "@fluentui/react-components";
import { useEffect, useState } from "react";

export const UsePanelNewProduct = (props:IOpenPanel) => {
    const [loading, setLoading] = useState(false);
    const [status,setStatus]=useState<codeAnswer>(0)
    const [message,setMessage]=useState<string>("")
     const [search,setSearch]=useState<string>("")
     const [comboCategory, setComboCategory] = useState<IItemComboBaseDTO[]>([]);
     useEffect(()=>{
        if(props.openPanel){
            combo(search)
        }
     },[props.openPanel])


    const [disableForm, setDisableForm] = useState<boolean>(true);
    const [request, setRequest] = useState<ICreateProduct>({
            name: "",
            descripcion: "",
            price:0,
            categoryId:"",
            stock:0
        })
     const required: (keyof ICreateProduct)[] = [
            "name",
            "price",
            "categoryId",
            "stock"
        ];
         useEffect(()=>{
            const check = required.every((field) => {
                const value = request[field];
                return value !== null && value !== undefined && value !== "";
              });
            setDisableForm(!check)
        },[request])
    const createCategory=()=>{
        setLoading(true)
       ProductService.postProducts(request).then((res)=>{
        if(res.status==201){
          setStatus(200)
          setMessage(res.data.message)
          setTimeout(() => {
            closePanel();
            props.reload()
          }, 1000);
        }else{
          setStatus(500)
        }
        setLoading(false)
      }).catch((e)=>{
        setStatus(500)
        if(e.response.data.message){
            setMessage(e.response.data.message)
        }else{
          setMessage("Ocurrior un error ")
        }
        setLoading(false)
      })
    }
   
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
    const closePanel = () => {
      props.closePanel(false);
      setLoading(false)
      setStatus(0)
      setMessage("")
      setLoading(false)
      setRequest({ name: "",
            descripcion: "",
            price:0,
            categoryId:"",
            stock:0})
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
    return {loading,status,message,createCategory,onChangeInput,disableForm,closePanel,comboCategory,search,setSearch,onOptionSelect}
}
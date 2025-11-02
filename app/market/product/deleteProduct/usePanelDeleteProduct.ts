import { codeAnswer } from "@/app/interfaces/base/IBase";
import { IUpdateProduct } from "@/app/interfaces/product/IProduct";
import { useEffect, useState } from "react";
import { IPanelUpdateProduct } from "../updateProduct/panelUpdateProduct";
import ProductService from "@/app/services/product.service";

export const UsePanelDeleteProduct =(props:IPanelUpdateProduct)=>{
    const [loading, setLoading] = useState(false);
           const [status,setStatus]=useState<codeAnswer>(0)
           const [message,setMessage]=useState<string>("")
       const [request,setRequest]=useState<IUpdateProduct>({name:"",descripcion:"",id:"",price:0,categoryId:"",stock:0})
            useEffect(()=>{
           if(props.openPanel){
                 setRequest({...request,name:props.product.name,descripcion:props.product.descripcion,id:props.product.id,
                price:props.product.price,categoryId:props.product.categoryId,stock:props.product.stock
            })
             }
           },[props.openPanel])
            const reset=()=>{
               setMessage("")
               setRequest({name:"",descripcion:"",id:"",price:0,categoryId:"",stock:0})
               setStatus(0)
               props.closePanel(false)
           }
           const deleteCategory=()=>{
           setLoading(true)
           ProductService.deleteProducts(request.id).then((res)=>{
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
       return {deleteCategory,loading,status,message,request,reset}
}
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { IPanelUpdateCategory } from "../updateCategory/panelUpdateCategory";
import { codeAnswer } from "@/app/interfaces/base/IBase";
import { IUpdateCategory } from "@/app/interfaces/category/ICategory";
import CategoryService from "@/app/services/category.service";

export const UsePanelDeleteCategory = (props:IPanelUpdateCategory) => {
    const [loading, setLoading] = useState(false);
        const [status,setStatus]=useState<codeAnswer>(0)
        const [message,setMessage]=useState<string>("")
        const [request,setRequest]=useState<IUpdateCategory>({name:"",code:"",id:""})
         useEffect(()=>{
        if(props.openPanel){
             setRequest({...request,name:props.category.name,code:props.category.code,id:props.category.id})
          }
        },[props.openPanel])
         const reset=()=>{
            setMessage("")
            setRequest({name:"",code:"",id:""})
            setStatus(0)
            props.closePanel(false)
        }
        const deleteCategory=()=>{
        setLoading(true)
        CategoryService.deleteCategories(request.id).then((res)=>{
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

        }).catch((e) => {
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
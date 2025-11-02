/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { IPanelUpdateCategory } from "./panelUpdateCategory";
import { codeAnswer } from "@/app/interfaces/base/IBase";
import { IUpdateCategory } from "@/app/interfaces/category/ICategory";
import CategoryService from "@/app/services/category.service";

export const UsePanelUpdateCategory = (props: IPanelUpdateCategory) =>{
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
     const onChangeInput = (e: any, name: string) => {
        if (e !== undefined) {
            switch (name) {
                case "name":
                    setRequest({ ...request, name: e.target.value });
                    break;
                case "code":
                    setRequest({ ...request, code: e.target.value });
                    break;
                default:
                    break;
            }
        }
    };
    const putEdit=()=>{
        setLoading(true)
        CategoryService.putCategories(request).then((res)=>{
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
    return {putEdit,loading,status,message,request,reset,onChangeInput}

}
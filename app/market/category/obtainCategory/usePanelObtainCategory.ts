import { useEffect, useState } from "react";
import { IPanelObtainCategory } from "./panelObtainCategory";
import { IObtainCategory } from "@/app/interfaces/category/ICategory";
import CategoryService from "@/app/services/category.service";
import { codeAnswer } from "@/app/interfaces/base/IBase";

export const usePanelObtainCategory=(props:IPanelObtainCategory)=>{
    const [loading, setLoading] = useState(false);
    const [response,setResponse]=useState<IObtainCategory>(null!)
    const [status,setStatus]=useState<codeAnswer>(0)
    const [message,setMessage]=useState<string>("")
     const reset=()=>{
        setMessage("")
        setResponse(null!)
        setStatus(0)
        props.closePanel(false)
    }
    
    const getCategory= () =>{
         CategoryService.getCategory(props.categoryId).then((res)=>{
            if(res.status==200){
                setStatus(200)
                setMessage("información completa");
                setResponse(res.data)
                 setTimeout(()=>{
                   setStatus(0)
                   setMessage("");
              },1000)
               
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
    useEffect(()=>{
       if(props.openPanel){
          getCategory()
       }
    },[props.openPanel])
    return {loading,status,message,response,reset}
}
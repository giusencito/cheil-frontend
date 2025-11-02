"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { codeAnswer, IOpenPanel } from "@/app/interfaces/base/IBase";
import { ICreateCategory } from "@/app/interfaces/category/ICategory";
import CategoryService from "@/app/services/category.service";
import { useEffect, useState } from "react";

export const UsePanelNewCategory = (props:IOpenPanel) => {
    const [loading, setLoading] = useState(false);
    const [status,setStatus]=useState<codeAnswer>(0)
    const [message,setMessage]=useState<string>("")


    const [disableForm, setDisableForm] = useState<boolean>(true);
    const [request, setRequest] = useState<ICreateCategory>({
            name: "",
            code: ""
        })
     const required: (keyof ICreateCategory)[] = [
            "name",
            "code"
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
       CategoryService.postCategories(request).then((res)=>{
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
        console.log(e)
        if(e.response.data.message){
            setMessage(e.response.data.message)
        }else{
          setMessage("Ocurrior un error ")
        }
        setLoading(false)
      })
    }
    const closePanel = () => {
      props.closePanel(false);
      setLoading(false)
      setStatus(0)
      setMessage("")
      setLoading(false)
      setRequest({
            name: "",
            code: ""
        })
    };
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
    return {loading,status,message,createCategory,onChangeInput,disableForm,closePanel}
}
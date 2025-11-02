/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from 'react';
import { IRegister } from '../interfaces/register/IRegister';
import AuthService from '../services/auth.service';
import { useRouter } from "next/navigation"; 
export const UseRegister =()=> {
    const [register,setRegister]=useState<IRegister>({
        name:"",
        email:"",
        password:""
    })
    const router = useRouter();
    const [loading,setLoading]=useState<boolean>(false)
    const [message,setMessage]=useState<string>("")
    const [disableForm, setDisableForm] = useState<boolean>(true);
    const required: (keyof IRegister)[] = [
        "name",
        "password",
        "email"
      ];
      useEffect(()=>{
        const check = required.every((field) => {
            const value = register[field];
            return value !== null && value !== undefined && value !== "";
          });
        setDisableForm(!check)
    },[register])
    const onChangeInput = (e: any, name: string) => {
      if (e !== undefined) {
        switch (name) {
          case "name":
            setRegister({ ...register, name: e.target.value });
            break;
          case "email":
            setRegister({ ...register, email: e.target.value });
            break;
          case "password":
            setRegister({ ...register, password: e.target.value });
            break;
          default:
            break;
        }
      }
    };
    const registerUser = () => {
        setLoading(true)
        AuthService.register(register).then((res)=>{
        if (res.status === 201) {
          setMessage(res.data.message)
           router.push("/login");
        }else{
         setMessage(res.data.message)
        }
        setLoading(false)
      }).catch((e)=>{
        setMessage("Ocurrior un error ")
        setLoading(false)
      });
    }
    return {onChangeInput,registerUser,register,disableForm,loading,message}
}

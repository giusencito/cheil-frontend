/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { useEffect, useState } from "react";
import { ILogin } from "../interfaces/login/ILogin";
import AuthService from "../services/auth.service";
import { useRouter } from "next/navigation"; 

export const useLogin = () => {
    const [login, setLogin] = useState<ILogin>({
        email: "",
        password: ""
    })
     const [loading,setLoading]=useState<boolean>(false)
    const [message,setMessage]=useState<string>("")
    const [disableForm, setDisableForm] = useState<boolean>(true);
    const required: (keyof ILogin)[] = [
        "password",
        "email"
    ];
    const router = useRouter();
    
     useEffect(()=>{
        const check = required.every((field) => {
            const value = login[field];
            return value !== null && value !== undefined && value !== "";
          });
        setDisableForm(!check)
    },[login])
    const onChangeInput = (e: any, name: string) => {
        if (e !== undefined) {
            switch (name) {
                case "email":
                    setLogin({ ...login, email: e.target.value });
                    break;
                case "password":
                    setLogin({ ...login, password: e.target.value });
                    break;
                default:
                    break;
            }
        }
    };
    const signIn = () => {
            setLoading(true)
        AuthService.login(login).then((res)=>{
        if (res.status === 201) {
            localStorage.setItem("Jwt", `"${res.data.accessToken}"`);
           router.push("/market");
        }
        setLoading(false)
      }).catch((e)=>{
        setMessage("Ocurrior un error ")
        setLoading(false)
      });
    }
    return { onChangeInput, signIn, disableForm,loading }
}
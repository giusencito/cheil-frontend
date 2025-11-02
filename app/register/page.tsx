"use client";
import { InputBase } from "@/app/components/input/input";
import { Button, Card, Link, Spinner, Title1 } from "@fluentui/react-components"
import { UseRegister } from "./useRegister";

export default function Register  (){
    const {onChangeInput,registerUser,disableForm,loading,message}=UseRegister();
    return (
        <Card>
         <Title1>Registro</Title1>
         <InputBase type="text" text="Nombre" onChange={(ev,data)=>onChangeInput(ev, "name")}/>
         <InputBase type="email" text="Correo Electrónico" onChange={(ev,data)=>onChangeInput(ev, "email")}/>
         <InputBase type="password" text="Contraseña" onChange={(ev,data)=>onChangeInput(ev, "password")}/>
         <Link href="/login">login</Link>
         <Button onClick={registerUser} disabled={disableForm}>Registrarse</Button>
         {loading && <Spinner/>}
         <p>{message}</p>
        </Card>
    )
}
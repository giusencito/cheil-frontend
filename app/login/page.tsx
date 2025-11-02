"use client";

import { Button, Card, Link, Spinner, Title1 } from "@fluentui/react-components"
import { InputBase } from "../components/input/input";
import { useLogin } from "./useLogin";

export default function Login()  {
    const { onChangeInput, signIn, disableForm,loading } = useLogin()
    return  (
        <Card>
             <Title1>Inicio de Sesión</Title1>
             <InputBase type="email" text="Correo Electrónico" onChange={(ev,data)=>onChangeInput(ev, "email")}/>
             <InputBase type="password" text="Contraseña" onChange={(ev,data)=>onChangeInput(ev, "password")}/>
            <Link href="/register">registrarse</Link>
            <Button onClick={signIn} disabled={disableForm}>Iniciar</Button>
             {loading && <Spinner/>}
        </Card>
    )
}
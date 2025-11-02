"use client";

import { IResponseApi } from "@/app/interfaces/base/IBase";
import { MessageBarComponent } from "./messageBarComponent";

interface IMessageBarResponse {
    objetoResponse: IResponseApi;
    close?: boolean;
  }
  
  export const MessageBarResponse = (props: IMessageBarResponse) => {
    return (
      <>
        {props.objetoResponse?.code === 200 && (
          <MessageBarComponent type={"success"}
            text={props.objetoResponse.message} intro="Correcto"
            showAction={props.close}
          />
        )}
        {props.objetoResponse?.code === 500 && (
          <MessageBarComponent type={"error"}
            text={props.objetoResponse?.message} intro="Error"
            showAction={props.close}
          />
        )}
      </>
    );
  };
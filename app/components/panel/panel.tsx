"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button, DrawerBody, DrawerFooter, DrawerHeader, DrawerHeaderTitle, Label, makeStyles, OverlayDrawer, tokens } from "@fluentui/react-components";
import { JSX } from "react";
import { ProgressBarLoading } from "../loading/progressBarLoading";
import { MessageBarResponse } from "../messageBar/messageBarResponse";
import { codeAnswer } from "@/app/interfaces/base/IBase";
import { Dismiss16Regular } from "@fluentui/react-icons";

interface IPanel9 {
  isOpen: boolean;
  onDismiss?: () => void;
  children?: any;
  textHeader: string
  subTextHeader?: string
  status: codeAnswer,
  message: string,
  loading: boolean
  size?: number,
  sendButton?: string
  send: () => void,
  disabled?: boolean
}

const useStyles = makeStyles({
  main: {
    display: "grid",
    justifyContent: "flex-start",
    gridRowGap: tokens.spacingVerticalXXL,
  },

  field: {
    display: "grid",
    gridRowGap: tokens.spacingVerticalS,
  },
})

export const Panel = (props: IPanel9) => {
  const styles = useStyles();

  return (
    <OverlayDrawer
      open={props.isOpen}
      position="end"
      onOpenChange={(_, { open }) => props.onDismiss}
      style={{ width: `${props.size == null ? 400 : props.size}px`, }}
    >
      <DrawerHeader>
        <DrawerHeaderTitle
          action={
            <Button
              appearance="subtle"
              aria-label="Close"
              icon={<Dismiss16Regular />}
              onClick={props.onDismiss}
            />}
        >
          <div className={styles.field} style={{ marginLeft: "8px" }}>
            <Label style={{
              color: 'black',
              fontSize: "18px",
            }}>
              {props.textHeader}
            </Label>
            <Label style={{
              color: 'black',
              fontSize:"14px",
            }}>
              {props.subTextHeader}
            </Label>
          </div>
        </DrawerHeaderTitle>
      </DrawerHeader>

      <DrawerBody>
        <div hidden={props.message == ""}>
          <MessageBarResponse
            objetoResponse={{ code: props.status, message: props.message }}
            close={true}
          />
        </div>
        <div hidden={!props.loading}>
          <ProgressBarLoading></ProgressBarLoading>
        </div>
        <div hidden={props.loading}>
          {!props.message && (
            <>
              {props.children}
            </>
          )}
        </div>
      </DrawerBody>

      <DrawerFooter style={{ display: "flex", width: "100%", justifyContent: "space-between", padding: "16px 0px 16px 0px" }} >
        {
          !props.loading && (
            <>
               {props.sendButton!=undefined && props.sendButton!="" && (
                <Button type="submit" appearance="primary" style={{ marginLeft: "30px" }} onClick={props.send} disabled={props.disabled == null ? false : props.disabled}>{props.sendButton}</Button>
               )}
              <Button style={{ marginRight: "30px" }} appearance="outline" onClick={props.onDismiss}>Salir</Button>
            </>
          )
        }

      </DrawerFooter>

    </OverlayDrawer>
  )
}
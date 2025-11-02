"use client";

import { IButtonGroup } from "@/app/interfaces/table/ITable";
import { Button } from "@fluentui/react-components"
import { Add20Regular,ArrowClockwise20Regular, BookSearch24Filled } from '@fluentui/react-icons';
interface IButtonsGroupTable {
  leftButtons?: IButtonGroup[];
}
export const ButtonGroupTable = (props: IButtonsGroupTable) =>{
    const IconStyle = (text: string) => {
    switch (text) {
      case "Add":
        return (
          <Add20Regular />
        )
      case "Refresh":
        return (
          <ArrowClockwise20Regular />
        )
      default:
        break;
    }
  }
    return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "end",
          borderBottom: "0.5px solid #b3b3b3",
          boxShadow: "0px 1px 0px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div key={"leftBotton"}>
          <div style={{ display: "flex" }}>
            {props.leftButtons?.map((button, index) => (
              <Button
                key={index}
                onClick={button.onClick}
                style={{
                  fontSize: "12px",
                  fontWeight: "normal",
                  display: button.text === "" ? "none" : "flex",
                }}
                disabled={button.disable==null?false:button.disable}
                appearance={button.type == undefined ? "subtle" : button.type}
                icon={IconStyle(button.text)}
              >
                {button.text}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </>
    )
}
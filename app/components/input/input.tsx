import { Input, InputOnChangeData, Label } from "@fluentui/react-components"
interface IInputBase {
     text?: string;
  onChange?: (
    ev: React.ChangeEvent<HTMLInputElement>,
    data: InputOnChangeData
  ) => void;
  value?: string;
  error?: string | number;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  type?:
  | "number"
  | "time"
  | "text"
  | "search"
  | "tel"
  | "url"
  | "email"
  | "date"
  | "datetime-local"
  | "month"
  | "password"
  | "week";
  defaultValue?: string;
  max?: string;
  min?: string;
  isRequired?: boolean;
  size?: | "small" | "medium" | "large";
}
export const InputBase = (props: IInputBase) =>{
    return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
    {props.text && (
        <Label
          style={{ paddingBottom: "1.5%" }}
          weight={"semibold"}
        >
          {props.text}
          {props.isRequired && <span style={{ color: "#d13438" }}>*</span>}
        </Label>
      )}
      <Input
        readOnly={props.isReadOnly}
        disabled={props.isDisabled}
        defaultValue={props.defaultValue}
        value={props.value}
        onChange={props.onChange}
        type={props.type}
        min={props.min}
        max={props.max}
        size={props.size ?? "medium"}
      />

    </div>
    )
}
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Slot } from "@fluentui/react-components";
import { ReactNode } from "react";

export interface IColumn {
    key: any;
    name: string | ReactNode;
    fieldName?: string;
    minWidth?: number | string;
    maxWidth?: number | string;
    status?:boolean;
    onRender?: (item: any, indexItem: number) => ReactNode;
    columns?: IColumn[]
  }
  
  export interface IPagination {
    isLoading?: boolean;
    onChangeTake?: (take: number) => void;
    onChangeSkip?: (skip: number) => void;
    totalPagesPagination?: number;
    skipPagination?: number;
    takePagination:number;
    isVisible?: boolean;
    total?: number;
    actualPage?:number
  }
  export interface IButtonGroup {
    icon?: Slot<"span">;
    text: string | any;
    type?: "primary" | "outline" | "subtle" | "transparent";
    background?: string;
    onClick?: () => void;
    description?: string | ReactNode;
    defaultValue?: string;
    color?: string;
    disable?: boolean
    disabled?: boolean
  }
  export interface IFilter {
    skip: number;
    take: number;
    search?: string;
  }
/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { IPagination } from "@/app/interfaces/table/ITable";
import { Button, Label, Menu, MenuButton, MenuCheckedValueChangeData, MenuCheckedValueChangeEvent, MenuItemRadio, MenuList, MenuPopover, MenuTrigger, Spinner, Tooltip } from "@fluentui/react-components";
import { useEffect, useState } from "react";
import {
    ArrowPrevious20Regular,
    ArrowNext20Regular,
    ArrowLeft20Regular,
    ArrowRight20Regular,
} from "@fluentui/react-icons";

 interface IPaginationComponent {
    onChangeTake?: (take: number) => void;
    onChangeSkip?: (skip: number) => void;
    totalPagesPagination?: number;
    skipPagination?: number;
    takePagination?: number;
    isLoading?: boolean;
    total?: number;
    lenght?: number;
    actualPage?:number
}
export const PaginationComponent = (props: IPaginationComponent) => {
    const MENU_ITEMS_PAGINATION = [
    { key: "2", text: "2 Items" },
    { key: "5", text: "5 Items" },
    { key: "10", text: "10 Items" },
]
    const [skipPagination, setSkipPagination] = useState<number>(props.skipPagination??0)

    const onCheckedValueChange = (e: MenuCheckedValueChangeEvent, data: MenuCheckedValueChangeData) => {
        if (props.onChangeTake) props.onChangeTake(Number.parseInt(data.checkedItems[0]));
    };
    useEffect(()=>{
        if(props.skipPagination==0 &&skipPagination!=0){
            setSkipPagination(0)
        }
    },[props.skipPagination])
    const handleClick = (text: string) => {
        let newSkip:number = 0;
        switch (text) {
            case "Inicio":
                newSkip = 0;
                break;
            case "Anterior":
                newSkip = Math.max(0, skipPagination - (props.takePagination??0));
                break;
            case "Siguiente":
                newSkip = skipPagination + (props.takePagination??0);
                break;
            case "Último":
                newSkip = (props.totalPagesPagination??1 - 1) * (props.takePagination??0) -(props.takePagination??0);
                break;
            default:
                break;
        }
        setSkipPagination(newSkip);
        if (props.onChangeSkip) props.onChangeSkip(newSkip);
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: 'center'
        }}>
            <div style={{ display: 'flex' }}>
                {props.isLoading ? <Spinner size="extra-tiny" /> : props?.lenght}
                <Label style={{
                    padding: '0px 5px'
                }}>
                    {' items de '}
                </Label>
                {props.isLoading ? <Spinner size="extra-tiny" /> : props?.total}
            </div>
            <div style={{ display: "flex", alignItems: 'center' }}>
                <div key={"menu"}>
                    <Menu>
                        <MenuTrigger>
                            <MenuButton> {
                            
                            MENU_ITEMS_PAGINATION.find(item => parseInt(item.key) === (props.takePagination??0))?.text
                            
                            }</MenuButton>
                        </MenuTrigger>
                        <MenuPopover>
                            <MenuList  onCheckedValueChange={onCheckedValueChange}>
                                {MENU_ITEMS_PAGINATION.map((item, index) => (
                                    <MenuItemRadio key={index} name={item.text} value={item.key}>
                                        {`Registros por página | ${item.text}`}
                                    </MenuItemRadio>
                                ))}
                            </MenuList>
                        </MenuPopover>
                    </Menu>
                   
                </div>

                <div key={"descripcion"} style={{ display: 'flex' }}>
                    <Label
                        style={{
                            padding: '0px 5px',
                        }}
                    >
                        {props.isLoading ? <Spinner size="extra-tiny" /> : `Página ${props.actualPage}  de`}
                    </Label>
                    {props.isLoading ? <Spinner size="extra-tiny" /> : props.totalPagesPagination}
                </div>
                <div key={"opciones"}>
                    <>
                        <Tooltip content="Inicio" relationship={"label"}>
                            <Button
                                icon={<ArrowPrevious20Regular />}
                                disabled={props.actualPage == 1|| props.actualPage==0}
                                onClick={() => handleClick("Inicio")}
                                style={{
                                    background: "#ffff",
                                    border: "none",
                                }}
                            />
                        </Tooltip>
                        <Tooltip content="Anterior" relationship={"label"}>
                            <Button
                                icon={<ArrowLeft20Regular/>}
                                disabled={props.actualPage == 1|| props.actualPage==0}
                                onClick={() => handleClick("Anterior")}
                                style={{
                                    background: "#ffff",
                                    border: "none",
                                }}
                            />
                        </Tooltip>
                        <Tooltip content="Siguiente" relationship={"label"}>
                            <Button
                                icon={<ArrowRight20Regular />}
                                disabled={props.actualPage == props.totalPagesPagination||props.totalPagesPagination==0}
                                onClick={() => handleClick("Siguiente")}
                                style={{
                                    background: "#ffff",
                                    border: "none",
                                }}
                            />
                        </Tooltip>
                    </>
                    <>
                        <Tooltip content="Último" relationship={"label"}>
                            <Button
                                icon={<ArrowNext20Regular />}
                                disabled={props.actualPage == props.totalPagesPagination||props.totalPagesPagination==0}
                                onClick={() => handleClick("Último")}
                                style={{
                                    background: "#ffff",
                                    border: "none",
                                }}
                            />
                        </Tooltip>
                    </>
                </div>
            </div>
        </div>

    );
};
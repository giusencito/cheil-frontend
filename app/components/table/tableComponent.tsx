/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { IButtonGroup, IColumn, IPagination } from "@/app/interfaces/table/ITable";
import { InputOnChangeData, Spinner, Table, TableBody, TableCell, TableCellLayout, TableHeader, TableHeaderCell, TableRow } from "@fluentui/react-components";
import { DocumentError24Regular } from '@fluentui/react-icons';
import { PaginationComponent } from "./paginationComponent";
import { ChangeEvent } from "react";
import { ButtonGroupTable } from "./buttonGroupTable";

interface ITableComponent {
    column?: IColumn[] | any;
    data: any[];
    isLoading?: boolean;
    leftButtons?: IButtonGroup[];
    onChangeSearch?: (
      event: ChangeEvent<HTMLInputElement> | React.MouseEvent<HTMLSpanElement>,
      data: InputOnChangeData
    ) => void;
    pagination?: IPagination;
  }
export const TableComponent = (props: ITableComponent) => {
   return (
      <div 
      style={{ width: "100%", scrollbarWidth: "none" }}
      >
     <div>
          <ButtonGroupTable
            leftButtons={props.leftButtons}
          />
        </div>
     <div
         style={{
          display: "flex",
          minWidth: "1fr",
          maxWidth: "1fr",
          overflowX: "scroll",
          margin: "0px 0px",
          paddingBottom: "20px",
          minHeight: "30px",
          overflowY: "scroll",
          borderTop: "0.5px solid #A1A8AB",
          scrollbarWidth: "none",
               }}
           >
               <Table size="small" >
                   <TableHeader >
                       <TableRow appearance="neutral">
                           {props.column.map((column: IColumn, index: number) => (
                               <TableHeaderCell
                                   key={index}
                                   style={{
                                       fontFamily: "inherit",
                                       fontWeight: "600",
                                       fontSize: ".8rem",
                                       position: "sticky",
                                       top: 0,
                                       width: column.minWidth,
                                       zIndex: 1,
                                       backgroundColor: "#fff",
                                   }}
                               >
                                   <> {column.name}</>
                               </TableHeaderCell>
                           ))}
                       </TableRow>
                   </TableHeader>
                   {!props.isLoading ? (<TableBody  style={{ maxHeight: "600px", overflowY: "scroll", scrollbarWidth: "thin", }}>
                  {props.data?.length == 0 ? (
                    <TableRow>
                      <TableCell colSpan={props.column.length}>
                        <div
                        style={{display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                        width: "1fr",
                        height: "auto",
                        alignItems: "center",
                        color: "gray",}}>
                          <DocumentError24Regular style={{ width: "50px", height: "50px" }}/>
                          <h4>No se encontraron registros</h4>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    <>
                      {props?.data?.map((item: any, indexItem: number) => (
                        <TableRow appearance="none" key={indexItem} style={{ height: "40px" }}>
                          {props.column.map((column: IColumn, index: number) => (
                              <TableCell
                              key={index}
                              style={{
                                height: "20px",
                                marginBottom: "50px",
                                width: column.minWidth,
                                overflowWrap: 'break-word'
                              }}
                            >
                            <div style={{ fontSize: "12px" }}>
                                  {item[column.key]}
                                  {(column.key === "render" || column.key === "render2") && (
                                    <TableCellLayout
                                      style={{ textAlign: "center" }}
                                    >
                                      {column.onRender && column.onRender(item,indexItem)}
                                    </TableCellLayout>
                                  )}
                            </div>
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </>
                  )}
                </TableBody>) : (<TableBody>
                  <TableRow>
                    <TableCell colSpan={props.column.length}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: '100px',
                        }}
                      >
                        <Spinner
                          appearance="primary"
                          size="extra-small"
                          label="Obteniendo Información"
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>)}
               </Table>
     </div>
      <div>
          {props.pagination?.isVisible && (
            <div style={{ paddingTop: '5px' }}>
              <PaginationComponent
                actualPage={props.pagination.actualPage}
                onChangeTake={props.pagination.onChangeTake}
                onChangeSkip={props.pagination.onChangeSkip}
                totalPagesPagination={props.pagination.totalPagesPagination}
                skipPagination={props.pagination.skipPagination}
                takePagination={props.pagination.takePagination}
                isLoading={props.isLoading}
                lenght={props.data?.length}
                total={props.pagination.total}
              />
            </div>
          )}
        </div>

      </div>
   )
}
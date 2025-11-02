/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ICategory } from "@/app/interfaces/category/ICategory";
import { IFilter, IPagination } from "@/app/interfaces/table/ITable";
import CategoryService from "@/app/services/category.service";
import { useEffect, useState } from "react";

export const UseCategory = () => {
    const [open, setOpen] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [items,setItems] = useState<ICategory[]>([])
    const [id,setId] =useState("")
     const [openObtain, setOpenObtain] = useState(false);
    const [category,setCategory] =useState<ICategory>({name:"",code:"",id:""})
    const [loading, setLoading] = useState(false);
    const onChangeTake = (take: number) => {
        setFilterTipo({ ...filterTipo, take: take, skip: 0 })
    }
    const onSkip = (skip: number) => {
        setFilterTipo({ ...filterTipo, skip: skip })
    }
    const refresh=()=>{
        setFilterTipo({skip: 0,
    take: 10,})
    }
  
    const [filterTipo, setFilterTipo] = useState<IFilter>({
    skip: 0,
    take: 10,
    });
      useEffect(() => {
       getList();
  }, [filterTipo]);
    const getList = () =>{
        setLoading(true)
        CategoryService.getCategories(filterTipo).then((res)=>{
            if (res.status === 200) {
          setLoading(false)
          setItems(res.data.items);
          const pag: IPagination = {
            isLoading: loading,
            onChangeTake: onChangeTake,
            onChangeSkip: onSkip,
            totalPagesPagination: res.data.pages,
            skipPagination: filterTipo.skip,
            takePagination: filterTipo.take ?? 0,
            isVisible: true,
            actualPage: res.data.page,
            total: res.data.total,
          }
          setPagination(pag)
        }
        })
    }
    const [pagination, setPagination] = useState<IPagination>({
        isLoading: loading,
        onChangeTake: onChangeTake,
        onChangeSkip: onSkip,
        totalPagesPagination: 10,
        skipPagination: filterTipo.skip,
        takePagination: filterTipo.take ?? 0,
        isVisible: true,
        total: 0,
    })
    return {open,openEdit,items,loading,pagination,getList,setOpen,refresh,setOpenEdit,setCategory,category,openDelete,setOpenDelete,openObtain,setOpenObtain,id,setId}
   
}
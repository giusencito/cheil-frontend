import { IProduct } from "@/app/interfaces/product/IProduct";
import { IFilter, IPagination } from "@/app/interfaces/table/ITable";
import ProductService from "@/app/services/product.service";
import { useEffect, useState } from "react";

export const UseProduct = () => {
    const [open, setOpen] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [items, setItems] = useState<IProduct[]>([])
    const [loading, setLoading] = useState(false);
    const initial:IProduct ={
        name: "",
        id: "",
        price: 0,
        stock: 0,
        categoryId: ""
    }
    const [product,setProduct] =useState<IProduct>(initial)
     const [id,setId] =useState("")
     const [openObtain, setOpenObtain] = useState(false);
    
    const onChangeTake = (take: number) => {
        setFilterTipo({ ...filterTipo, take: take, skip: 0 })
    }
    const onSkip = (skip: number) => {
        setFilterTipo({ ...filterTipo, skip: skip })
    }
    const refresh = () => {
        setFilterTipo({
            skip: 0,
            take: 10,
        })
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
        ProductService.getProducts(filterTipo).then((res)=>{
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
    return {open,openEdit,items,loading,pagination,getList,setOpen,refresh,setOpenEdit,product,setProduct,openDelete,setOpenDelete,openObtain,setOpenObtain,id,setId}
}
import { ICategory } from "../category/ICategory";

export interface IProduct{
    name: string;
    descripcion?: string;
    id: string;
    price: number,
    stock: number,
    categoryId: string;
    categoryName?: string
}
export interface ICreateProduct {
    name: string;
    descripcion?: string;
    price: number,
    stock: number,
    categoryId: string;
}
export interface IUpdateProduct {
    name: string;
    descripcion?: string;
    price: number,
    stock: number,
    categoryId: string;
     id: string;
}
export interface IObtainProduct extends IProduct {
    createdBy: string;
    createdAt: string;
}

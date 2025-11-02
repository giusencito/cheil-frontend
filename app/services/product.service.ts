import { ICreateProduct, IUpdateProduct } from "../interfaces/product/IProduct";
import { IFilter } from "../interfaces/table/ITable";
import { axiosProduct } from "./http-common";

const getProducts = (filter: IFilter) => {
    return axiosProduct.get(`?skip=${filter.skip}&take=${filter.take}`);
}

const postProducts = (obj: ICreateProduct) => {
  return axiosProduct.post(``, obj);
};
const putProducts = (obj: IUpdateProduct) => {
  return axiosProduct.put(``, obj);
};
const deleteProducts = (item: string) => {
  return axiosProduct.delete(`/${item}`);
};
const getProduct = (item: string) => {
  return axiosProduct.get(`/${item}`);
};

const ProductService = {
  getProducts,postProducts,putProducts,deleteProducts,getProduct
};
export default ProductService;
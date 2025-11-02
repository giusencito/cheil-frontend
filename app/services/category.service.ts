import { ICreateCategory, IUpdateCategory } from "../interfaces/category/ICategory";
import { IFilter } from "../interfaces/table/ITable";
import { axiosCategory } from "./http-common";

const getCategories = (filter: IFilter) => {
    return axiosCategory.get(`?skip=${filter.skip}&take=${filter.take}`);
}

const postCategories = (obj: ICreateCategory) => {
  return axiosCategory.post(``, obj);
};
const putCategories = (obj: IUpdateCategory) => {
  return axiosCategory.put(``, obj);
};
const deleteCategories = (item: string) => {
  return axiosCategory.delete(`/${item}`);
};
const getCategory = (item: string) => {
  return axiosCategory.get(`/${item}`);
};
const comboCategories = (filter:IFilter) => {
  return axiosCategory.get(`comboCat`,{
        params: Object.entries(filter)
        .filter(([_, value]) => value !== "")
        .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {}),
      } 
  );
};

const CategoryService = {
  getCategories,postCategories,putCategories,deleteCategories,comboCategories,getCategory
};
export default CategoryService;
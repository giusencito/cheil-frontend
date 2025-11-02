export interface ICategory {
    name: string;
    code: string;
    id: string;
}
export interface ICreateCategory {
    name: string;
    code: string;
}
export interface IUpdateCategory {
     name: string;
    code: string;
    id: string;
}
export interface IObtainCategory extends ICategory {
    createdBy: string;
    createdAt: string;
}

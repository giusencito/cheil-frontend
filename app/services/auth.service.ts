/* eslint-disable @typescript-eslint/no-explicit-any */
import { IAuth } from "../interfaces/auth/IAuth";
import { ILogin } from "../interfaces/login/ILogin";
import { IRegister } from "../interfaces/register/IRegister";
import { axiosAuth, axiosRegister } from "./http-common";
import TokenService from "./token.service";

const login = (data: ILogin) => {
  return axiosAuth.post<IAuth>(``, data);
};
const register = (data: IRegister) => {
  return axiosRegister.post<any>(``, data);
};
const getInfoToken = (key: string) => {
  const s = TokenService.getToken();
  if (s) {
    const t: any = JSON.parse(atob(s.split(".")[1]));

    return t[key];
  }
  return null;
};
const removeToken = () => {
  localStorage.removeItem("Jwt");
};
const AuthService = {
  login,
  removeToken,
  getInfoToken,
  register
};
export default AuthService;
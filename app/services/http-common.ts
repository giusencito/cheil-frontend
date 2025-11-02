import axios from "axios";
import TokenService from "./token.service";

const type = { "Content-Type": "application/json", Authorization: "Bearer " };
const url = 'http://cheil-backend-env-1.eba-jpdkkd6g.us-east-2.elasticbeanstalk.com'
const categoryUrl = `${url}/categories`;
const productUrl =  `${url}/products`;
const authUrl =  `${url}/auth`;
const registerUrl =  `${url}/users`;

const axiosAuth = axios.create({
  baseURL: authUrl,
});
const axiosRegister = axios.create({
  baseURL: registerUrl,
});

const axiosCategory = axios.create({
  baseURL: categoryUrl,
  headers: type,
});
axiosCategory.interceptors.request.use(
  (config) => {
    if (config.headers) {
      const token = TokenService.getToken();
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    alert(error);
    return Promise.reject(error);
  }
);
const axiosProduct = axios.create({
  baseURL: productUrl,
  headers: type,
});
axiosProduct.interceptors.request.use(
  (config) => {
    if (config.headers) {
      const token = TokenService.getToken();
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    alert(error);
    return Promise.reject(error);
  }
);

export {axiosCategory,axiosProduct,axiosAuth,axiosRegister}
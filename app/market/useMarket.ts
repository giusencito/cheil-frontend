import { useRouter } from "next/navigation";
import AuthService from "../services/auth.service"

export const useMarket=()=>{
    const router = useRouter();
    
    const logout=()=>{
        AuthService.removeToken();
        router.push("/login");
    }
    return {logout}
}
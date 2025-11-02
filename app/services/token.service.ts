const getToken=() =>{
    const c = localStorage.getItem("Jwt");
    if (c && c != "") {
      return c.substring(1, c.length - 1);
    }
    return null;
}
const TokenService = {
  getToken,
};

export default TokenService;
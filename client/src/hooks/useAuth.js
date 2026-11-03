import { useContext } from "react";
import { jwtDecode } from "jwt-decode";

import AuthContext from "../context/AuthContext";
import authStorage from "../utils/authStorage";

const useAuth = () => {
  const { user, setUser } = useContext(AuthContext);

  const logIn = (authToken) => {
    const user = jwtDecode(authToken);
    setUser(user);
    authStorage.storeToken(authToken);
  };

  const updateUser = (authToken) => {
    const updated = jwtDecode(authToken);
    setUser(updated);
    authStorage.storeToken(authToken);
  };

  const logOut = () => {
    setUser(null);
    authStorage.removeToken();
  };

  return { user, setUser, logIn, updateUser, logOut };
};

export default useAuth;

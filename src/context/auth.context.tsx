import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';


type AuthType = {
  isAuthenticated: boolean,
  setIsAuthenticated: (value: boolean) => void,
  logout: () => void,
  getToken: () => void,
}
const initialData: AuthType = {
  isAuthenticated: false,
  setIsAuthenticated: () => { },
  logout: () => { },
  getToken: () => { },
}

const AuthContext = createContext(initialData);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const route = useRouter();
  const getToken = useCallback(()=>{
    const jwt = Cookies.get('session');
    if(jwt){
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  },[])
  useEffect(()=>{
    getToken();
  }, [getToken])

  const logout = useCallback(()=>{
    Cookies.remove('session');
    setIsAuthenticated(false);
    route.push('/');
  },[route])


  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, logout, getToken }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  return useContext(AuthContext);
};

export { AuthProvider, useAuth };

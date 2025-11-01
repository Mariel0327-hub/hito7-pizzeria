import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  // token simulado: por defecto TRUE (requisito del hito)
  const [token, setToken] = useState(true);

  // logout: cambia token a false (requisito del hito)
  const logout = () => setToken(false);

  return (
    <UserContext.Provider value={{ token, setToken, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}

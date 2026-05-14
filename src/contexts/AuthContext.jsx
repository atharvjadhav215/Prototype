import { createContext, useContext, useState } from "react";

// Mock user — always "logged in" for prototype
const MOCK_USER = {
  name: "Atharv Jadhav",
  email: "jadhavatharv215@gmail.com",
  mobile: "9876543210",
  role: "farmer",
  state: "Maharashtra",
  district: "Pune",
  cropType: "Rice",
  landSize: 3.5,
  category: "Small",
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(MOCK_USER);

  const login = (userData) => setUser(userData || MOCK_USER);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading: false }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

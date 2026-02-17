import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface LoginAttempt {
  id: string;
  timestamp: number;
  password: string;
  success: boolean;
}

interface AdminAuthContextType {
  isAuthenticated: boolean;
  loginAttempts: LoginAttempt[];
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState<LoginAttempt[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("smartpss_admin_attempts");
    if (stored) {
      setLoginAttempts(JSON.parse(stored));
    }
  }, []);

  const login = (password: string): boolean => {
    const success = password === "azerty";
    const attempt: LoginAttempt = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      password,
      success,
    };

    const newAttempts = [attempt, ...loginAttempts].slice(0, 50); // Keep last 50 attempts
    setLoginAttempts(newAttempts);
    localStorage.setItem("smartpss_admin_attempts", JSON.stringify(newAttempts));

    if (success) {
      setIsAuthenticated(true);
    }

    return success;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, loginAttempts, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return context;
};

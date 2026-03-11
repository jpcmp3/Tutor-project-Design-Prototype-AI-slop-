import React, { createContext, useContext, useState, ReactNode } from "react";
import { User, teacher, students } from "./mock-data";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  isTeacher: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string) => {
    if (email === teacher.email) {
      setUser(teacher);
      return true;
    }
    const student = students.find((s) => s.email === email);
    if (student) {
      setUser(student);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, _password: string) => {
    const newStudent: User = {
      id: `s${Date.now()}`,
      name,
      email,
      role: "student",
      joinedAt: new Date().toISOString().split("T")[0],
    };
    setUser(newStudent);
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isTeacher: user?.role === "teacher" }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};

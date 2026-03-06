import { createContext } from "react";

interface User {
  email: string;
  nome: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  isLoading: boolean;
}

// Criamos o contexto vazio (será preenchido pelo Provider)
export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isLoading: true,
});


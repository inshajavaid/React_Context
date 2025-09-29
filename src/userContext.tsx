import { createContext, useState, ReactNode } from "react";

// Define the type for context
type UserContextType = {
  user: string;
  setUser: (name: string) => void;
};

// Create context with undefined default
export const UserContext = createContext<UserContextType | undefined>(undefined);

// Provider component
type UserProviderProps = { children: ReactNode };

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState("Insha");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

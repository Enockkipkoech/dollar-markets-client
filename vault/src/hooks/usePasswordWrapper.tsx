// context/usePasswordWrapper.tsx
import React, { createContext, useContext, useState, ReactNode } from "react";

export interface PasswordWrapperContextType {
  isAllowed: boolean;
  setIsAllowed: (isAllowed: boolean) => void;
}

export const ALLOWED_PASSWORD = "ngeni@DMapp";

export const PasswordWrapperContext = createContext<
  PasswordWrapperContextType | undefined
>(undefined);

interface PasswordWrapperProviderProps {
  children: ReactNode;
}

const PasswordWrapperProvider: React.FC<PasswordWrapperProviderProps> = ({
  children,
}) => {
  const [isAllowed, setIsAllowed] = useState(false);

  function setIsAllowedInternal(isAllowed: boolean): void {
    setIsAllowed(isAllowed);
  }

  return (
    <PasswordWrapperContext.Provider
      value={{
        isAllowed,
        setIsAllowed: setIsAllowedInternal,
      }}
    >
      {children}
    </PasswordWrapperContext.Provider>
  );
};

export default PasswordWrapperProvider;

export const usePasswordWrapper = () => {
  const context = useContext(PasswordWrapperContext);
  if (context === undefined) {
    throw new Error(
      "usePasswordWrapper must be used within a PasswordWrapperProvider"
    );
  }
  return context;
};

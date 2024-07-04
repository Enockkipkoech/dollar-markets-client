// context/useInstallWrapper.tsx
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

export interface InstallWrapperContextType {
  isInstalled: boolean;
  setIsInstalled: React.Dispatch<React.SetStateAction<boolean>>;
  pwaInstance?: boolean;
  setIsPwaInstance?: React.Dispatch<React.SetStateAction<boolean>>;
}
interface InstallPwaWrapperProviderProps extends InstallWrapperContextType {
  children: ReactNode;
}

export const InstalledWrapperContext = createContext<
  InstallWrapperContextType | undefined
>(undefined);

// useInstallWrapper.tsx
export const useInstallWrapper = () => {
  const context = useContext(InstalledWrapperContext);
  if (context === undefined) {
    throw new Error(
      "useInstallWrapper must be used within a InstallPwaWrapperProvider"
    );
  }
  return context;
};

const InstallPwaWrapperProvider: React.FC<InstallPwaWrapperProviderProps> = ({
  children,
  isInstalled,
  setIsInstalled,
}) => {
  // Initialize pwaInstance from localStorage
  const [pwaInstance, setIsPwaInstance] = useState<boolean>(() => {
    // Check if localStorage is defined (for SSR or testing environments)
    if (typeof window !== "undefined" && window.localStorage) {
      const savedInstance = localStorage.getItem("PWA_INSTANCE");
      return savedInstance ? JSON.parse(savedInstance) : false;
    } else {
      // Handle cases where localStorage is not available
      return false; // or handle differently based on your application logic
    }
  });

  // Save pwaInstance to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("PWA_INSTANCE", JSON.stringify(pwaInstance));
  }, [pwaInstance]);

  return (
    <InstalledWrapperContext.Provider
      value={{
        isInstalled,
        setIsInstalled,
        pwaInstance,
        setIsPwaInstance,
      }}
    >
      {children}
    </InstalledWrapperContext.Provider>
  );
};

export default InstallPwaWrapperProvider;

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
  setIsInstalled: (isInstalled: boolean) => void;
}

export const InstalledWrapperContext = createContext<
  InstallWrapperContextType | undefined
>(undefined);

interface InstallPwaWrapperProviderProps {
  children: ReactNode;
}

const InstallPwaWrapperProvider: React.FC<InstallPwaWrapperProviderProps> = ({
  children,
}) => {
  const [isInstalled, setIsInstalled] = useState(false);
  const [pwaLocal, setPwaLocal] = useState("PWA_LOCAL_VALUE");

  function setIsInstalledInternal(isInstalled: boolean): void {
    setIsInstalled(isInstalled);
    if (isInstalled) {
      //  save the installed instance to local storage of the brower
      localStorage.setItem("PWA_LOCAL_VALUE", "added");
    } else {
      localStorage.setItem("PWA_LOCAL_VALUE", "removed");
      // remove the installed instance from local storage of the browser
    }
  }

  useEffect(() => {
    const localPwa = localStorage.getItem("PWA_LOCAL_VALUE");
    console.log("Local PWA: ", localPwa);
    if (localPwa === "added") {
      setIsInstalled(true);
    } else {
      setIsInstalled(false);
    }
  }, [isInstalled]);

  return (
    <InstalledWrapperContext.Provider
      value={{
        isInstalled,
        setIsInstalled: setIsInstalledInternal,
      }}
    >
      {children}
    </InstalledWrapperContext.Provider>
  );
};

export default InstallPwaWrapperProvider;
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

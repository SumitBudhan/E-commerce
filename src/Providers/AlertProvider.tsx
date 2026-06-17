import { useState, type ReactNode } from "react";
import { AlertContext } from "../Contexts/AlertContext";
import type { Alert } from "../Types/Alert";

type ChildrenProp = {
    children: ReactNode,
}

function AlertProvider({ children }: ChildrenProp) {
  const [alert, setAlert] = useState<Alert | null>(null);

  function removeAlert() {
    setAlert(null);
  }

  return (
    <>
      <AlertContext.Provider value={{ alert, setAlert, removeAlert }}>
        {children}
      </AlertContext.Provider>
    </>
  );
}

export default AlertProvider;
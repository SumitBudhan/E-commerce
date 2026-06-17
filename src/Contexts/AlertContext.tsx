import { createContext } from "react";
import type { Alert } from "../Types/Alert";

export type AlertContextType = {
  alert: Alert | null;
  setAlert: (alert: Alert | null) => void;
   removeAlert: () => void;
};

export const AlertContext = createContext<AlertContextType>({
  alert: null,
  setAlert: () => {},
   removeAlert: () => {},
});

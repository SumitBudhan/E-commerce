import { createContext } from "react";

export type QueryContextType = {
  query: string;
  handleQuery: (query: string) => void;
};

export const QueryContext = createContext<QueryContextType>({
  query: "",
  handleQuery: () => {},
});

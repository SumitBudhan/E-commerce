import { useSearchParams } from "react-router-dom";
import { QueryContext } from "../Contexts/QueryContext";
import type { ReactNode } from "react";

type ChildrenProp ={
    children: ReactNode,
}

function QueryProvider({ children }: ChildrenProp ) {
  const [searchParams, setSearchParams] = useSearchParams();

  const params = Object.fromEntries([...searchParams]);

  let  query  = params.query ?? "";

  function handleQuery(value: string) {
    setSearchParams({ ...params, page: "1", query: value }, { replace: false });
  }

  return (
    <>
      <QueryContext.Provider value={{ query, handleQuery }}>
        {children}
      </QueryContext.Provider>
    </>
  );
}

export default QueryProvider;

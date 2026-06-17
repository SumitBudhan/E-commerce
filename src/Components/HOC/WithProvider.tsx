import { type ComponentType } from "react";
import { useContext } from "react";
import { UserContext } from "../../Contexts/UserContext";
import { AlertContext } from "../../Contexts/AlertContext";
import { QueryContext } from "../../Contexts/QueryContext";
import { CartContext } from "../../Contexts/CartContext";

function withProvider<T>(Context: React.Context<T>) {
  return (Component: ComponentType<any>) => {
    return (props: any) => {
      const ctx = useContext(Context);
      return <Component {...props} {...ctx} />;
    };
  };
}


export default withProvider;

export const withUser = withProvider(UserContext);
export const withAlert = withProvider(AlertContext);
export const withCart = withProvider(CartContext);
export const withQuery = withProvider(QueryContext); 
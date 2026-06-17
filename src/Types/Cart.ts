import type { CartContextType } from "../Contexts/CartContext";
import type { productType } from "./Product";

export type Cart = {
  [key: string]: number;
};

export type cartItemsProps = {
  localCart: Cart;
  cart: Cart;
  updateCart: CartContextType["updateCart"];
  setLocalCart: CartContextType["setCart"];
  productList: productType[];
};

export type itemsType = {
  localCart: Cart;
  setLocalCart: CartContextType["setCart"];
  product: productType;
  quantity: number;
  deleteItem: (value: string) => void;
};
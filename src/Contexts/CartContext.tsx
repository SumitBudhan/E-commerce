import { createContext } from "react";
import type { Cart } from "../Types/Cart";


export type CartContextType = {
  cart: Cart;
  updateCart: (value: Cart) => void;
  setCart: (value: Cart | ((prev: Cart) => Cart)) => void;
};

export const CartContext = createContext<CartContextType>({
  cart: {},
  updateCart: () => {},
  setCart: () => {},
});

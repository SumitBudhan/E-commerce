import { CartContext } from "../Contexts/CartContext";
import { useState, useEffect, type ReactNode } from "react";
import { withUser } from "../Components/HOC/WithProvider";
import type { UserContextType } from "../Contexts/UserContext";
import type { Cart } from "../Types/Cart";
import { getCart, postCart } from "../Api";

type ChildrenProp = {
  children: ReactNode;
};

function CartProvider({ user, children }: UserContextType & ChildrenProp) {
  const [cart, setCart] = useState<Cart>({});

  useEffect(() => {
    if (user) {
      const token = localStorage.getItem("token");
      if (!token) return;

      getCart(token)
        .then((serverCart) => setCart(serverCart))
        .catch(() => {
          console.error("Failed to fetch cart");
          setCart({});
        });
    } else {
      const saved = localStorage.getItem("my-cart");
      setCart(saved ? JSON.parse(saved) : {});
    }
  }, [user]);

  const updateCart = (newCart: Cart) => {
    setCart(newCart);

    const token = localStorage.getItem("token");
    if (user && token) {
      postCart(token, newCart);
    }

    localStorage.setItem("my-cart", JSON.stringify(newCart));
  };

  return (
    <CartContext.Provider value={{ cart, setCart,  updateCart }}>
      {children}
    </CartContext.Provider>
  );
}

export default withUser(CartProvider);

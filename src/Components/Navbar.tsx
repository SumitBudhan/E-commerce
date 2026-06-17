import { Link } from "react-router-dom";
import { memo, useMemo } from "react";
import { CiUser } from "react-icons/ci";
import { withCart, withQuery } from "./HOC/WithProvider";
import type { CartContextType } from "../Contexts/CartContext";
import type { QueryContextType } from "../Contexts/QueryContext";
import { BsHandbag } from "react-icons/bs";

type NavbarProps = CartContextType & QueryContextType;

function Navbar({ query, handleQuery, cart }: NavbarProps) {
  const totalItem = useMemo(() => {
    if (!cart) return 0;
    return Object.values(cart).reduce((a, c) => a + c, 0);
  }, [cart]);

  return (
    <>
      <div className="h-[100px] w-full bg-white flex items-end gap-2 justify-center sm:justify-around  border-b border-gray-300">
        <Link to="/products" className="h-full">
          <h1 className="font-bold text-4xl mt-12">VIBE</h1>
        </Link>
        <div className="flex gap-2 md:gap-3 w-[50%] md:w-[40%] items-center h-full ">
          <div className="w-4/5 min-w-[100px]  h-1/2  md:h-3/5  md:min-w-[250px] ">
            {window.location.pathname == "/products" && (
              <input
                id="navInput"
                placeholder="Search"
                className="w-full border-2 h-full  rounded-4xl p-4 bg-gray-100 text-black "
                value={query ?? ""}
                onChange={(e) => handleQuery(e.target.value)}
              />
            )}
          </div>
          <Link to="/cart">
            <div className="relative flex items-center justify-center bg-white ">
              <BsHandbag className="text-3xl sm:text-4xl md:text-4xl text-red-500" />

              <span className="h-4 w-4 sm:h-4 sm:w-4 md:h-4 md:w-4 font-bold text-red-400 rounded-[50%] text text-center text-[0.9rem] absolute bottom-1">
                {totalItem}
              </span>
            </div>
          </Link>
          <Link
            to="/login"
            className="flex items-cener justify-center"
          >
            <CiUser className="font-semibold text-3xl  sm:text-4xl" />
          </Link>
        </div>
      </div>
    </>
  );
}

export default memo(withQuery(withCart(Navbar)));

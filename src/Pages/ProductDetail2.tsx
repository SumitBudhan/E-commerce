import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AiOutlineArrowRight, AiOutlineArrowLeft } from "react-icons/ai";
import { getProduct } from "../Api";
import Loading from "../UI/Loading";
import { CartContext, type CartContextType } from "../Contexts/CartContext";
import { type productType } from "../Types/Product";

const emptyProduct: productType = {
  id: "",
  title: "",
  thumbnail: "",
  category: "",
  price: 0,
  description: "",
  discountPercentage: 0,
};

function Details() {
  const { sku } = useParams<{ sku?: string }>();
  const { cart, updateCart } = useContext(CartContext) as CartContextType;

  const [product, setProduct] = useState<productType>(emptyProduct);
  const [quant, setQuant] = useState(1);
  const [add, setAdd] = useState(false);
  const [loading, setLoading] = useState(true);

  const cartRef = useRef(cart);
  useEffect(() => {
    cartRef.current = cart;
  }, [cart]);

  const fetchProduct = useCallback(() => {
    const id = Number(sku ?? 0);
    setLoading(true);

    getProduct(id)
      .then((res) => {
        const currentCart = cartRef.current;
        setProduct(res);
        setLoading(false);
        setAdd(currentCart[res.id] !== undefined);
        setQuant(currentCart[res.id] || 1);
      })
      .catch(() => setLoading(false));
  }, [sku]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleQuantity = (value: number) => {
    setQuant(value);
    setAdd(false);
  };

  const addToCart = () => {
    if (!product.id) return;

    updateCart({
      ...cart,
      [product.id]: quant,
    });
    setAdd(true);
  };

  return (
    <div className="h-auto lg:h-[650px] w-full flex items-center justify-center bg-gray-100 grow py-5">
      {!loading ? (
        <div className="h-[90%] w-[80vw] sm:w-[450px] md:max-w-[550px] md:h-[650px] lg:h-[450px] lg:min-w-[1000px] border-2 border-black rounded-xl p-5 flex justify-around bg-white flex-col lg:flex-row gap-1">
          <img
            className="lg:w-[45%] lg:h-full h-[55%]"
            src={product.thumbnail}
            alt="product"
            loading="lazy"
          />

          <div className="lg:w-[50%] w-full lg:py-2 p-0">
            <h1 className="lg:text-[1.9rem] text-[2rem] font-medium">
              {product.title}
            </h1>

            <h1 className="lg:text-[1.6rem] text-[1.6rem] font-semibold">
              ${product.price}
            </h1>

            <p className="md:text-[0.9rem] text-[0.8rem]">
              {product.description}
            </p>

            <div className="mt-6 flex w-full gap-2">
              <div className="w-[10%] lg:h-[35px] h-[45px] border border-black p-1 rounded-md flex items-center justify-center pl-2">
                <input
                  className="border-0 w-full h-6 rounded-md pl-1"
                  type="number"
                  min={1}
                  max={99}
                  value={quant}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "") {
                      setQuant(1);
                      return;
                    }
                    handleQuantity(+v);
                  }}
                />
              </div>

              <button
                className="p-1 h-[45px] lg:h-[35px] w-[170px] bg-red-500 text-center rounded-md text-white"
                onClick={addToCart}
              >
                {add ? "Added" : "Add to cart"}
              </button>
            </div>

            <div className="flex justify-around h-[45px] w-[200px] gap-2 items-center mt-4">
              {+product.id !== 1 && (
                <Link
                  to={`/products/${+product.id - 1}`}
                  className="h-full border-2 w-1/2 rounded-2xl flex items-center justify-center"
                >
                  <AiOutlineArrowLeft className="text-black text-2xl" />
                </Link>
              )}

              <Link
                to={`/products/${+product.id + 1}`}
                className="border-2 h-full w-1/2 rounded-2xl flex items-center justify-center"
              >
                <AiOutlineArrowRight className="text-black text-2xl" />
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-20 w-[80%] flex items-center justify-center text-[1.2rem] bg-white text-black">
          <Loading />
        </div>
      )}
    </div>
  );
}

export default Details;

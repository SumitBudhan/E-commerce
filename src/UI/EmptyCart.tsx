import emptyCart from "../assets/empty-shopping-cart-illustration-concept-on-white-background-vector.jpg"

function EmptyCart() {
  return (
    <>
      <div className="py-5 lg:h-[650px] w-full flex  flex-col gap-5 items-center justify-center bg-backgrey grow">
        <img
          className="min-w-[350px] sm:w-[90%] md:w-[800px]"
          src={emptyCart}
          alt="emptyCart"
        />
      </div>
    </>
  );
}

export default EmptyCart;
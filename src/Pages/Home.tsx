import stars from "../assets/black-five-rating-review-stars-png-img-70408169469774841dximozbe-removebg-preview.png";
import { useEffect, useState, memo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getData } from "../Api";
import Loading from "../UI/Loading";
import { withQuery } from "../Components/HOC/WithProvider";
import NoResult from "../UI/NoResult";
import { range } from "lodash";
import { type QueryContextType } from "../Contexts/QueryContext";
import type { productType, productsResponse } from "../Types/Product";

type mainProps = {
  data: productType[];
  sort: string;
  loading: boolean;
  pageNo: number;
  page: number;
  handleSort: (value: string) => void;
};
type pageType = {
  pageNo: number;
  page: number;
};

function Home(props: QueryContextType) {
  const [productData, setProductData] = useState<productsResponse>({
    products: [],
    limit: 0,
    skip: 0,
    total: 0,
  });
  const [loading, setLoading] = useState<boolean>(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const params = Object.fromEntries([...searchParams]);

  let page = Number(params.page) || 1;
  let sort = params.sort || "default";

  function handleSort(value: string) {
    setSearchParams({ ...params, sort: value }, { replace: false });
  }

  useEffect(() => {
    getData({ sort, query: props.query, page })
      .then((data) => {
        setProductData(data);
        setLoading(false);
      })
      .catch(() => setLoading(true));
  }, [sort, page, props.query]);

  return (
    <>
      <Main
        data={productData.products}
        pageNo={productData.total}
        sort={sort}
        loading={loading}
        page={page}
        handleSort={handleSort}
      />
    </>
  );
}

function Main({ data, sort, loading, pageNo, page, handleSort }: mainProps) {
  return (
    <>
      <div className="w-full h-auto lg:h-auto bg-gray-100 flex justify-center items-center p-10 grow">
        {!loading ? (
          data.length != 0 ? (
            <div className="w-auto  h-auto  bg-white ">
              <Sort sort={sort} handleSort={handleSort} />
              <div className="h-auto w-full grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 pb-10 px-5  gap-4 box-border ">
                {data.map((item: productType, index: number) => (
                  <Card
                    key={index}
                    thumbnail={item.thumbnail}
                    title={item.title}
                    category={item.category}
                    price={item.price}
                    id={item.id}
                  />
                ))}
              </div>
              <NextButtons pageNo={pageNo} page={page} />
            </div>
          ) : (
            <NoResult />
          )
        ) : (
          <Loading />
        )}
      </div>
    </>
  );
}

const Card = memo((props: Partial<productType>) => {
  return (
    <>
      <div className="md:h-[420px] lg:h-[450px] sm:h-[400px]  w-[300px] sm:w-[40vw] md:w-[25vw] lg:w-[22vw]  mt-1 flex flex-col items-center shadow">
        <img
          src={props.thumbnail}
          alt="product"
          className="p-3 h-[75%] w-full"
        />
        <div className="h-auto w-full px-3 flex flex-col">
          <p className="text-[0.8rem] text-[#b3b3b3]">{props.category}</p>
          <h1>{props.title}</h1>
          <img className="w-[100px]" src={stars} loading="lazy" alt="review" />
          <h1 className="text-[0.9rem]">${props.price}</h1>
        </div>
        <Link
          to={`/products/${props.id}`}
          className=" w-[80%] flex justify-end text-[0.9rem] text-red-600 font-semibold "
        >
          View Details
        </Link>
      </div>
    </>
  );
});

function Sort({ sort, handleSort }: Partial<mainProps>) {
  return (
    <>
      <div className="h-[60px] pt-2 mt-2 mx-10 flex justify-end  ">
        <select
          id="selectID"
          value={sort}
          onChange={(e) => handleSort?.(e.target.value)}
          className="bg-[#ebebeb] h-[80%] w-[180px] rounded-xl p-1 border-0"
        >
          <option value="default">Default</option>
          <option value="price">Price:low to high</option>
          <option value="price2">Price:high to low</option>
          <option value="title">Name:A-Z</option>
          <option value="title2">Name:Z-A</option>
        </select>
      </div>
    </>
  );
}

function NextButtons({ pageNo, page }: pageType) {
  const [maxVisible, setMaxVisible] = useState<number>(page > 3 ? page + 1 : 4);
  pageNo = Math.ceil(pageNo / 20);
  const [searchParams] = useSearchParams();
  const params = Object.fromEntries([...searchParams]);
  const [showMore, setShowMore] = useState<boolean>(false);
  console.log("max" + maxVisible);

  function setLinkClick(i: number) {
    if (i < 4) return setMaxVisible(4);
    if (i >= maxVisible) setMaxVisible(i + 1);
    else {
      setMaxVisible(i + 1);
      setShowMore(false);
    }
  }

  return (
    <>
      <div className="max-w-auto m-6 flex flex-wrap gap-3 text-white">
        {range(1, pageNo + 1).map((i) => {
          if (!showMore && i > maxVisible) {
            if (i === maxVisible + 1) {
              return (
                <div className="flex" key="more-button">
                  <p key="more-button" className="text-black text-4xl mx-2">
                    ...
                  </p>
                  <button
                    className="bg-red-600 px-2 h-10 rounded-md hover:bg-red-700 cursor-pointer"
                    onClick={() => setShowMore(true)}
                  >
                    More
                  </button>
                </div>
              );
            } else return null;
          }

          return (
            <Link
              onClick={() => setLinkClick(i)}
              to={`?${new URLSearchParams({
                ...params,
                page: `${i}`,
              }).toString()}`}
              className={
                "h-10 w-9 cursor-pointer flex items-center justify-center rounded-md " +
                (page != i
                  ? "text-red-600 border-2 border-red-600"
                  : "bg-red-600 hover:bg-red-700")
              }
              key={i}
            >
              {i}
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default withQuery(Home);

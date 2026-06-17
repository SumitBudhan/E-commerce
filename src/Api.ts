import axios from "axios";
import { type paramsDataType } from "./Types/Product";
import type { Cart } from "./Types/Cart";
import type { loginValuesType,  signUpValueType} from "./Types/Auth";


export function getData(obj: paramsDataType) {
  const { sort, query, page } = obj;

  const skip = 20 * (page - 1);
  const search = query || "";
  let order = "asc";
  let sortBy = sort;

  if (sort == "price2") {
    order = "desc";
    sortBy = "price";
  }

  if (sort == "title2") {
    order = "desc";
    sortBy = "title";
  }

  if (search != "") {
    const res = axios.get(
      `https://dummyjson.com/products/search?q=${search}&limit=20&sortBy=${sortBy}&order=${order}&skip=${skip}`
    );
    return res.then((res) => res.data);
  }

  const res = axios.get(
    `https://dummyjson.com/products?limit=20&sortBy=${sortBy}&order=${order}&skip=${skip}`
  );
  return res.then((res) => res.data);
}

export function getProduct(id: number) {
  const res = axios.get(`https://dummyjson.com/products/${id}`);
  return res.then((res) => res.data);
}

export function getCartProducts(ids: string[]) {
  const sepreatedIds = ids.join();
  const res = axios.get(
    `https://r5ftltl6sj.execute-api.us-east-1.amazonaws.com/products/bulk?ids=[${sepreatedIds}]`
  );
  return res.then((res) => res.data.products);
}

export function getCart(token: string) {
  const res = axios.get(
    `https://r5ftltl6sj.execute-api.us-east-1.amazonaws.com/cart`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.then((res) => res.data.cart);
}

export function postCart(token: string, data: Cart) {
  const res = axios.post(
    `https://r5ftltl6sj.execute-api.us-east-1.amazonaws.com/cart`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );
  return res
    .then(() => console.log("cart updated"))
    .catch(() => console.log("error occured"));
}

export function handleLogin(values: loginValuesType) {
  return axios
    .post("https://r5ftltl6sj.execute-api.us-east-1.amazonaws.com/signin", {
      email: values.email,
      password: values.password,
    })
    .then((res) => res.data);
}

export function handleSignup(values: signUpValueType) {
  return axios
    .post("https://r5ftltl6sj.execute-api.us-east-1.amazonaws.com/signup", {
      firstName: values.firstName,
      email: values.email,
      password: values.passWord,
    })
    .then((res) => 
        res.data
    ).catch(err=>console.log(err));
}

export type paramsDataType = {
  page: number;
  sort: string | null;
  query: string | null;
};

export type productType = {
  id: string;
  title: string;
  thumbnail: string;
  category: string;
  price: number;
  description: string;
  discountPercentage: number;
};

export type productsResponse = {
  products: productType[];
  limit: number;
  skip: number;
  total: number;
};

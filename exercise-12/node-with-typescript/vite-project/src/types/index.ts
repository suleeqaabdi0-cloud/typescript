
export type LoginBody = {
  email: string;
  password: string;
};

// Exercise 2
export type ProductQuery = {
  page: string;
  limit: string;
};

// Exercise 3
export type ProductParams = {
  id: string;
};

export type UpdateProductBody = {
  name: string;
  price: number;
};

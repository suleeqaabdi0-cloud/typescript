
import type { Request, Response } from "express";
import type {
  ProductParams,
  ProductQuery,
  UpdateProductBody,
} from "../types/index.js";

export const getProducts = (
  req: Request<{}, {}, {}, ProductQuery>,
  res: Response
) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  return res.status(200).json({
    message: `Page ${page} with ${limit} items`,
  });
};

export const updateProduct = (
  req: Request<ProductParams, {}, UpdateProductBody>,
  res: Response
) => {
  const { id } = req.params;
  const { name, price } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({
      message: "Name and price are required",
    });
  }

  return res.status(200).json({
    message: `Product ${id} updated`,
    product: { id, name, price },
  });
};

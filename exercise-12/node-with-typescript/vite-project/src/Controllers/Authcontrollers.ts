
import type { Request, Response } from "express";
import type { LoginBody } from "../types/index.js";

export const loginUser = (
  req: Request<{}, {}, LoginBody>,
  res: Response
) => {
  const { email, password } = req.body;

  // Check missing fields
  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  return res.status(200).json({
    message: "Login successful",
    user: {
      email,
      password,
    },
  });
};

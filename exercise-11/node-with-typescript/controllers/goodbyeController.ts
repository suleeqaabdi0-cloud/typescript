import { Request, Response } from "express";


type GoodbyeRequest = Request<{}, {}, {}, { name: string }>;

export const sayGoodbye = (
  req: GoodbyeRequest,
  res: Response
): void => {


  const name = req.query.name;
 
  if (typeof name !== "string" || name.trim() === "") {
   

    res.status(400).json({
      message: "Name is required and must be a string",
    });
   

    return;
    
  }

  res.status(200).json({
    farewell: `Goodbye, ${name}`,
  });
 
};
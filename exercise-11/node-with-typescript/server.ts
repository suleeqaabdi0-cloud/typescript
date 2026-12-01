import express from "express";


import goodbyeRoutes from "./routes/goodbyeRoutes";


const app = express();


const PORT = 5000;

app.use(express.json());


app.use("/", goodbyeRoutes);


app.listen(PORT, () => {
 

  console.log(`Server is running on http://localhost:${PORT}`);
  
});
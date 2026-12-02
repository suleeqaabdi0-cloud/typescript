
import { Router } from "express";
import { loginUser } from "../Controllers/Authcontrollers.js";

const router = Router();

router.post("/login", loginUser);

export default router;

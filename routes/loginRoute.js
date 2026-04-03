import { Router } from "express";
import { login } from "../controllers/lognCont.js";

const router = Router();

router.post('/signup',login);

export default router;
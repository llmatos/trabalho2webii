import { Router } from "express";
import { votar } from "../controller/vote-controller.js";

const voteRouter = Router();

voteRouter.post("/", votar);

export default voteRouter;
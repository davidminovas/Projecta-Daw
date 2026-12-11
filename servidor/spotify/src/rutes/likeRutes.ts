import { Router } from "express";
import { addLikeController, getLikesByUserController, removeLikeController } from "../controllers/likeController";

export const likeRuter: Router = Router();

likeRuter.get("/user/:userId", getLikesByUserController);
likeRuter.post("/", addLikeController);
likeRuter.delete("/:userId/:trackId", removeLikeController);

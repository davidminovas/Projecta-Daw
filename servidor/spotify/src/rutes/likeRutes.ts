import { Router } from "express";
import { addLikeController, getLikeCountByTrackController, getLikesByUserController, removeLikeController } from "../controllers/likeController";

export const likeRuter: Router = Router();

likeRuter.get("/user/:userId", getLikesByUserController);
likeRuter.get("/track/:trackId/count", getLikeCountByTrackController);
likeRuter.post("/", addLikeController);
likeRuter.delete("/:userId/:trackId", removeLikeController);

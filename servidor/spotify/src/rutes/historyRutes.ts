import { Router } from "express";
import { getAllHistoryController, getHistoryByIdController, getHistoryByUserIdController, postHistoryController } from "../controllers/historyController";

export const historyRuter: Router = Router();


historyRuter.get("/", getAllHistoryController)
historyRuter.get("/user/:userId", getHistoryByUserIdController)
historyRuter.get("/:id", getHistoryByIdController)
historyRuter.post("/", postHistoryController)

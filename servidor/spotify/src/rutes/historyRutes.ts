import { Router } from "express";
import { getAllHistoryController, getHistoryByIdController, postHistoryController } from "../controllers/historyController";

export const historyRuter: Router = Router();


historyRuter.get("/", getAllHistoryController)
historyRuter.get("/:id", getHistoryByIdController)
historyRuter.post("/", postHistoryController)

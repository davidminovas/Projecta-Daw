import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { ErrorService } from "../interfaces/error/errorService";
import { HistoryBD } from "../interfaces/history/historyBD";
import { HistoryView } from "../interfaces/history/historyView";
import { createHistory, getAllHistory, getHistoryById, getHistoryByUserId } from "../serveis/histroyService";
import { Request, Response } from "express";

export async function getAllHistoryController(_req: Request, res: Response): Promise<Response> {
    const history: HistoryView[] = await getAllHistory();
    return res.status(200).json(history);
}

export async function getHistoryByUserIdController(req: Request, res: Response): Promise<Response> {
    const userId = req.params.userId as string;
    if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }

    const history: HistoryView[] = await getHistoryByUserId(userId);
    return res.status(200).json(history);
}

export async function getHistoryByIdController(req: Request, res: Response): Promise<Response> {
    const findHistory: HistoryBD | undefined = await getHistoryById(req.params.id as string)

    if (!findHistory) {
        return res.status(404).json({ message: "History not found" });
    }
    return res.status(200).json(findHistory);
};

export async function postHistoryController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ErrorService = await createHistory(req.body);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(result.code).json({ message: errorResult.message })
    }

    return res.status(result.code).json(result)
}

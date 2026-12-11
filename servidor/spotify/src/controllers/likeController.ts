import { Request, Response } from "express";
import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { ErrorService } from "../interfaces/error/errorService";
import { addLike, getLikedTrackIds } from "../serveis/likeService";

const uuidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export async function getLikesByUserController(req: Request, res: Response): Promise<Response> {
    const userId = req.params.userId as string;
    if (!uuidPattern.test(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }

    const trackIds = await getLikedTrackIds(userId);
    return res.status(200).json(trackIds);
}

export async function addLikeController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ErrorService = await addLike(req.body);
    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(result.code).json({ message: errorResult.message });
    }

    return res.status(result.code).json(result);
}

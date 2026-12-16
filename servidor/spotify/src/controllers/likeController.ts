import { Request, Response } from "express";
import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { DeletSuccessService } from "../interfaces/error/deletSuccessServes";
import { ErrorService } from "../interfaces/error/errorService";
import { addLike, getLikeCountByTrack, getLikedTrackIds, removeLike } from "../serveis/likeService";

const uuidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

export async function getLikesByUserController(req: Request, res: Response): Promise<Response> {
    const userId = req.params.userId as string;
    if (!uuidPattern.test(userId)) {
        return res.status(400).json({ message: "Invalid user ID" });
    }

    const trackIds = await getLikedTrackIds(userId);
    return res.status(200).json(trackIds);
}

export async function getLikeCountByTrackController(req: Request, res: Response): Promise<Response> {
    const trackId = req.params.trackId as string;
    if (!uuidPattern.test(trackId)) {
        return res.status(400).json({ message: "Invalid track ID" });
    }

    const count = await getLikeCountByTrack(trackId);
    return res.status(200).json({ count });
}

export async function addLikeController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ErrorService = await addLike(req.body);
    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(result.code).json({ message: errorResult.message });
    }

    return res.status(result.code).json(result);
}

export async function removeLikeController(req: Request, res: Response): Promise<Response> {
    const userId = req.params.userId as string;
    const trackId = req.params.trackId as string;
    if (!uuidPattern.test(userId) || !uuidPattern.test(trackId)) {
        return res.status(400).json({ message: "Invalid like IDs" });
    }

    const result: DeletSuccessService | ErrorService = await removeLike(userId, trackId);
    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(result.code).json({ message: errorResult.message });
    }

    return res.status(result.code).send();
}

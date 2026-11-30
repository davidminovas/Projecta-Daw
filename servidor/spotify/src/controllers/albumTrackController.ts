import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { DeletSuccessService } from "../interfaces/error/deletSuccessServes";
import { ErrorService } from "../interfaces/error/errorService";
import { createAlbumTrack, deleteAlbumTrack, getAlbumTracks } from "../serveis/albumTrackService";
import { Response, Request } from "express";



export async function postAlbumTrackController(req: Request, res: Response): Promise<Response> {
    const result: CreateSuccessService | ErrorService = await createAlbumTrack(req.body);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(result.code).json({ message: errorResult.message })
    }

    return res.status(result.code).json(result)

}

export async function getAlbumTracksController(req: Request, res: Response): Promise<Response> {
    const tracks = await getAlbumTracks(req.params.albumId as string);
    return res.status(200).json(tracks);
}

export async function deleteAlbumTrackController(req: Request, res: Response): Promise<Response> {
    const result: DeletSuccessService | ErrorService = await deleteAlbumTrack(req.params.id as string);

    if (!result.success) {
        const errorResult = result as ErrorService;
        return res.status(result.code).json({ message: errorResult.message });
    }
  

    return res.status(result.code).json(result)
}
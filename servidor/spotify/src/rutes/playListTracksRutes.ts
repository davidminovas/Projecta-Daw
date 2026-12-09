import { Router } from "express";
import { deletePlayListTrackController, getAllPlayListTrackController, getPlaylistTracksController, postPlayListTrackController } from "../controllers/playListTracksController";


export const playListTrackRuter: Router = Router();


playListTrackRuter.get("/", getAllPlayListTrackController)
playListTrackRuter.get("/:id", getAllPlayListTrackController)
playListTrackRuter.post("/", postPlayListTrackController)
playListTrackRuter.delete("/:playlistId/:trackId", deletePlayListTrackController)

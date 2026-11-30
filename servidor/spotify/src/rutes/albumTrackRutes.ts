import { Router } from "express";
import { deleteAlbumTrackController, getAlbumTracksController, postAlbumTrackController } from "../controllers/albumTrackController";
export const albumTrackRuter: Router = Router();
albumTrackRuter.post("/", postAlbumTrackController)
albumTrackRuter.get("/:albumId", getAlbumTracksController)
albumTrackRuter.delete("/:id", deleteAlbumTrackController)
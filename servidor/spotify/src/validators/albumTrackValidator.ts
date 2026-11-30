import { AlbumTrack } from "../interfaces/albumTrack/albumTrack";
import { getAlbumById } from "../serveis/albumService";
import { getTrackById } from "../serveis/trackService";

export async function validatorAlbumTrack(albumTrack: AlbumTrack): Promise<boolean> {
    if (
        !albumTrack ||
        typeof albumTrack.album_id !== "string" ||
        typeof albumTrack.track_id !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(albumTrack.album_id) ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(albumTrack.track_id)
    ) {
        return false;
    }

    const [album, track] = await Promise.all([
        getAlbumById(albumTrack.album_id),
        getTrackById(albumTrack.track_id),
    ]);
    return album.success && track.success;

}
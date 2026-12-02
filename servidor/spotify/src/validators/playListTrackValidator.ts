import { PlayListTrackCreate } from "../interfaces/playListTrack/playListTracks";
import { getPlaylistById } from "../serveis/playListService";
import { getTrackById } from "../serveis/trackService";

export async function isValidPlayListTrack(playListTracks: PlayListTrackCreate): Promise<boolean> {
    if (
        !playListTracks ||
        typeof playListTracks.playlist_id !== "string" ||
        typeof playListTracks.track_id !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(playListTracks.playlist_id) ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(playListTracks.track_id)
    ) {
        return false;
    }

    const [playlist, track] = await Promise.all([
        getPlaylistById(playListTracks.playlist_id),
        getTrackById(playListTracks.track_id),
    ]);
    return playlist.success && track.success;
}
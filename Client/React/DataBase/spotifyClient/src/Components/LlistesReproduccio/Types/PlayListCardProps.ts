import type { GETPlaylist } from "../../../APIManagement/PlayList/Interface/playList";


export interface PlaylistCardProps {
    playlists: GETPlaylist[];
    refreshPlaylists: () => Promise<void>;
}
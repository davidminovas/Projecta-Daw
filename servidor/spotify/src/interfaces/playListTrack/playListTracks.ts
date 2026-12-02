export interface PlayListTrack {
    id: string;
    playList: string;
    track: string;
}

export interface PlayListTrackCreate {
    playlist_id: string;
    track_id: string;
}
import { AlbumTrackBD } from "./albumTrackBD";

export interface AlbumTrackView extends AlbumTrackBD {
    title: string;
    artist: string;
    duration: number;
}

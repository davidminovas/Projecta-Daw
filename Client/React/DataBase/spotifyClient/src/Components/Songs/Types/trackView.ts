import type { Like } from "./like";

export interface trackView {
    id: string;
    title: string;
    artist: string;
    duration: number;
    totalReproduction: number;
    likes: Like;
}
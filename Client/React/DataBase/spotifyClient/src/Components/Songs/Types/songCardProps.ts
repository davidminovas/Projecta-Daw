

import type { trackView } from "./trackView";

export interface SongCardProps {

    trackInfo: trackView;
    play: () => void;
    playDisabled?: boolean;
    like: () => void;
    likeDisabled?: boolean;
    likeError?: string | null;
    likeCount: number | null;
    likeCountError?: string | null;
    reset: () => void;
    minut: (duration: number) => number;
    second: (duration: number) => number;


}
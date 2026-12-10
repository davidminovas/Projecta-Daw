import { Likes } from "../interfaces/like/like";

export function isValidLike(like: unknown): like is Likes {
    const uuidPattern = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
    if (typeof like !== "object" || like === null) {
        return false;
    }

    return "user_id" in like &&
        typeof like.user_id === "string" &&
        uuidPattern.test(like.user_id) &&
        "track_id" in like &&
        typeof like.track_id === "string" &&
        uuidPattern.test(like.track_id);
}
import { Track } from "../interfaces/track/track";
import { MAXTITOL } from "../interfaces/track/track.constants";
import { getArtistById } from "../serveis/artistService";

export async function isValidTrack(track: Track): Promise<boolean> {
    if (
        !track ||
        typeof track.title !== "string" ||
        typeof track.artist !== "string" ||
        typeof track.duration !== "number" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(track.artist)
    ) {
        return false;
    }
    const longTitol: number = track.title.trim().replace(/\s+/g, " ").length;

    if (longTitol === 0 || longTitol > MAXTITOL) { return false }
    if (!Number.isInteger(track.duration) || track.duration < 1 || track.duration > 2147483647) { return false }

    const artist = await getArtistById(track.artist);
    return artist.success;
}
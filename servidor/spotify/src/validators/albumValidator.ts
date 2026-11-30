import { Album } from "../interfaces/album/album";
import { MAXTITLE } from "../interfaces/album/albumConst";
import { getArtistById } from "../serveis/artistService";

export async function validatorAlbum(album: Album): Promise<boolean> {
    if (
        !album ||
        typeof album.title !== "string" ||
        typeof album.artist_id !== "string" ||
        typeof album.date !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(album.artist_id) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(album.date) ||
        Number.isNaN(Date.parse(album.date))
    ) {
        return false;
    }

    const longTitle: number = album.title.trim().replace(/\s+/g, " ").length;

    if (longTitle === 0 || longTitle > MAXTITLE) return false;

    const artist = await getArtistById(album.artist_id);
    return artist.success;

}
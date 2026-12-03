import { MAXTITLE } from "../interfaces/playList/constPlayList";
import { PlayList } from "../interfaces/playList/playList";
import { getUserById } from "../serveis/userService";

export async function isValidPlayList(pl: PlayList): Promise<boolean> {
    if (
        !pl ||
        typeof pl.tittle !== "string" ||
        typeof pl.user !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(pl.user)
    ) {
        return false;
    }
    const longTitol: number = pl.tittle.trim().replace(/\s+/g, " ").length;
    if (longTitol === 0 || longTitol > MAXTITLE) { return false }

    const user = await getUserById(pl.user);
    return user.success;
}

import { History } from "../interfaces/history/history";
import { getTrackById } from "../serveis/trackService";
import { getUserById } from "../serveis/userService";

export async function isValidHistori(histori: History): Promise<boolean> {
    if (
        !histori ||
        typeof histori.track !== "string" ||
        typeof histori.user !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(histori.track) ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(histori.user)
    ) {
        return false;
    }

    const [user, track] = await Promise.all([
        getUserById(histori.user),
        getTrackById(histori.track),
    ]);
    return user.success && track.success;
}
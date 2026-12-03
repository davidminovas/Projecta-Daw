import { User } from "../interfaces/user/user";
import { MAXEMAIL } from "../interfaces/user/userConst";
import { getCountryById } from "../serveis/countryService";

export async function isValidUser(user: User): Promise<boolean> {
    if (
        !user ||
        typeof user.id !== "string" ||
        typeof user.email !== "string" ||
        typeof user.country !== "string" ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(user.id) ||
        !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(user.country)
    ) {
        return false;
    }
    const longEmail: number = user.email.trim().replace(/\s+/g, " ").length;
    if (longEmail === 0 || longEmail > MAXEMAIL) { return false }

    const country = await getCountryById(user.country);
    return country.success;
}
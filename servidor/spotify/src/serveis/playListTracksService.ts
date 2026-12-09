
import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { ErrorService } from "../interfaces/error/errorService";
import { PlayListTracksBd } from "../interfaces/playListTrack/playListTrackBD";
import { PlayListTrackCreate } from "../interfaces/playListTrack/playListTracks";
import { TrackBD } from "../interfaces/track/trackBD";
import { isValidPlayListTrack } from "../validators/playListTrackValidator";
import { DeletSuccessService } from "../interfaces/error/deletSuccessServes";
import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql"

export async function getTracksByPlaylistId(playlistId: string): Promise<TrackBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    request.input("playlistId", sql.UniqueIdentifier, playlistId);

    const queryText: string = `
        SELECT t.id, t.title, a.name AS artist, t.duration
        FROM PlaylistTracks pt
        INNER JOIN Track t ON t.id = pt.track_id
        INNER JOIN Artist a ON a.id = t.artist_id
        WHERE pt.playlist_id = @playlistId
    `;
    const result: IResult<TrackBD> = await request.query(queryText);
    return result.recordset;
}


export async function getAllPlayListTracks(playlistId?: string): Promise<PlayListTracksBd[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = playlistId
        ? `SELECT playlist_id, track_id FROM PlaylistTracks WHERE playlist_id = @playlistId`
        : `SELECT playlist_id, track_id FROM PlaylistTracks`;
    if (playlistId) {
        request.input("playlistId", sql.UniqueIdentifier, playlistId);
    }
    const result: IResult<PlayListTracksBd> = await request.query(queryText);
    return result.recordset;

}

export async function createPlayListTrack(playListTracks: PlayListTrackCreate): Promise<CreateSuccessService | ErrorService> {

    if (!await isValidPlayListTrack(playListTracks)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    request.input("playlist_id", sql.UniqueIdentifier, playListTracks.playlist_id);
    request.input("track_id", sql.UniqueIdentifier, playListTracks.track_id);

    const existing: IResult<PlayListTracksBd> = await request.query(
        `SELECT playlist_id, track_id FROM PlaylistTracks WHERE playlist_id = @playlist_id AND track_id = @track_id`
    );
    if (existing.recordset.length > 0) {
        return { success: false, code: 409, message: "La cançó ja forma part d'aquesta playlist" };
    }

    const queryText: string = `INSERT INTO PlaylistTracks(playlist_id, track_id)
        VALUES(@playlist_id, @track_id)`;

    const result: IResult<number> = await request.query(queryText);

    return { success: true, data: result.rowsAffected[0], code: 201 };

}

export async function deletePlayListTrack(
    playlistId: string,
    trackId: string
): Promise<DeletSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `DELETE FROM PlaylistTracks
        WHERE playlist_id = @playlist_id AND track_id = @track_id`;
    request.input("playlist_id", sql.UniqueIdentifier, playlistId);
    request.input("track_id", sql.UniqueIdentifier, trackId);

    const result: IResult<PlayListTracksBd> = await request.query(queryText);
    if (result.rowsAffected[0] === 0) {
        return {
            success: false,
            code: 404,
            message: "Track not found"
        }
    }

    return {
        success: true,
        code: 204,
    } as DeletSuccessService;


}



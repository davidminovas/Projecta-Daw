
import { AlbumTrack } from "../interfaces/albumTrack/albumTrack";
import { AlbumTrackBD } from "../interfaces/albumTrack/albumTrackBD";
import { AlbumTrackView } from "../interfaces/albumTrack/albumTrackView";
import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { ErrorService } from "../interfaces/error/errorService";
import { validatorAlbumTrack } from "../validators/albumTrackValidator";
import { ConnectionPool, IResult } from "mssql";
import sql from "mssql";
import { getConnection } from "../config/database";
import { DeletSuccessService } from "../interfaces/error/deletSuccessServes";



export async function createAlbumTrack(albumTrack: AlbumTrack): Promise<CreateSuccessService | ErrorService> {

    if (!await validatorAlbumTrack(albumTrack)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    request.input("album_id", sql.UniqueIdentifier, albumTrack.album_id);
    request.input("track_id", sql.UniqueIdentifier, albumTrack.track_id);

    const existing: IResult<AlbumTrackBD> = await request.query(
        `SELECT id FROM AlbumTracks WHERE album_id = @album_id AND track_id = @track_id`
    );
    if (existing.recordset.length > 0) {
        return { success: false, code: 409, message: "La cançó ja forma part d'aquest àlbum" };
    }

    const queryText: string = `Insert INTO AlbumTracks(album_id,track_id)
    VALUES(@album_id,@track_id)
    `;

    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] }

}

export async function getAlbumTracks(albumId: string): Promise<AlbumTrackView[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("album_id", sql.UniqueIdentifier, albumId);

    const queryText: string = `
        SELECT albumTrack.id, albumTrack.album_id, albumTrack.track_id,
            track.title, artist.name AS artist, track.duration
        FROM AlbumTracks AS albumTrack
        INNER JOIN Track AS track ON track.id = albumTrack.track_id
        INNER JOIN Artist AS artist ON artist.id = track.artist_id
        WHERE albumTrack.album_id = @album_id
        ORDER BY track.title
    `;
    const result: IResult<AlbumTrackView> = await request.query(queryText);
    return result.recordset;
}

export async function deleteAlbumTrack(idAlbumTrack: string): Promise<DeletSuccessService | ErrorService> {

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, idAlbumTrack);

    const queryText: string = `DELETE FROM AlbumTracks WHERE id = @id`;
    const result: IResult<AlbumTrackBD> = await request.query(queryText);
    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "AlbumTracks not found" };
    }

    return { success: true, code: 200 } as DeletSuccessService;
}
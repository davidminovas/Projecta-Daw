
import { AlbumTrack } from "../interfaces/albumTrack/albumTrack";
import { AlbumTrackBD } from "../interfaces/albumTrack/albumTrackBD";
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



export async function deleteArtistTrack(idAlbumTrack: string): Promise<DeletSuccessService | ErrorService> {

     const pool: ConnectionPool = await getConnection();
     const request: sql.Request = pool.request();
 
    const queryText: string = `Delete from Track Where AlbumTracks.id = @id`;
    request.input("id", sql.UniqueIdentifier, idAlbumTrack);
 
     const result: IResult<AlbumTrackBD> = await request.query(queryText);
    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "AlbumTracks not found" };
    }


    return { success: true, code: 200 } as DeletSuccessService;
}
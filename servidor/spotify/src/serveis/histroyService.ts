import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { ErrorService } from "../interfaces/error/errorService";
import { HistoryBD } from "../interfaces/history/historyBD";
import { isValidHistori } from "../validators/history.validator";
import { History } from "../interfaces/history/history";
import { HistoryView } from "../interfaces/history/historyView";
import sql, { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";

export async function getAllHistory(): Promise<HistoryView[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `
        SELECT history.id, history.user_id, [User].email,
            history.track_id, Track.title AS track_title,
            Artist.name AS artist, history.[date] AS date
        FROM History AS history
        INNER JOIN [User] ON [User].id = history.user_id
        INNER JOIN Track ON Track.id = history.track_id
        INNER JOIN Artist ON Artist.id = Track.artist_id
        ORDER BY history.[date] DESC
    `;
    const result: IResult<HistoryView> = await request.query(queryText);
    return result.recordset;
}

export async function getHistoryByUserId(userId: string): Promise<HistoryView[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("userId", sql.UniqueIdentifier, userId);

    const queryText: string = `
        SELECT history.id, history.user_id, [User].email,
            history.track_id, Track.title AS track_title,
            Artist.name AS artist, history.[date] AS date
        FROM History AS history
        INNER JOIN [User] ON [User].id = history.user_id
        INNER JOIN Track ON Track.id = history.track_id
        INNER JOIN Artist ON Artist.id = Track.artist_id
        WHERE history.user_id = @userId
        ORDER BY history.[date] DESC
    `;
    const result: IResult<HistoryView> = await request.query(queryText);
    return result.recordset;
}

export async function getHistoryById(idHistory: string): Promise<HistoryBD | undefined> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, idHistory);
    const result: IResult<HistoryBD> = await request.query(
        `SELECT id, user_id AS [user], track_id AS track, [date] AS date FROM History WHERE id = @id`
    );
    return result.recordset[0];
}

export async function createHistory(history: History): Promise<CreateSuccessService | ErrorService> {
    if (!await isValidHistori(history)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("user_id", sql.UniqueIdentifier, history.user);
    request.input("track_id", sql.UniqueIdentifier, history.track);
    const result: IResult<number> = await request.query(
        `INSERT INTO History(user_id, track_id) VALUES(@user_id, @track_id)`
    );

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function addTrackUserHistory(historyTrack: History): Promise<CreateSuccessService | ErrorService> {

    if (!await isValidHistori(historyTrack)) {
        return { success: false, code: 400, message: "Invalid data" };
    }


    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `Insert INTO History(user_id,track_id)
            VALUES(@user_id,@track_id)
    `;


    request.input("user_id", sql.UniqueIdentifier, historyTrack.user);
    request.input("track_id", sql.UniqueIdentifier, historyTrack.track);


    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] }
}
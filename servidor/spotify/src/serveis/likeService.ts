import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { DeletSuccessService } from "../interfaces/error/deletSuccessServes";
import { ErrorService } from "../interfaces/error/errorService";
import { isValidLike } from "../validators/likeValidator";
import sql from "mssql";

interface LikeRecord {
    track_id: string;
}

interface LikeCountRecord {
    like_count: number;
}

export async function getLikedTrackIds(userId: string): Promise<string[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("user_id", sql.UniqueIdentifier, userId);

    const result: IResult<LikeRecord> = await request.query(
        `SELECT track_id FROM Likes WHERE user_id = @user_id`
    );
    return result.recordset.map(like => like.track_id);
}

export async function getLikeCountByTrack(trackId: string): Promise<number> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("track_id", sql.UniqueIdentifier, trackId);

    const result: IResult<LikeCountRecord> = await request.query(
        `SELECT COUNT(*) AS like_count FROM Likes WHERE track_id = @track_id`
    );
    return result.recordset[0].like_count;
}

export async function addLike(like: unknown): Promise<CreateSuccessService | ErrorService> {
    if (!isValidLike(like)) {
        return { success: false, code: 400, message: "Invalid like data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("user_id", sql.UniqueIdentifier, like.user_id);
    request.input("track_id", sql.UniqueIdentifier, like.track_id);

    const existing: IResult<LikeRecord> = await request.query(
        `SELECT track_id FROM Likes WHERE user_id = @user_id AND track_id = @track_id`
    );
    if (existing.recordset.length > 0) {
        return { success: false, code: 409, message: "La cançó ja és als favorits." };
    }

    const result: IResult<number> = await request.query(
        `INSERT INTO Likes(user_id, track_id) VALUES(@user_id, @track_id)`
    );
    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function removeLike(
    userId: string,
    trackId: string
): Promise<DeletSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("user_id", sql.UniqueIdentifier, userId);
    request.input("track_id", sql.UniqueIdentifier, trackId);

    const result: IResult<LikeRecord> = await request.query(
        `DELETE FROM Likes WHERE user_id = @user_id AND track_id = @track_id`
    );
    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "Like not found." };
    }

    return { success: true, code: 204 } as DeletSuccessService;
}

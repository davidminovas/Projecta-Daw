import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql";

interface LikeRecord {
    track_id: string;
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



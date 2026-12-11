import { CreateSuccessService } from "../interfaces/error/createSucessServide";
import { ErrorService } from "../interfaces/error/errorService";
import { User } from "../interfaces/user/user";
import { UserBD } from "../interfaces/user/userBD";
import { isValidUser } from "../validators/userValidator";
import { PutSuccessService } from "../interfaces/error/putSucessServidee";
import { DeletSuccessService } from "../interfaces/error/deletSuccessServes";
import { ConnectionPool, IResult, } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql"
import { SelectSuccessService } from "../interfaces/error/selectSucessService";



export async function getAllUser(): Promise<UserBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `Select *from [User]`;
    const result: IResult<UserBD> = await request.query(queryText);
    return result.recordset;

}

export async function getUserById(idUser: string): Promise<SelectSuccessService<UserBD> | ErrorService> {


    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();


    const queryText: string = `Select * from [User] AS U Where U.id = @id`;
    request.input("id", sql.UniqueIdentifier, idUser);



    const result: IResult<UserBD> = await request.query(queryText);


    if (result.recordset.length === 0) {
        return {
            success: false,
            code: 404,
            message: "User not found."
        }
    }


    return {
        success: true,
        code: 200,
        data: result.recordset[0]
    };

}


export async function createUser(user: User): Promise<CreateSuccessService | ErrorService> {


    if (!await isValidUser(user)) {
        return { success: false, code: 400, message: "Invalid data" };
    }



    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `INSERT INTO [User](id,email,country_id)
        VALUES(@id,@email,@country_id)`;


    request.input("id", sql.UniqueIdentifier, user.id);
    request.input("email", sql.NVarChar, user.email.trim());
    request.input("country_id", sql.UniqueIdentifier, user.country);

    const result: IResult<number> = await request.query(queryText);


    return { success: true, data: result.rowsAffected[0], code: 201 };




}

export async function substitUser(user: User, idUser: string): Promise<PutSuccessService | ErrorService> {
    if (!await isValidUser(user)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `UPDATE [User] SET 
    email=@email,country_id=@country_id
    where id=@id
    `;

    request.input("id", sql.UniqueIdentifier, idUser);
    request.input("email", sql.NVarChar, user.email.trim());
    request.input("country_id", sql.UniqueIdentifier, user.country);

    const result: IResult<number> = await request.query(queryText);

    if (result.rowsAffected[0] === 0) {
        return {
            success: false,
            code: 404,
            message: "User not found"
        }
    }

    return { success: true, code: 200, data: result.rowsAffected[0] }
}

export async function deleteUser(idUser: string): Promise<DeletSuccessService | ErrorService> {
    const pool: ConnectionPool = await getConnection();
    const transaction = new sql.Transaction(pool);
    await transaction.begin();

    try {
        const request: sql.Request = new sql.Request(transaction);
        request.input("id", sql.UniqueIdentifier, idUser);

        const existingUser: IResult<UserBD> = await request.query(
            `SELECT id FROM [User] WHERE id = @id`
        );
        if (existingUser.recordset.length === 0) {
            await transaction.rollback();
            return {
                success: false,
                code: 404,
                message: "User not found"
            };
        }

        await request.query(`
            DELETE FROM PlaylistTracks
            WHERE playlist_id IN (SELECT id FROM Playlist WHERE user_id = @id)
        `);
        await request.query(`DELETE FROM Playlist WHERE user_id = @id`);
        await request.query(`DELETE FROM History WHERE user_id = @id`);
        await request.query(`DELETE FROM Likes WHERE user_id = @id`);

        const result: IResult<UserBD> = await request.query(
            `DELETE FROM [User] WHERE id = @id`
        );
        if (result.rowsAffected[0] === 0) {
            await transaction.rollback();
            return {
                success: false,
                code: 404,
                message: "User not found"
            };
        }

        await transaction.commit();
    } catch (error) {
        await transaction.rollback();
        throw error;
    }

    return {
        success: true,
        code: 204,
    } as DeletSuccessService;

}

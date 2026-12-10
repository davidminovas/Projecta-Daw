USE SpotifyDB;

IF OBJECT_ID(N'dbo.Likes', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Likes (
        user_id UNIQUEIDENTIFIER NOT NULL,

        track_id UNIQUEIDENTIFIER NOT NULL,

        [date] DATETIME2 NOT NULL
            CONSTRAINT DF_Likes_Date DEFAULT SYSDATETIME(),

        CONSTRAINT PK_Likes
            PRIMARY KEY (user_id, track_id),

        CONSTRAINT FK_Likes_User
            FOREIGN KEY (user_id)
            REFERENCES dbo.[User](id)
            ON DELETE CASCADE,

        CONSTRAINT FK_Likes_Track
            FOREIGN KEY (track_id)
            REFERENCES dbo.Track(id)
            ON DELETE CASCADE
    );
END;

import { SQLiteDatabase } from "expo-sqlite";

const DB_VERSION = 2;

/**
 * Automatically initializes the SQLite database schema when the SQLite provider is initialized.
 * This function checks and updates the database schema if necessary and ensures the correct version of the database is used.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance provided by the SQLite provider.
 * @returns {Promise<undefined | null>} Resolves when the database initialization process is complete.
 * @throws {Error} If the database user version cannot be fetched or if the initialization fails.
 *
 * @example
 * const db = SQLite.openDatabase("myDatabase.db"); // This triggers the automatic call to initializeSQLite
 *
 * @description
 * This function:
 * 1. Is automatically invoked when the SQLite provider is called.
 * 2. Checks the current `user_version` of the database using `PRAGMA user_version`.
 * 3. If the version is outdated (less than the current `DB_VERSION` provided above), it updates the database schema.
 * 4. Creates tables if the database is newly initialized (`user_version === 0`).
 *
 * Tables Created:
 * - **Journals**: Stores journal metadata with timestamps for creation and updates.
 * - **Entries**: Stores journal entries linked to specific journals.
 * - **Tags**: Stores tag metadata.
 * - **JournalTags**: Creates a many-to-many relationship between journals and tags.
 * - **Images**: Stores image data, including local and online URLs, along with upload status of each image.
 */
export async function initializeSQLite(db: SQLiteDatabase): Promise<void> {
    let result = await db.getFirstAsync<{user_version: number}>("PRAGMA user_version");

    if (!result || typeof result?.user_version !== 'number') {
        throw new Error("Failed to fetch user_version from the database.");
    }

    if (result.user_version >= DB_VERSION) {
        console.log("DB Version is up to date!");
        return;
    }; 

    let {user_version} = result;
    // Initialziing the DB Version to 1 if the user_version is 0
    if (user_version === 0) {
        await db.execAsync('PRAGMA foreign_keys = ON');
        await db.execAsync(`
            PRAGMA journal_mode = 'wal';
            CREATE TABLE Journals (
                JournalID INTEGER PRIMARY KEY NOT NULL,
                Title TEXT NOT NULL,
                CreatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                UpdatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
            CREATE TABLE Entries (
                EntryID INTEGER PRIMARY KEY NOT NULL,
                JournalID INTEGER NOT NULL,
                Date TEXT NOT NULL,
                Title TEXT NOT NULL,
                Content TEXT NOT NULL,
                FOREIGN KEY (JournalID) REFERENCES Journals (JournalID)
            );
            CREATE TABLE Tags (
                TagID INTEGER PRIMARY KEY NOT NULL,
                TagName TEXT NOT NULL
            );
            CREATE TABLE JournalTags (
                JournalID INTEGER NOT NULL,
                TagID INTEGER NOT NULL,
                PRIMARY KEY (JournalID, TagID),
                FOREIGN KEY (JournalID) REFERENCES Journals (JournalID) ON DELETE CASCADE,
                FOREIGN KEY (TagID) REFERENCES Tags (TagID) ON DELETE CASCADE
            );
            CREATE TABLE Images (
                ImageID INTEGER PRIMARY KEY NOT NULL,
                JournalID INTEGER NOT NULL,
                EntryID INTEGER NOT NULL,
                CreatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                LocalURL TEXT NOT NULL,
                OnlineURL TEXT,
                UploadStatus TEXT NOT NULL CHECK (UploadStatus IN ('Pending', 'InProgress', 'Completed', 'Failed')),
                FOREIGN KEY (JournalID) REFERENCES Journals (JournalID) ON DELETE CASCADE,
                FOREIGN KEY (EntryID) REFERENCES Entries (EntryID) ON DELETE CASCADE
            );
        `);

        // The user version prepares it for next migration change if needed, (current migration target = 1)
        user_version = 1;
        await db.execAsync("PRAGMA user_version = 1");
        console.log("DB Version migrated to Version 1 successfully!")
    }

    // User version 2
    if (user_version === 1) {
        await db.execAsync(`
            CREATE TABLE Users (
                UserID INTEGER PRIMARY KEY NOT NULL,
                Email TEXT NOT NULL UNIQUE,
                Username TEXT NOT NULL,
                Avatar TEXT,
                CreatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
                UpdatedAt TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // The user version prepares it for next migration change if needed, (current migration target = 2)
        user_version = 2;
        await db.execAsync("PRAGMA user_version = 2");
        console.log("DB Version migrated to Version 2 successfully!")
    }

    console.log("DB Version migrated to latest version successfully!")
    return;
}

import { SQLiteDatabase } from "expo-sqlite";

/**
 * Creates a new user profile in the Users table.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @param {string} username - The username of the user.
 * @param {string} email - The email address (can be empty for simple profile).
 * @param {string} avatar - Optional avatar URL or path.
 * @returns {Promise<number>} The ID of the newly created user.
 *
 * @example
 * const db = SQLite.openDatabase("myDatabase.db");
 * try {
 *   const userId = await createUserProfile(db, "john_doe", "john@example.com", "");
 *   console.log("User created with ID:", userId);
 * } catch (err) {
 *   console.error("Error creating user:", err);
 * }
 */
export async function createUserProfile(
    db: SQLiteDatabase, 
    username: string, 
    email: string = "", 
    avatar: string = ""
): Promise<number> {
    const result = await db.runAsync(`
        INSERT INTO Users (Username, Email, Avatar) VALUES (?, ?, ?);
    `, [username, email, avatar]);
    
    const userId = result.lastInsertRowId;
    if (!userId) {
        throw new Error("Failed to retrieve the ID of the inserted user.");
    }

    return userId;
}

/**
 * Retrieves the current user profile from the Users table.
 * Since this is a single-user app, it returns the first (and only) user.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @returns {Promise<{
 *   UserID: number;
 *   Username: string;
 *   Email: string;
 *   Avatar: string | null;
 *   CreatedAt: string;
 *   UpdatedAt: string;
 * } | null>} The user profile or null if no user exists.
 *
 * @example
 * const user = await getCurrentUserProfile(db);
 * if (user) {
 *   console.log("Current user:", user.Username);
 * }
 */
export async function getCurrentUserProfile(db: SQLiteDatabase): Promise<{
    UserID: number;
    Username: string;
    Email: string;
    Avatar: string | null;
    CreatedAt: string;
    UpdatedAt: string;
} | null> {
    const result = await db.getFirstAsync<{
        UserID: number;
        Username: string;
        Email: string;
        Avatar: string | null;
        CreatedAt: string;
        UpdatedAt: string;
    }>(`
        SELECT * FROM Users ORDER BY CreatedAt ASC LIMIT 1;
    `);

    return result || null;
}

/**
 * Updates the current user profile in the Users table.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @param {string} username - The new username.
 * @param {string} email - The new email address.
 * @param {string} avatar - The new avatar URL or path.
 * @returns {Promise<boolean>} True if the update was successful, false otherwise.
 *
 * @example
 * const success = await updateUserProfile(db, "new_username", "new@email.com", "avatar.png");
 * if (success) {
 *   console.log("User profile updated successfully");
 * }
 */
export async function updateUserProfile(
    db: SQLiteDatabase,
    username: string,
    email: string = "",
    avatar: string = ""
): Promise<boolean> {
    try {
        const result = await db.runAsync(`
            UPDATE Users 
            SET Username = ?, Email = ?, Avatar = ?, UpdatedAt = CURRENT_TIMESTAMP
            WHERE UserID = (SELECT UserID FROM Users ORDER BY CreatedAt ASC LIMIT 1);
        `, [username, email, avatar]);

        return result.changes > 0;
    } catch (error) {
        console.error("Error updating user profile:", error);
        return false;
    }
}

/**
 * Checks if a user profile exists in the database.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @returns {Promise<boolean>} True if a user exists, false otherwise.
 *
 * @example
 * const hasUser = await hasUserProfile(db);
 * if (!hasUser) {
 *   // Show onboarding
 * }
 */
export async function hasUserProfile(db: SQLiteDatabase): Promise<boolean> {
    const result = await db.getFirstAsync<{ count: number }>(`
        SELECT COUNT(*) as count FROM Users;
    `);

    return result ? result.count > 0 : false;
}

import { SQLiteDatabase } from "expo-sqlite";

/**
 * Inserts a new image entry into the Images table in the database.
 * 
 * @param db The SQLite database instance to interact with.
 * @param journalID The JournalID associated with the image.
 * @param entryID The EntryID associated with the image.
 * @param localURL The local file path for the image.
 * @param uploadStatus The upload status of the image (e.g., 'Pending', 'InProgress', 'Completed', 'Failed').
 * 
 * @returns A promise that resolves to the ID of the newly inserted image entry.
 */
export async function createImageEntry(db: SQLiteDatabase) {
    const uploadStatus = 'Pending';

}

// export async function updateImageSoure(params:type) {
    
// }
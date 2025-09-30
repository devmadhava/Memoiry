import { EntryData } from "@/types/crud-types";
import { SQLiteDatabase } from "expo-sqlite";

/**
 * Fetches the details of an entry along with its associated journal ID and title using the entry ID.
 * If the entry does not exist, only journal details are returned.
 *
 * @param db - The SQLite database instance.
 * @param entryId - The ID of the entry to fetch.
 * @returns The entry and journal details, with entry fields being null if not found.
 */
export async function fetchEntryById(
    db: SQLiteDatabase,
    entryId: number
): Promise<{
    JournalID: number;
    JournalTitle: string;
    CreatedAt: string;
    EntryID: number | null;
    Date: string | null;
    Title: string | null;
    Content: string | null;
} | null> {
    const query = `
        SELECT 
            J.JournalID,
            J.Title AS JournalTitle,
            J.CreatedAt,
            E.EntryID,
            E.Date,
            E.Title,
            E.Content
        FROM Journals J
        LEFT JOIN Entries E ON J.JournalID = E.JournalID AND E.EntryID = ?
        WHERE E.EntryID = ? OR E.EntryID IS NULL;
    `;

    const result = await db.getFirstAsync<{
        JournalID: number;
        JournalTitle: string;
        CreatedAt: string;
        EntryID: number | null;
        Date: string | null;
        Title: string | null;
        Content: string | null;
    }>(query, [entryId, entryId]);

    return result || null;
}


/**
 * Fetches the details of an entry along with its associated journal ID and title using journal ID and date.
 * If no entry exists for the given journal and date, only journal details are returned.
 *
 * @param db - The SQLite database instance.
 * @param journalId - The ID of the journal.
 * @param date - The date of the entry in `YYYY-MM-DD` format.
 * @returns The entry and journal details, with entry fields being null if not found.
 */
export async function fetchEntryByJournalIdAndEntryDate(
    db: SQLiteDatabase,
    journalId: number,
    date: string
): Promise<{
    JournalID: number;
    JournalTitle: string;
    CreatedAt: string;
    EntryID: number | null;
    Date: string | null;
    Title: string | null;
    Content: string | null;
} | null> {
    const query = `
        SELECT 
            J.JournalID,
            J.Title AS JournalTitle,
            J.CreatedAt,
            E.EntryID,
            E.Date,
            E.Title,
            E.Content
        FROM Journals J
        LEFT JOIN Entries E ON J.JournalID = E.JournalID AND E.Date = ?
        WHERE J.JournalID = ?;
    `;

    const result = await db.getFirstAsync<{
        JournalID: number;
        JournalTitle: string;
        CreatedAt: string;
        EntryID: number | null;
        Date: string | null;
        Title: string | null;
        Content: string | null;
    }>(query, [date, journalId]);

    return result || null;
}

/**
 * Saves or updates an entry for a given journal ID and date.
 * If an entry already exists, it updates the existing entry. Otherwise, it creates a new entry.
 * Updates the journal's UpdatedAt field whenever an entry is created or updated.
 *
 * @param db - The SQLite database instance.
 * @param journalId - The ID of the journal.
 * @param date - The date for the entry in `YYYY-MM-DD` format.
 * @param title - The title of the entry.
 * @param content - The content of the entry.
 * @returns The ID of the saved or updated entry.
 */
export async function saveEntryByJournalIdAndDate(
    db: SQLiteDatabase,
    journalId: number,
    date: string,
    title: string,
    content: string
): Promise<number | null> {
    // Check if an entry already exists for the given journal and date
    const checkQuery = `
        SELECT EntryID
        FROM Entries
        WHERE JournalID = ? AND Date = ?;
    `;
    const existingEntry = await db.getFirstAsync<{ EntryID: number }>(checkQuery, [journalId, date]);

    if (existingEntry) {
        // Update the existing entry
        const updateEntryQuery = `
            UPDATE Entries
            SET Title = ?, Content = ?
            WHERE EntryID = ?;
        `;
        await db.runAsync(updateEntryQuery, [title, content, existingEntry.EntryID]);
    } else {
        // Insert a new entry
        const insertEntryQuery = `
            INSERT INTO Entries (JournalID, Date, Title, Content)
            VALUES (?, ?, ?, ?);
        `;
        await db.runAsync(insertEntryQuery, [journalId, date, title, content]);
    }

    // Update the journal's UpdatedAt field
    const updateJournalQuery = `
        UPDATE Journals
        SET UpdatedAt = CURRENT_TIMESTAMP
        WHERE JournalID = ?;
    `;
    await db.runAsync(updateJournalQuery, [journalId]);

    // Get the EntryID for the updated or inserted entry
    const entryIdQuery = `
        SELECT EntryID
        FROM Entries
        WHERE JournalID = ? AND Date = ?;
    `;
    const savedEntry = await db.getFirstAsync<{ EntryID: number }>(entryIdQuery, [journalId, date]);

    if (!savedEntry) {
        return null;
    }

    return savedEntry.EntryID;
}

import { HomeScreenData } from "@/types/crud-types";
import { SQLiteDatabase } from "expo-sqlite";

/**
 * Inserts a new journal entry into the `Journals` table.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @param {string} title - The title of the journal.
 * @returns {Promise<number>} The ID of the newly created journal.
 *
 * @example
 * const db = SQLite.openDatabase("myDatabase.db");
 * try {
 *   const id = await createJournalEntry(db, "My First Journal");
 *   console.log("Journal created with ID:", id);
 * } catch (err) {
 *   console.error("Error creating journal:", err);
 * }
 */
export async function createJournalEntry(db: SQLiteDatabase, title: string, tag: string): Promise<number> {
    const result = await db.runAsync(`
        INSERT INTO Journals (Title) VALUES (?);
    `, [title]);
    
    const journalId = result.lastInsertRowId;
    if (!journalId) {
        throw new Error("Failed to retrieve the ID of the inserted journal.");
    }

    // Check if the tag already exists
    const existingTagResult = await db.getFirstAsync<{ TagID: number }>(
        'SELECT TagID FROM Tags WHERE TagName = ?',
        [tag]
    );

    let tagId: number;
    if (existingTagResult?.TagID) {
        tagId = existingTagResult.TagID;
    } else {
        const tagResult = await db.runAsync(`
            INSERT INTO Tags (TagName) VALUES (?);
        `, [tag]);

        tagId = tagResult.lastInsertRowId;
        if (!tagId) {
            throw new Error("Failed to retrieve the ID of the inserted tag.");
        }
    }

    // Associate the journal with the tag in the JournalTags table
    await db.runAsync(`
        INSERT INTO JournalTags (JournalID, TagID) VALUES (?, ?);
    `, [journalId, tagId]);

    return journalId;
}

/**
 * Fetches a journal by its ID.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @param {number} journalId - The ID of the journal to fetch.
 * @returns {Promise<{
 *   JournalID: number;
 *   Title: string;
 *   CreatedAt: string;
 *   UpdatedAt: string;
 * } | null>} The journal data or null if not found.
 *
 * @example
 * const journal = await fetchJournalById(db, 1);
 * console.log(journal);
 */
export async function fetchJournalById(
    db: SQLiteDatabase,
    journalId: number
): Promise<{
    JournalID: number;
    Title: string;
    CreatedAt: string;
    UpdatedAt: string;
} | null> {
    const result = await db.getFirstAsync<{
        JournalID: number;
        Title: string;
        CreatedAt: string;
        UpdatedAt: string;
    }>(`
        SELECT JournalID, Title, CreatedAt, UpdatedAt
        FROM Journals
        WHERE JournalID = ?;
    `, [journalId]);

    return result || null;
}

/**
 * Fetches all journals with their tags, regardless of whether they have entries for a specific date.
 * This function shows all journals that were created before or on the selected date.
 *
 * @async
 * @param {SQLiteDatabase} db - The SQLite database instance.
 * @param {string} date - The date for filtering journals (format: YYYY-MM-DD).
 * @returns {Promise<HomeScreenData[]>} An array of journal objects with associated tags and entry details (if any).
 *
 * @example
 * const journals = await fetchAllJournalsForDate(db, "2024-12-18");
 * console.log(journals);
 */
export async function fetchAllJournalsForDate(
    db: SQLiteDatabase,
    date: string
): Promise<HomeScreenData[]> {
    // Query to fetch all journals created before or on the given date
    const journalsQuery = `
        SELECT 
            J.JournalID,
            J.Title,
            J.CreatedAt,
            J.UpdatedAt,
            E.EntryID,
            E.Date AS EntryDate,
            E.Title AS EntryTitle,
            E.Content AS EntryContent
        FROM Journals J
        LEFT JOIN Entries E ON J.JournalID = E.JournalID AND E.Date = ?
        WHERE DATE(J.CreatedAt) <= ?
        ORDER BY J.CreatedAt DESC;
    `;

    const journalRows = await db.getAllAsync<{
        JournalID: number;
        Title: string;
        CreatedAt: string;
        UpdatedAt: string;
        EntryID: number | null;
        EntryDate: string | null;
        EntryTitle: string | null;
        EntryContent: string | null;
    }>(journalsQuery, [date, date]);

    if (!journalRows || journalRows.length === 0) {
        return [];
    }

    // Fetch tags for all journals in a single query
    const journalIds = journalRows.map((j) => j.JournalID).join(",");
    const tagsQuery = `
        SELECT JT.JournalID, T.TagName
        FROM JournalTags JT
        INNER JOIN Tags T ON JT.TagID = T.TagID
        WHERE JT.JournalID IN (${journalIds});
    `;

    const tagRows = await db.getAllAsync<{
        JournalID: number;
        TagName: string;
    }>(tagsQuery);

    // Group tags by journal
    const tagMap = tagRows.reduce((map, row) => {
        if (!map[row.JournalID]) {
            map[row.JournalID] = [];
        }
        map[row.JournalID].push(row.TagName);
        return map;
    }, {} as Record<number, string[]>);

    // Combine journals with their tags and entries
    return journalRows.map((journal) => ({
        JournalID: journal.JournalID,
        Title: journal.Title,
        CreatedAt: journal.CreatedAt,
        UpdatedAt: journal.UpdatedAt,
        Tags: tagMap[journal.JournalID] || [],
        Entry: journal.EntryID
            ? {
                  EntryID: journal.EntryID,
                  Date: journal.EntryDate,
                  Title: journal.EntryTitle,
                  Content: journal.EntryContent,
              }
            : null,
    }));
}





/**
 * Fetches all journals created on a specific date, along with their details and associated entries for that date.
 * If no entry exists for the journal on the given date, the entry data will be returned as null.
 *
 * @param db - The SQLite database instance.
 * @param date - The target date in `YYYY-MM-DD` format.
 * @returns An array of journals with their details and associated entry data (if any).
 */
export async function fetchJournalsWithEntriesOrEmptyForDate(
    db: SQLiteDatabase,
    date: string
): Promise<
    {
        JournalID: number;
        Title: string;
        CreatedAt: string;
        Entry: {
            EntryID: number | null;
            Date: string | null;
            Title: string | null;
            Content: string | null;
        } | null;
    }[]
> {
    // Query to fetch journals created on the specified date and their entries for the same date
    const query = `
        SELECT 
            J.JournalID,
            J.Title,
            J.CreatedAt,
            E.EntryID,
            E.Date AS EntryDate,
            E.Title AS EntryTitle,
            E.Content AS EntryContent
        FROM Journals J
        LEFT JOIN Entries E 
            ON J.JournalID = E.JournalID 
            AND E.Date = ?
        WHERE DATE(J.CreatedAt) = ?;
    `;

    const journalRows = await db.getAllAsync<{
        JournalID: number;
        Title: string;
        CreatedAt: string;
        EntryID: number | null;
        EntryDate: string | null;
        EntryTitle: string | null;
        EntryContent: string | null;
    }>(query, [date, date]);

    // Map the rows to the desired structure
    return journalRows.map((row) => ({
        JournalID: row.JournalID,
        Title: row.Title,
        CreatedAt: row.CreatedAt,
        Entry: row.EntryID
            ? {
                  EntryID: row.EntryID,
                  Date: row.EntryDate,
                  Title: row.EntryTitle,
                  Content: row.EntryContent,
              }
            : null,
    }));
}

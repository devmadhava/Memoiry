import { HomeScreenData } from "@/types/crud-types";
import { SQLiteDatabase } from "expo-sqlite";

/**
 * Searches journals and their associated entries based on a search term and filters them by a specific date.
 *
 * @param db - The SQLite database instance.
 * @param query - The search term to match tags, journal titles, or entry titles.
 * @param date - The target date in `YYYY-MM-DD` format for filtering entries.
 * @returns An array of journals with associated tags and entries matching the search term and date.
 */
export async function searchEntriesByTermAndDate(
    db: SQLiteDatabase,
    query: string,
    date: string
): Promise<HomeScreenData[]> {
    const searchQuery = `%${query}%`; // Prepare the search query for partial matching

    // Query to fetch journals, entries, and tags that match the search term
    const journalsWithEntriesQuery = `
        SELECT 
            J.JournalID,
            J.Title AS JournalTitle,
            J.CreatedAt AS JournalCreatedAt,
            J.UpdatedAt AS JournalUpdatedAt,
            E.EntryID,
            E.Date AS EntryDate,
            E.Title AS EntryTitle,
            E.Content AS EntryContent
        FROM Journals J
        LEFT JOIN Entries E ON J.JournalID = E.JournalID
        LEFT JOIN JournalTags JT ON J.JournalID = JT.JournalID
        LEFT JOIN Tags T ON JT.TagID = T.TagID
        WHERE 
            (J.Title LIKE ? OR
            E.Title LIKE ? OR
            T.TagName LIKE ?)
            AND (E.Date = ? OR E.EntryID IS NULL) -- Filter by date or allow empty entries
        GROUP BY J.JournalID, E.EntryID
        ORDER BY J.CreatedAt DESC;
    `;

    const journalRows = await db.getAllAsync<{
        JournalID: number;
        JournalTitle: string;
        JournalCreatedAt: string;
        JournalUpdatedAt: string;
        EntryID: number | null;
        EntryDate: string | null;
        EntryTitle: string | null;
        EntryContent: string | null;
    }>(journalsWithEntriesQuery, [searchQuery, searchQuery, searchQuery, date]);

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
        Title: journal.JournalTitle,
        CreatedAt: journal.JournalCreatedAt,
        UpdatedAt: journal.JournalUpdatedAt,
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
 * Resets the entire database by clearing all journal-related tables.
 * Deletes all data from Journals, Entries, Tags, JournalTags, Images, and Users tables.
 *
 * @param db - The SQLite database instance.
 * @returns A Promise that resolves when the database has been cleared.
 *
 * @example
 * const db = useSQLiteContext();
 * await resetDatabase(db);
 * console.log("Database reset successfully");
 */
export async function resetDatabase(db: SQLiteDatabase): Promise<void> {
    try {
        // Clear all tables individually
        await db.runAsync("DELETE FROM Journals;");
        await db.runAsync("DELETE FROM Entries;");
        await db.runAsync("DELETE FROM Tags;");
        await db.runAsync("DELETE FROM JournalTags;");
        await db.runAsync("DELETE FROM Images;");
        await db.runAsync("DELETE FROM Users;");

        console.log("Database reset successfully");
    } catch (error) {
        console.error("Failed to reset database:", error);
        throw new Error("Database reset failed: " + (error as Error).message);
    }
}

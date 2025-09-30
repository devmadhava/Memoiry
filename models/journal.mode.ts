/**
 * Represents a Journal entry in the database.
 */
interface Journal {
    /** Unique identifier for the journal (Primary Key). */
    JournalID: number;
    /** Title of the journal. */
    Title: string;
    /** Timestamp when the journal was created (default: CURRENT_TIMESTAMP). */
    CreatedAt: string;
    /** Timestamp when the journal was last updated (default: CURRENT_TIMESTAMP). */
    UpdatedAt: string;
}
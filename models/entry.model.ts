/**
 * Represents an Entry within a Journal.
 */
interface Entry {
    /** Unique identifier for the entry (Primary Key). */
    EntryID: number;
    /** Identifier for the associated journal (Foreign Key). */
    JournalID: number;
    /** Date of the entry. */
    Date: string;
    /** Title of the entry. */
    Title: string;
    /** Content of the entry. Stringified HTML Rich Text Data. */
    Content: string;
}
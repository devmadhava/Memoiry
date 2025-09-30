/**
 * Represents the many-to-many relationship between Journals and Tags.
 */
interface JournalTag {
    /** Identifier for the associated journal (Foreign Key). */
    JournalID: number;
    /** Identifier for the associated tag (Foreign Key). */
    TagID: number;
}
/**
 * Represents an Image associated with a Journal or Entry.
 */
interface Image {
    /** Unique identifier for the image (Primary Key). */
    ImageID: number;
    /** Identifier for the associated journal (Foreign Key). */
    JournalID: number;
    /** Identifier for the associated entry (Foreign Key). */
    EntryID: number;
    /** Timestamp when the image was added (default: CURRENT_TIMESTAMP). */
    CreatedAt: string;
    /** Local file path or URI for the image. */
    LocalURL: string;
    /** Optional online URL for the image, if uploaded. */
    OnlineURL?: string;

    /**
     * Upload status of the image.
     * - `Pending`: The upload has not started yet.
     * - `InProgress`: The upload is in progress.
     * - `Completed`: The upload has been completed successfully.
     * - `Failed`: The upload failed.
     */
    UploadStatus: 'Pending' | 'InProgress' | 'Completed' | 'Failed';
}
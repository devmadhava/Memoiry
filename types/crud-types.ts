export type HomeScreenData = {
  JournalID: number;
  Title: string;
  CreatedAt: string;
  UpdatedAt: string;
  Tags: string[];
  Entry: {
      EntryID: number | null;
      Date: string | null;
      Title: string | null;
      Content: string | null;
  } | null;
};


export type EntryData = {
  JournalID: number;
  JournalTitle: string;
  CreatedAt: string;
  EntryID: number | null;
  Date: string | null;
  Title: string | null;
  Content: string | null;
}
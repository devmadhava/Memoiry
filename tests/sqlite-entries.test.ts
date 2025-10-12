import {
  fetchEntryById,
  fetchEntryByJournalIdAndEntryDate,
  saveEntryByJournalIdAndDate,
} from "../services/sqlite/entries";
import { SQLiteDatabase } from "expo-sqlite";

jest.mock("expo-sqlite", () => ({
  openDatabase: jest.fn(() => ({
    getFirstAsync: jest.fn(),
    runAsync: jest.fn(),
  })),
}));

describe("fetchEntryById", () => {
  it("should fetch entry details by ID", async () => {
    const mockDb: Partial<SQLiteDatabase> = {
      getFirstAsync: jest.fn().mockResolvedValue({
        JournalID: 1,
        JournalTitle: "Test Journal",
        CreatedAt: "2025-10-10",
        EntryID: 1,
        Date: "2025-10-12",
        Title: "Test Entry",
        Content: "This is a test entry.",
      }),
    };

    const result = await fetchEntryById(mockDb as SQLiteDatabase, 1);

    expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
      expect.any(String),
      [1, 1]
    );
    expect(result).toEqual({
      JournalID: 1,
      JournalTitle: "Test Journal",
      CreatedAt: "2025-10-10",
      EntryID: 1,
      Date: "2025-10-12",
      Title: "Test Entry",
      Content: "This is a test entry.",
    });
  });
});

describe("fetchEntryByJournalIdAndEntryDate", () => {
  it("should fetch entry details by journal ID and date", async () => {
    const mockDb: Partial<SQLiteDatabase> = {
      getFirstAsync: jest.fn().mockResolvedValue({
        JournalID: 1,
        JournalTitle: "Test Journal",
        CreatedAt: "2025-10-10",
        EntryID: 1,
        Date: "2025-10-12",
        Title: "Test Entry",
        Content: "This is a test entry.",
      }),
    };

    const result = await fetchEntryByJournalIdAndEntryDate(mockDb as SQLiteDatabase, 1, "2025-10-12");

    expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
      expect.any(String),
      ["2025-10-12", 1]
    );
    expect(result).toEqual({
      JournalID: 1,
      JournalTitle: "Test Journal",
      CreatedAt: "2025-10-10",
      EntryID: 1,
      Date: "2025-10-12",
      Title: "Test Entry",
      Content: "This is a test entry.",
    });
  });
});

describe("saveEntryByJournalIdAndDate", () => {
  it("should save a new entry if it does not exist", async () => {
    const mockDb: Partial<SQLiteDatabase> = {
      getFirstAsync: jest.fn().mockResolvedValue(null),
      runAsync: jest.fn(),
    };

    const result = await saveEntryByJournalIdAndDate(
      mockDb as SQLiteDatabase,
      1,
      "2025-10-12",
      "New Entry",
      "This is a new entry."
    );

    expect(mockDb.getFirstAsync).toHaveBeenCalledWith(
      expect.any(String),
      [1, "2025-10-12"]
    );
    expect(mockDb.runAsync).toHaveBeenCalledTimes(3);
    expect(result).toBe(null);
  });
});
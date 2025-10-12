import {
    formatDate,
    compareStringDates,
    isValidDateBetweenCreatedJournalAndCurrent,
    isDateOnOrBeforeCurrent,
    isDateCurrentDate,
} from "../services/dates";

describe("formatDate", () => {
    it("should format a date to YYYY-MM-DD", () => {
        const date = new Date("2025-10-12T10:00:00Z");
        const result = formatDate(date);
        expect(result).toBe("2025-10-12");
    });
});

describe("compareStringDates", () => {
    it("should return CAN_CREATE for the same date", () => {
        const result = compareStringDates("2025-10-12", "2025-10-12");
        expect(result).toBe("CAN_CREATE");
    });

    it("should return CAN_CREATE for a future date", () => {
        const result = compareStringDates("2025-10-13", "2025-10-12");
        expect(result).toBe("CAN_CREATE");
    });

    it("should return CANNOT_CREATE for a past date", () => {
        const result = compareStringDates("2025-10-11", "2025-10-12");
        expect(result).toBe("CANNOT_CREATE");
    });
});

describe("isValidDateBetweenCreatedJournalAndCurrent", () => {
    it("should return VALID_DATE for a date within range", () => {
        const result = isValidDateBetweenCreatedJournalAndCurrent({
            journal: new Date("2025-10-10"),
            selected: new Date("2025-10-12"),
            current: new Date("2025-10-15"),
        });
        expect(result).toBe("VALID_DATE");
    });

    it("should return INVALID_DATE for a date out of range", () => {
        const result = isValidDateBetweenCreatedJournalAndCurrent({
            journal: new Date("2025-10-10"),
            selected: new Date("2025-10-16"),
            current: new Date("2025-10-15"),
        });
        expect(result).toBe("INVALID_DATE");
    });
});

describe("isDateOnOrBeforeCurrent", () => {
    it("should return VALID_DATE for a date on or before current", () => {
        const result = isDateOnOrBeforeCurrent({
            selected: new Date("2025-10-12"),
            current: new Date("2025-10-15"),
        });
        expect(result).toBe("VALID_DATE");
    });

    it("should return INVALID_DATE for a date after current", () => {
        const result = isDateOnOrBeforeCurrent({
            selected: new Date("2025-10-16"),
            current: new Date("2025-10-15"),
        });
        expect(result).toBe("INVALID_DATE");
    });
});

describe("isDateCurrentDate", () => {
    it("should return true for the current date", () => {
        const result = isDateCurrentDate({
            selected: new Date("2025-10-12"),
            current: new Date("2025-10-12"),
        });
        expect(result).toBe(true);
    });

    it("should return false for a different date", () => {
        const result = isDateCurrentDate({
            selected: new Date("2025-10-11"),
            current: new Date("2025-10-12"),
        });
        expect(result).toBe(false);
    });
});

import { describe, expect, test } from "bun:test";
import { getEventMonthAtScrollLine } from "@/lib/eventCalendarScroll";

const cards = [
    { date: "2026-12-23", top: 100 },
    { date: "2026-12-30", top: 100 },
    { date: "2026-12-31", top: 600 },
    { date: "2027-01-02", top: 600 },
    { date: "2027-01-06", top: 1100 },
    { date: "2027-02-01", top: 1600 },
];

describe("desktop event calendar scroll", () => {
    test("moves through months and across the year in both directions", () => {
        const lines = [0, 100, 599, 600, 1100, 1600, 9999, 1599, 599];
        expect(
            lines.map((line) => getEventMonthAtScrollLine(cards, line)),
        ).toEqual([
            "2026-12",
            "2026-12",
            "2026-12",
            "2027-01",
            "2027-01",
            "2027-02",
            "2027-02",
            "2027-01",
            "2026-12",
        ]);
    });
    test("keeps previous row in a gap and has no month for an empty list", () => {
        expect(getEventMonthAtScrollLine(cards, 1599)).toBe("2027-01");
        expect(getEventMonthAtScrollLine([], 100)).toBeUndefined();
    });
});

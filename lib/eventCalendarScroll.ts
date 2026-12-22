/** The chronological cards in a desktop row share its layout top. */
export type EventScrollCard = { date: string; top: number };

/**
 * Select the month of the row at the reading line. When a two-column row
 * spans a month boundary, the later month starts at that row. Before the
 * first row and after the last row, keep the closest available month.
 */
export function getEventMonthAtScrollLine(
    cards: EventScrollCard[],
    line: number,
): string | undefined {
    let active = cards[0];
    for (const card of cards) {
        if (card.top > line) break;
        active = card;
    }
    return active?.date.slice(0, 7);
}

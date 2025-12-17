import Deck from "../models/deck";

describe("Deck Class", () => {
    test('Deck can be created', () => {
        const deck = new Deck();
        expect(deck).toBeDefined();
    });
    test('Deck has 52 unique cards', () => {
        const deck = new Deck();
        const seen = new Set<string>();

        for (let i = 0; i < 52; i++) {
            const card = deck.dealCard();
            seen.add(`${card.rank}-${card.suit}`);
        }

        expect(seen.size).toBe(52);
    });
    test('Dealing from empty deck throws error', () => {
        const deck = new Deck();

        for (let i = 0; i < 52; i++) {
            deck.dealCard();
        }

        let threw = false;
        try {
            deck.dealCard();
        } catch {
            threw = true;
        }
        expect(threw).toBe(true);
    });
});

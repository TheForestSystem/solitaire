import Card from "../models/card";
import { Rank } from "../models/enum/rank";
import { Suit } from "../models/enum/suit";

describe("Card Class", () => {
    test('Card can be flipped', () => {
        const card = new Card(Suit.Spades, Rank.Ace);
        expect(card.isFaceUp).toBe(false);

        card.flip();
        expect(card.isFaceUp).toBe(true);

        card.flip();
        expect(card.isFaceUp).toBe(false);
    });

    test('Card color is correct', () => {
        const red = [new Card(Suit.Hearts, Rank.Ten), new Card(Suit.Diamonds, Rank.Ten)];
        const black = [new Card(Suit.Clubs, Rank.Ten), new Card(Suit.Spades, Rank.Ten)];

        red.forEach(card => {
            expect(card.isRed()).toBe(true);
        });

        black.forEach(card => {
            expect(card.isRed()).toBe(false);
        });
    });

});

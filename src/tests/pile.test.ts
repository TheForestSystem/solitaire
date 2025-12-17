import { Rank } from "../models/enum/rank";
import { Suit } from "../models/enum/suit";
import Card from "../models/card";
import Deck from "../models/deck";
import { Pile, TableauPile, FoundationPile, StockPile, WastePile } from "../models/piles";

describe("Pile Classes", () => {
    test('TableauPile can add and remove cards', () => {
        const tableau = new TableauPile();

        const kingBlack = new Card(Suit.Spades, Rank.King, true);
        const queenRed = new Card(Suit.Hearts, Rank.Queen, true);
        const queenBlack = new Card(Suit.Clubs, Rank.Queen, true);

        expect(tableau.canAdd(kingBlack)).toBe(true);

        tableau.addCard(kingBlack);
        expect(tableau.canAdd(queenRed)).toBe(true);
        expect(tableau.canAdd(queenBlack)).toBe(false);
    });

    test('FoundationPile can add and remove cards', () => {
        const foundation = new FoundationPile();

        const ace = new Card(Suit.Spades, Rank.Ace, true);
        const two = new Card(Suit.Spades, Rank.Two, true);
        const wrongSuit = new Card(Suit.Hearts, Rank.Two, true);

        expect(foundation.canAdd(ace)).toBe(true);
        foundation.addCard(ace);

        expect(foundation.canAdd(two)).toBe(true);
        expect(foundation.canAdd(wrongSuit)).toBe(false);
    });

    test('Stock and Waste Pile draw cards correctly', () => {
        const stock = new StockPile();
        let waste = new WastePile();


        // make a new deck and add top 20 cards to stock
        const deck = new Deck();
        const cards: Card[] = [];
        for (let i = 0; i < 20; i++) {
            cards.push(deck.dealCard());
        }

        stock.addCards(cards);

        // --- 1-card draw ---
        const [firstDrawn] = stock.draw(waste);
        expect(firstDrawn).toBeInstanceOf(Card);
        expect(firstDrawn.isFaceUp).toBe(true);
        waste.addCard(firstDrawn);
        expect(waste.top()).toBe(firstDrawn);

        // reset waste for next test
        waste = new WastePile();

        // --- 3-card draw ---
        const threeDrawn = stock.draw(waste, true);
        expect(threeDrawn.length).toBe(3);
        threeDrawn.forEach(card => expect(card.isFaceUp).toBe(true));
        waste.addCards(threeDrawn);
        expect(waste.top()).toBe(threeDrawn[2]);

        // --- Recycle waste back to stock ---
        stock.recycleFromWaste(waste);
        expect(waste.isEmpty()).toBe(true);
        expect(stock.top()?.isFaceUp).toBe(false);
    });
});
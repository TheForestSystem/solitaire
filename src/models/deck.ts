import Card from "./card.js";
import { Suit } from "./enum/suit.js";
import { Rank } from "./enum/rank.js";

export default class Deck {
    private cards: Card[] = [];


    constructor() {
        this.initializeDeck();
        this.shuffle();
    }

    private initializeDeck(): void {
        for (const suit of Object.values(Suit)) {
            for (let rank = Rank.Ace; rank <= Rank.King; rank++) {
                this.cards.push(new Card(suit, rank));
            }
        }
    }


    public shuffle(): void {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            const cardI = this.cards[i]!;
            const cardJ = this.cards[j]!;

            this.cards[i] = cardJ;
            this.cards[j] = cardI;
        }
    }

    
    public dealCard(): Card {
        if (this.cards.length === 0) {
            throw new Error("Deck is empty");
        }
        return this.cards.pop()!;
    }


    public resetDeck(): void {
        this.cards = [];
        this.initializeDeck();
        this.shuffle();
    }

    public getRemainingCards(): number {
        return this.cards.length;
    }
}
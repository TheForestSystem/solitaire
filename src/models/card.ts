import { Suit } from "./enum/suit.js";
import { Rank } from "./enum/rank.js";

export default class Card {
    readonly suit: Suit;
    readonly rank: Rank;
    isFaceUp: boolean;

    constructor(suit: Suit, rank: Rank, isFaceUp = false) {
        this.suit = suit;
        this.rank = rank;
        this.isFaceUp = isFaceUp;
    }

    flip(): void {
        this.isFaceUp = !this.isFaceUp;
    }

    isRed(): boolean {
        return this.suit === Suit.Hearts || this.suit === Suit.Diamonds;
    }

    toString(): string {
        return `${Rank[this.rank]} of ${this.suit}`;
    }
}

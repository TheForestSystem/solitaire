import Card from "./card.js";
import { Rank } from "./enum/rank.js";

abstract class Pile {
    protected cards: Card[] = [];

    top(): Card | undefined {
        return this.cards[this.cards.length - 1];
    }

    isEmpty(): boolean {
        return this.cards.length === 0;
    }

    removeCards(count: number): Card[] {
        return this.cards.splice(this.cards.length - count, count);
    }

    addCards(cards: Card[]): void {
        this.cards.push(...cards);
    }

    addCard(card: Card): void {
        this.cards.push(card);
    }

    getCards(): Card[] {
        return [...this.cards];
    }
}

class TableauPile extends Pile {
    canAdd(card: Card): boolean {
        const top = this.top();

        if (!top) return card.rank === Rank.King;

        return (
            top.isFaceUp &&
            top.rank === card.rank + 1 &&
            top.isRed() !== card.isRed()
        );
    }
}

class FoundationPile extends Pile {
    canAdd(card: Card): boolean {
        const top = this.top();

        if (!top) return card.rank === Rank.Ace;

        return (
            top.suit === card.suit &&
            card.rank === top.rank + 1
        );
    }
}

class StockPile extends Pile {
    draw(waste: WastePile, threeCardDraw = false): Card[] {
        const count = threeCardDraw ? 3 : 1;
        const drawnCards = this.cards.splice(-count, count);

        drawnCards.forEach(card => card.isFaceUp = true);

        waste.addCards(drawnCards);
        return drawnCards;
    }

    recycleFromWaste(waste: Pile): void {
        const wasteCards = waste.removeCards(waste.getCards().length);
        wasteCards.forEach(card => card.isFaceUp = false);
        this.addCards(wasteCards);
    }
}

class WastePile extends Pile { }

export { Pile, TableauPile, FoundationPile, StockPile, WastePile };
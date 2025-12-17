// import express, { type Express, type Request, type Response , type Application } from 'express';
// import dotenv from 'dotenv';

// //For env File 
// dotenv.config();

// const app: Application = express();
// const port = process.env.PORT || 8000;

// app.get('/', (req: Request, res: Response) => {
//   res.send('Welcome to Express & TypeScript Server');
// });

// app.listen(port, () => {
//   console.log(`Server is at http://localhost:${port}`);
// });


import Deck from "./models/deck.js";
import Card from "./models/card.js";
import { Suit } from "./models/enum/suit.js";
import { Rank } from "./models/enum/rank.js";
import { Pile, TableauPile, FoundationPile, StockPile, WastePile } from "./models/piles.js";

const foundations: FoundationPile[] = [new FoundationPile(), new FoundationPile(), new FoundationPile(), new FoundationPile()];
const tableaus: TableauPile[] = [
    new TableauPile(), new TableauPile(), new TableauPile(), new TableauPile(),
    new TableauPile(), new TableauPile(), new TableauPile()
];
const stock: StockPile = new StockPile();
const waste: WastePile = new WastePile();

// Initialize deck
const deck = new Deck();

// Deal cards to tableaus (7 piles with increasing cards)
for (let i = 0; i < tableaus.length; i++) {
    const cardsToDeal: Card[] = [];
    for (let j = 0; j <= i; j++) {
        const card = deck.dealCard();
        // Only the top card is face up
        card.isFaceUp = (j === i);
        cardsToDeal.push(card);
    }
    tableaus[i].addCards(cardsToDeal);
}

// Remaining cards go to stock
const remainingCards: Card[] = [];
while (deck.getRemainingCards() > 0) {
    remainingCards.push(deck.dealCard());
}
stock.addCards(remainingCards);

console.log("Game initialized!");
console.log(`Stock has ${stock.getCards().length} cards.`);

console.log("Top cards of each tableau:");
tableaus.forEach((tableau, index) => {
    console.log(`Tableau ${index + 1} top card: ${tableau.top() ? tableau.top()!.toString() : "None"}`);
    let topCard = tableau.top();
    if (topCard) {
        while (topCard && topCard.rank === Rank.Ace) {
            console.log(`Tableau ${index + 1} top card is an Ace!`);

            for (const foundation of foundations) {
                if (foundation.canAdd(topCard)) {
                    tableau.removeCards(1);
                    foundation.addCard(topCard);
                    console.log(`Moved Ace from Tableau ${index + 1} to Foundation.`);
                    break;
                }
            }

            topCard = tableau.top();
            console.log(`New top card of Tableau ${index + 1}: ${topCard ? topCard.toString() : "None"}`);
        }
    }
});

// Draw cards from stock to waste
const drawnCards = stock.draw(waste, true); // Draw 3 cards
console.log(`Drew ${drawnCards.length} cards from stock to waste. Waste top card: ${waste.top() ? waste.top()!.toString() : "None"}`);

// try moving the top waste card to first tableau
const wasteTop = waste.top();
if (wasteTop) {
    console.log(`Trying to move ${wasteTop.toString()} to Tableau.`);
    for (const tableau of tableaus) {
        const tableauTop = tableau.top();
        if (tableau.canAdd(wasteTop)) {
            waste.removeCards(1);
            tableau.addCard(wasteTop);
            console.log(`## Moved ${wasteTop.toString()} from Waste to Tableau.`);
            break;
        } else {
            console.log(`Cannot move ${wasteTop.toString()} on top of ${tableauTop ? tableauTop.toString() : "empty tableau"}.`);
        }
    }
}
import Deck from "./models/deck.js";
import Card from "./models/card.js";
import { Suit } from "./models/enum/suit.js";
import { Rank } from "./models/enum/rank.js";
import { Pile, TableauPile, FoundationPile, StockPile, WastePile } from "./models/piles.js";

/* ---------------------------------
   Simple assertion helper
---------------------------------- */
function assert(condition: unknown, message: string): asserts condition {
    if (!condition) {
        throw new Error(`❌ ${message}`);
    }
    console.log(`✅ ${message}`);
}



/* ---------------------------------
   Deck tests
---------------------------------- */
function testDeckCreation() {
    const deck = new Deck();
    assert(deck !== undefined, "Deck can be created");
}

function testDeckHas52UniqueCards() {
    const deck = new Deck();
    const seen = new Set<string>();

    for (let i = 0; i < 52; i++) {
        const card = deck.dealCard();
        seen.add(`${card.rank}-${card.suit}`);
    }

    assert(seen.size === 52, "Deck has 52 unique cards");
}

function testDeckEmptyThrows() {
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

    assert(threw, "Dealing from empty deck throws error");
}

/* ---------------------------------
   Card tests
---------------------------------- */
function testCardFlip() {
    const card = new Card(Suit.Spades, Rank.Ace);
    assert(!card.isFaceUp, "Card starts face down");

    card.flip();
    assert(card.isFaceUp, "Card flips face up");

    card.flip();
    assert(!card.isFaceUp, "Card flips face down again");
}

function testCardColor() {
    const red = [new Card(Suit.Hearts, Rank.Ten), new Card(Suit.Diamonds, Rank.Ten)];
    const black = [new Card(Suit.Clubs, Rank.Ten), new Card(Suit.Spades, Rank.Ten)];

    assert(red.every(card => card.isRed()), "Hearts and Diamonds are red");
    assert(black.every(card => !card.isRed()), "Clubs and Spades are black");
}

/* ---------------------------------
   Pile tests
---------------------------------- */
function testTableauPile() {
    const tableau = new TableauPile();

    const kingBlack = new Card(Suit.Spades, Rank.King, true);
    const queenRed = new Card(Suit.Hearts, Rank.Queen, true);
    const queenBlack = new Card(Suit.Clubs, Rank.Queen, true);

    assert(tableau.canAdd(kingBlack), "Tableau accepts King on empty pile");

    tableau.addCard(kingBlack);
    assert(tableau.canAdd(queenRed), "Tableau accepts alternating color descending");
    assert(!tableau.canAdd(queenBlack), "Tableau rejects same color");
}

function testFoundationPile() {
    const foundation = new FoundationPile();

    const ace = new Card(Suit.Spades, Rank.Ace, true);
    const two = new Card(Suit.Spades, Rank.Two, true);
    const wrongSuit = new Card(Suit.Hearts, Rank.Two, true);

    assert(foundation.canAdd(ace), "Foundation accepts Ace first");

    foundation.addCard(ace);
    assert(foundation.canAdd(two), "Foundation accepts next rank same suit");
    assert(!foundation.canAdd(wrongSuit), "Foundation rejects wrong suit");
}

function testStockAndWastePile() {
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
    assert(firstDrawn !== undefined, "Single draw returns a card");
    assert(firstDrawn.isFaceUp, "Drawn card is face up");
    waste.addCard(firstDrawn);
    assert(waste.top() === firstDrawn, "Top of waste is drawn card");

    // reset waste for next test
    waste = new WastePile();

    // --- 3-card draw ---
    const drawnThree = stock.draw(waste, true);
    assert(drawnThree.length === 3, "Three-card draw returns 3 cards");
    assert(drawnThree.every(c => c.isFaceUp), "All three drawn cards are face up");
    waste.addCards(drawnThree);
    assert(waste.top() === drawnThree[2], "Top of waste is last drawn card");


    // --- Recycle waste back to stock ---
    stock.recycleFromWaste(waste);
    assert(waste.isEmpty(), "Waste is empty after recycling");
    assert(stock.top()?.isFaceUp === false, "Top card in stock is face down after recycling");
}



/* ---------------------------------
   Run all tests
---------------------------------- */
function run() {
    console.log("🧪 Running Solitaire sanity tests...\n");

    console.log("-> Deck Tests");

    testDeckCreation();
    testDeckHas52UniqueCards();
    testDeckEmptyThrows();

    console.log("\n-> Card Tests");

    testCardFlip();
    testCardColor();

    console.log("\n-> Pile Tests");

    testTableauPile();
    testFoundationPile();
    testStockAndWastePile();

    console.log("\n🎉 All tests passed!");
}

run();

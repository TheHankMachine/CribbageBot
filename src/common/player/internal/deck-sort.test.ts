import { assert, expect, test } from "vitest";
import { parseCard } from "../../score/tests/parse-card.js";
import { sortDeck } from "./deck-sort.js";
import { Display } from "../../card/internal/display/display.js";

// export const SUIT_SYMBOLS = '♠♥♣♦? ';
const deck = [
    ...("A23456#789Q".split("").map(e => parseCard(e + "♠"))),
    ...("22567".split("").map(e => parseCard(e + "♥"))),
    // no clubs
    ...("7".split("").concat(">>").map(e => parseCard(e + "♦"))),
    ...("KQKJ".split("").concat("10", "10").map(e => parseCard(e + "?")))
];

test("deck sorting", () => {
    sortDeck(deck);
    // console.log(Display.getSmallCardDisplay(deck));
})
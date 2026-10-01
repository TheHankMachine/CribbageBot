import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Moon",
    description: "Converts cards to clubs",
    face: [
        String.raw`╭───────╮`,
        String.raw`│ XVIII │`,
        String.raw`│ /.(+\ │`,
        String.raw`│ \ {*/ │`,
        String.raw`│  ‾‾‾  │`,
        String.raw`│]_  <)[│`,
        String.raw`╰───────╯`
    ],
    nSelect: 3,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.suit = Card.Suit.CLUBS;
            return card;
        });
    }
});
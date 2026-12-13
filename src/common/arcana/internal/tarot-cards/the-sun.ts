import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Sun",
    description: "converts cards to hearts",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XIX  │`,
        String.raw`│ /   \ │`,
        String.raw`│ \___/ │`,
        String.raw`│ {).~~,│`,
        String.raw`│/%/ /\|│`,
        String.raw`╰───────╯`
    ],
    nSelect: 3,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.suit = Card.Suit.HEARTS;
            return card;
        });
    }
});

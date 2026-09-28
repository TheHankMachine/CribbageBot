import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The World",
    description: "converts cards to spades",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XXI  │`,
        String.raw`│,.~~~.,│`,
        String.raw`││  {)\││`,
        String.raw`││ /%/ ││`,
        String.raw`││ _|> ││`,
        String.raw`╰───────╯`
    ],
    nSelect: 3,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.suit = Card.Suit.SPADES;
            return card;
        });
    }
});
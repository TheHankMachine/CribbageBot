import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The Lovers",
    description: "sets card to wild suit",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  VI   │`,
        String.raw`│ ‾---‾ │`,
        String.raw`│/(}  {)│`,
        String.raw`│/%/ /%/│`,
        String.raw`│/ \  |\│`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.suit = Card.Suit.WILD;
            return card;
        });
    }
});

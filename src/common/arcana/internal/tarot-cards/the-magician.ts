import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The Magician",
    description: "sets the rank of the middle card to 0 and outer cards to blank",
    face: [
        String.raw`╭───────╮`,
        String.raw`│   I   │`,
        String.raw`│ | _   │`,
        String.raw`│ |\(}  │`,
        String.raw`│, /%/\ │`,
        String.raw`│|‾|/|  │`,
        String.raw`╰───────╯`
    ],
    nSelect: 3,
    callback: async (user, hand, selectedIndices) => {
        const specialRanks = Card.Rank.special();

        let i = 0; 
        return await transformCards(user, hand, selectedIndices, (card) => {
            if (i === 1) {
                card.rank = "0";
            } else {
                card.rank = "_";
            }
            i++;
            return card;
        });
    }
});

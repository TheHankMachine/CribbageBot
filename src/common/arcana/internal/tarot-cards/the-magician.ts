import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The Magician",
    description: "sets card to a random special rank",
    face: [
        String.raw`╭───────╮`,
        String.raw`│   I   │`,
        String.raw`│ | _   │`,
        String.raw`│ |\(}  │`,
        String.raw`│, /%/\ │`,
        String.raw`│|‾|/|  │`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        const specialRanks = Card.Rank.special();

        return await transformCards(user, hand, selectedIndices, (card) =>  {
            const rank = specialRanks[Math.floor(Math.random() * specialRanks.length)];
            card.rank = rank;
            return card;
        });
    }
});
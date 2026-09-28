import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The Hanged Man",
    description: "removes a modifier from a card",
    face: [
        "╭───────╮",
        "│  XII  │",
        "│ ──┬── │",
        "│   |_  │",
        "│  /%/  │",
        "│  {)   │",
        "╰───────╯"
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.modifier = undefined;
            delete card.modifier;
            delete card.modifierValue;
            return card;
        });
    }
});
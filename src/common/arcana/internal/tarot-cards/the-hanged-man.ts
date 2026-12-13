import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The Hanged Man",
    description: "if both cards are the same rank, set both to >> rank",
    face: [
        "╭───────╮",
        "│  XII  │",
        "│ ──┬── │",
        "│   |_  │",
        "│  /%/  │",
        "│  {)   │",
        "╰───────╯"
    ],
    nSelect: 2,
    callback: async (user, hand, selectedIndices) => {
        const left = hand[selectedIndices[0]];
        const right = hand[selectedIndices[1]];

        if (left.rank !== right.rank) {
            return "nothing happened (ranks did not match)";
        }

        return await transformCards(user, hand, selectedIndices, (card) => {
            card.rank = ">>";
            return card;
        });
    }
});
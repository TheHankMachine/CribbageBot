import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The High Priestess",
    description: "sets card to rank 15",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  II   │`,
        String.raw`│  ._.  │`,
        String.raw`│┼ {)\ ┼│`,
        String.raw`││ /%/ ││`,
        String.raw`││/‾‾‾\││`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.rank = "15";
            return card;
        });
    }
});

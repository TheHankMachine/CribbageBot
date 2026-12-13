import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The Empress",
    description: "if card has a modifier, overwrite it to *2",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  III  │`,
        String.raw`│ ,~,   │`,
        String.raw`│ /(}   │`,
        String.raw`│( \%\  │`,
        String.raw`│()/‾‾\ │`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            if (card.modifier == undefined) return undefined;
            card.modifier = "*";
            card.modifierValue = 2;
            return card;
        });
    }
});

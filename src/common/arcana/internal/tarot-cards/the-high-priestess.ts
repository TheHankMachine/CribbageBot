import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

registerTarot({
    card: "The High Priestess",
    description: "throws an error",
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
        // TODO, finish
        throw "NOT IMPLEMENTED JACKASS";
        // return await transformCards(user, hand, selectedIndices, (card) => {
        //     if (card.modifier == undefined) return undefined;
        //     card.modifier = ":f";
        //     delete card.modifierValue;
        //     return card;
        // });
    }
});
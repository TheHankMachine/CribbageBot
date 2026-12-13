import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";
import { Constants } from "../../../../constants.js"
import { setUserData } from "../../../db.js";


registerTarot({
    card: "Justice",
    description: "50/50 to either give another cribbage play or remove all modifiers in hand",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XI   │`,
        String.raw`│    w  │`,
        String.raw`│ | {)  │`,
        String.raw`│ |/%/| │`,
        String.raw`│ |__‾'‾│`,
        String.raw`╰───────╯`
    ],
    nSelect: 0,
    callback: async (user, hand, selectedIndices) => {
        const resetCribbage = Math.random() < 0.5;
        if (resetCribbage) {
            // bad bad repeated code
            await setUserData<string>(user.id, "date", "")
            return "you may play cribbage again";
        } else {
            return await transformCards(user, hand, hand.map((_, i) => i), (card) => {
                if (card.modifier == undefined) return undefined;
                delete card.modifier;
                delete card.modifierValue;
                return card;
            });
        }
    }
});

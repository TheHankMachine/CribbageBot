import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";
import { Constants } from "../../../../constants.js"


registerTarot({
    card: "Temperance",
    description: "if balance is negative, sets all cards to selected card",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XIV  │`,
        String.raw`│   _   │`,
        String.raw`│=\{)\/=│`,
        String.raw`│  /%/  │`,
        String.raw`│v |_|vv│`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        const balance = await Player.getBalance(user);
        if (balance >= 0n) return "";

        const selected = hand[selectedIndices[0]];
        return await transformCards(user, hand, hand.map((_, i) => i), _ => {
            return selected;
        });
    }
});
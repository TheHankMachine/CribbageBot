import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "Death",
    description: "converts the left card into the right card",
    face: [
        String.raw`╭───────╮`,
        String.raw`│ XIII  │`,
        String.raw`│ (}/[] │`,
        String.raw`│/%/~~, │`,
        String.raw`│|‾ /\| │`,
        String.raw`│‾‾|>   │`,
        String.raw`╰───────╯`
    ],
    nSelect: 2,
    callback: async (user, hand, selectedIndices) => {
        selectedIndices.sort();
        
        const left = hand[selectedIndices[0]];
        const right = hand[selectedIndices[1]];

        const removed  = await Player.removeCard(user, left);
        if (!removed) return "nothing happened (there was a bug)";

        await Player.giveCard(user, right);

        return Card.Display.renameMeLaterTransmutationDisplay(left, right, "->");
    }
});
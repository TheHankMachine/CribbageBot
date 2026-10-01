import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Emperor",
    description: "concatenates the rank of the right card onto the left card",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  IV   │`,
        String.raw`│    W  │`,
        String.raw`│ . {)| │`,
        String.raw`│ |/%/| │`,
        String.raw`│ /|‾|| │`,
        String.raw`╰───────╯`
    ],
    nSelect: 2,
    callback: async (user, hand, selectedIndices) => {
        selectedIndices.sort();
        
        const left = hand[selectedIndices[0]];
        const rank = hand[selectedIndices[1]].rank;
        const leftCopy = { ...left };

        const removed  = await Player.removeCard(user, left);
        if (!removed) return "";

        leftCopy.modifier = ","
        leftCopy.modifierValue = rank;

        await Player.giveCard(user, leftCopy);

        return Card.Display.renameMeLaterTransmutationDisplay(left, leftCopy, "->");
    }
});
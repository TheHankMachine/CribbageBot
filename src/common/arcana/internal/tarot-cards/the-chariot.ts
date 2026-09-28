import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Chariot",
    description: "(only of two cards of the same *n) turns the left into *(n-1) and the right into *(n+1)",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  VII  │`,
        String.raw`│ | (}| │`,
        String.raw`│ |/%/| │`,
        String.raw`│_|‾ ‾|_│`,
        String.raw`│<)\ /(>│`,
        String.raw`╰───────╯`
    ],
    nSelect: 2,
    callback: async (user, hand, selectedIndices) => {
        selectedIndices.sort();
        
        const left = hand[selectedIndices[0]];
        const right = hand[selectedIndices[1]];

        if (left.modifier != "*" || right.modifier != "*") {
           return "nothing happend (a card had no mult)"; 
        }

        if (left.modifierValue != right.modifierValue) {
            return "nothing happend (mult did not match)";
        }

        const leftCopy = { ...left };
        const rightCopy = { ...right };

        leftCopy.modifierValue = Number(leftCopy.modifierValue) - 1;
        rightCopy.modifierValue = Number(rightCopy.modifierValue) + 1;

        if (leftCopy.modifierValue <= 0) {
            leftCopy.modifier = undefined;
            delete leftCopy.modifier;
            delete leftCopy.modifierValue;
        }

        if (await Player.removeCard(user, left)) await Player.giveCard(user, left);
        if (await Player.removeCard(user, right)) await Player.giveCard(user, right);

        return "" +
            + Card.Display.renameMeLaterTransmutationDisplayButSmall(left, leftCopy, "->") + "\n"
            + Card.Display.renameMeLaterTransmutationDisplayButSmall(right, rightCopy, "->") + "\n";
            
    }
});
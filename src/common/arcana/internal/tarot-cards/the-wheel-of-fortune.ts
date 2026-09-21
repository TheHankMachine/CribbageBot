import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";



// based on the cdf of the geometric distribution. code by slopgpt
function geoCDFApprox(p: number, initial: number = 1): number {
    if (Math.random() >= initial) {
        return 1;
    }

    if (p <= 0) return 2;
    if (p >= 1) return Infinity;

    return 2 + Math.floor(Math.log(Math.random()) / Math.log(p));
}


// TODO: make it randomly possible to not have a modifier
registerTarot({
    card: "The Wheel of Fortune",
    description: "randomizes a card",
    face: [],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        if (Math.random() < 0.1) {
            return "Nope!";
        }

        const selection = hand.filter((_, i) => selectedIndices.includes(i));
        const ranks = Card.Rank.all();
        const modifiers = Card.Modifier.all();

        for (const card of selection) {
            const removed  = await Player.removeCard(user, card);
            if (!removed) continue;

            const rank = ranks[Math.floor(Math.random() * ranks.length)];
            const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];
            
            let modifierValue = 2 + geoCDFApprox(0.1, 0.33);
            
            if (modifierValue == Infinity) {
                modifierValue = 2;
            }
            
            if (modifier == "*") {
                // hard can mult. 
                modifierValue = Math.min(modifierValue, 5);
            }
            
            card.rank = rank;
            card.modifier = modifier;
            card.modifierValue = modifierValue;

            await Player.giveCard(user, card);
        }

        return "TODO: finish this";
    }
});
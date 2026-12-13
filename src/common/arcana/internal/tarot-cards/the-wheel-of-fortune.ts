import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


// based on the cdf of the geometric distribution by slopgpt
function geoCDFApprox(p: number): number {
    if (p <= 0) return 1;
    if (p >= 1) return Infinity;

    return Math.floor(Math.log(Math.random()) / Math.log(p));
}


registerTarot({
    card: "The Wheel of Fortune",
    description: "randomizes a card with a chance to not work",
    face: [
        String.raw`╭───────╮`,
        String.raw`│   X   │`,
        String.raw`│y╭─┬─╮v│`,
        String.raw`│ ├ + ┤ │`,
        String.raw`│>╰─┴─╯_│`,
        String.raw`│8oo o8o│`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        const DO_NOTHING_CHANCE = 0.125;
        const INCLUDE_MODIFIER_CHANCE = 0.45;

        if (Math.random() < DO_NOTHING_CHANCE) {
            return "Nope!";
        }

        const ranks = Card.Rank.all();
        const modifiers = Card.Modifier.all();

        return await transformCards(user, hand, selectedIndices, (card) => {
            if (Math.random() < INCLUDE_MODIFIER_CHANCE) {
                const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];

                card.modifier = modifier;
                delete card.modifierValue;
                
                const valueType = Card.Modifier.getValueType(card.modifier);
                if (valueType == "number") {
                    card.modifierValue = Math.min(2 + geoCDFApprox(
                        modifier == "*" ? 0.4 : 0.75
                    ), 
                        modifier == "*" ? 5 : 45
                    );
                } else if (valueType == "rank") {
                    card.modifierValue = ranks[Math.floor(Math.random() * ranks.length)]; 
                } else if (valueType == undefined) {
                    // these are the good modifiers; make them rare
                    if (Math.random() < 0.33 && card.modifier != ":f") {
                        // lol, get rekt.
                        delete card.modifier;
                    }
                }
            } else {
                card.modifier = undefined;
                delete card.modifier;
                delete card.modifierValue;
            }
            
            card.rank = ranks[Math.floor(Math.random() * ranks.length)];

            return card;
        });




        // if (Math.random() < INCLUDE_MODIFIER_CHANCE) {

        // }

        // // for (const card of selection) {

        // //     const rank = ranks[Math.floor(Math.random() * ranks.length)];
        // //     const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];
            
        // //     let modifierValue = 2 + geoCDFApprox(0.1, 0.33);
            
        // //     if (modifierValue == Infinity) {
        // //         modifierValue = 2;
        // //     }
            
        // //     if (modifier == "*") {
        // //         // hard can mult. 
        // //         modifierValue = Math.min(modifierValue, 5);
        // //     }
            
        // //     card.rank = rank;
        // //     card.modifier = modifier;
        // //     card.modifierValue = modifierValue;

        // //     await Player.giveCard(user, card);
        // // }

        // return "TODO: finish this";
    }
});
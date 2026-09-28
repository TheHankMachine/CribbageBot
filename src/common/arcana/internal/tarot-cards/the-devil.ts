import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Devil",
    description: "gives +-8 to left card and +5 to right card",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XV   │`,
        String.raw`│=\ - /=│`,
        String.raw`│_|╰_╯|_│`,
        String.raw`│  \_/  │`,
        String.raw`│\     /│`,
        String.raw`╰───────╯`
    ],
    nSelect: 2,
    callback: async (user, hand, selectedIndices) => {
        selectedIndices.sort();
        let i = 0;
        return await transformCards(user, hand, selectedIndices, (card) => {
            const bonus = i == 0 ? -8 : 5;
            if (card.modifier == "+") {
                card.modifierValue = Number(card.modifierValue) + bonus;
            } else {
                card.modifier = "+";
                card.modifierValue = bonus;
            }
            i++;
            return card;
        });
    }
});
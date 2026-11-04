import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Hierophant",
    description: "gives +2 modifer to a card (stacks on preexisting + modifier)",
    face: [
        String.raw`╭───────╮`,
        String.raw`│   V   │`,
        String.raw`│  /\   │`,
        String.raw`│ .(} ┼ │`,
        String.raw`│ |\%\│ │`,
        String.raw`│  |_|  │`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            if (card.modifier == "+") {
                card.modifierValue = Number(card.modifierValue) + 2;                
            } else {
                card.modifier = "+";
                card.modifierValue = 2;
            }
            return card;
        });
    }
});
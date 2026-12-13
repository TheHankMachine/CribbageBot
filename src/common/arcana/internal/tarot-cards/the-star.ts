import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Star",
    description: "converts cards to diamonds",
    face: [
        String.raw`╭───────╮`,
        String.raw`│ XVII  │`,
        String.raw`│* _Λ_ .│`,
        String.raw`│ .‾V‾ *│`,
        String.raw`│  {)\  │`,
        String.raw`│  |\%\ │`,
        String.raw`╰───────╯`
    ],
    nSelect: 3,
    callback: async (user, hand, selectedIndices) => {
        return await transformCards(user, hand, selectedIndices, (card) => {
            card.suit = Card.Suit.DIAMONDS;
            return card;
        });
    }
});

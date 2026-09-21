import { Card } from "../../../card/card.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "Strength",
    description: "increases the rank of a card in run order",
    face: [
        String.raw`╭───────╮`,
        String.raw`│ VIII  │`,
        String.raw`│       │`,
        String.raw`│   {)\ │`,
        String.raw`│ <)\%\ │`,
        String.raw`│  / ‾\ │`,
        String.raw`╰───────╯`
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        const standardRunOrder = Card.Rank.RUN_ORDER.filter(rank => Card.Rank.standard().includes(rank));
        return await transformCards(user, hand, selectedIndices, (card) => {
            const i = standardRunOrder.indexOf(card.rank);
            if (i == -1) return undefined;

            const nextRank = standardRunOrder[(i + 1) % standardRunOrder.length];
            card.rank = nextRank;
            
            return card;
        })
    }
});
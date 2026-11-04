import { Constants } from "../../../../constants.js";
import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { Arcana } from "../../arcana.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


const AWARD = Arcana.PACK_COST * 2;

registerTarot({
    card: "The High Priestess",
    description: `if all 5 suits are in hand, gives ${AWARD} ${Constants.CURRENCY_NAME}`,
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
        const suitOccurence: Record<Card.Suit, boolean> = Card.Suit.all().map(_ => false);
        hand.forEach(card => suitOccurence[card.suit] = true);
        //@ts-ignore, bruv, it's a list. you know it's a list
        // we know it's a list
        // this is fine
        if (!suitOccurence.every(occ => occ)) {
            return ""
        }

        const given = await Player.giveMoney(user, AWARD);
        return `you were given ${given} ${Constants.CURRENCY_NAME}`;
    }
});
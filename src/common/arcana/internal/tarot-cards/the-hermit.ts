import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";
import { Constants } from "../../../../constants.js"
import { Arcana } from "../../arcana.js";

const MAX_HERMIT_MONKEY = Arcana.PACK_COST + 20;

registerTarot({
    card: "The Hermit",
    description: `doubles ${Constants.CURRENCY_NAME} (max ${MAX_HERMIT_MONKEY} ${Constants.CURRENCY_NAME})`,
    face: [
        String.raw`╭───────╮`,
        String.raw`│  IX   │`,
        String.raw`│    _. │`,
        String.raw`│ 0 {)| │`,
        String.raw`│ |\%|| │`,
        String.raw`│ | \|  │`,
        String.raw`╰───────╯`
    ],
    nSelect: 0,
    callback: async (user, hand, selectedIndices) => {
        const balance = await Player.getBalance(user);
        // if balance too large to be converted to number as an integer,
        // then it is surely smaller than the maxmimum monkey anyway.
        const monkey = Math.min(Number(balance), MAX_HERMIT_MONKEY);

        await Player.giveMoney(user, monkey);

        return `you gained ${monkey} ${Constants.CURRENCY_NAME}`
    }
});
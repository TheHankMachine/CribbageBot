import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";
import { Constants } from "../../../../constants.js"
import { Arcana } from "../../arcana.js";

registerTarot({
    card: "The Hermit",
    description: `doubles ${Constants.CURRENCY_NAME} (max cost of arcana pack)`,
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
        // then it is surely larger than the maxmimum monkey anyway.
        const monkey = Math.min(Number(balance), await Arcana.getPackCost());

        await Player.giveMoney(user, monkey);

        return `you gained ${monkey} ${Constants.CURRENCY_NAME}`;
    }
});

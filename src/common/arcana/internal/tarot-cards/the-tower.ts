import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "The Tower",
    description: "increases the cost of tarot cards for everyone",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XVI  │`,
        String.raw`│ |‾‾|| │`,
        String.raw`│,│[]││'│`,
        String.raw`│'│  ││.│`,
        String.raw`│/|\/|/|│`,
        String.raw`╰───────╯`,
    ],
    nSelect: 1,
    callback: async (user, hand, selectedIndices) => {
        return "FINISH ME JACKASS";
        // const balance = await Player.getBalance(user);
        // await Player.giveMoney(user, -balance);

        // return await transformCards(user, hand, selectedIndices, (card) => {
        //     card.rank = "#";
        //     card.modifier = ",";
        //     card.modifierValue = "#";
        //     return card;
        // });
    }
});
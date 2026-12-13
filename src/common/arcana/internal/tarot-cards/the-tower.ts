import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { Arcana } from "../../arcana.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";

const PACK_BASE_SCALING = 1.2;
const PACK_SCALING_RAND_VARIANCE = 0.1;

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
    nSelect: 0,
    callback: async (user, hand, selectedIndices) => {
        const currentCost = await Arcana.getPackCost();
        const scaling = PACK_BASE_SCALING + 2 * (Math.random() - 0.5) * PACK_SCALING_RAND_VARIANCE;
        const newCost = Math.floor(currentCost * scaling);
        await Arcana.setPackCost(newCost);
        return `Tarot packs now cost ${newCost}`;
    }
});
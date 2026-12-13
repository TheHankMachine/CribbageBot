import { Constants } from "../../../../constants.js";
import { Card } from "../../../card/card.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "Judgement",
    description: "TODO: finish!",
    face: [
        String.raw`╭───────╮`,
        String.raw`│  XX   │`,
        String.raw`│=\/(}/=│`,
        String.raw`│  /%|\ │`,
        String.raw`│ .   ‾ │`,
        String.raw`│ | l | │`,
        String.raw`╰───────╯`
    ],
    nSelect: 5,
    callback: async (user, hand, selectedIndices) => {
        return  "TODO: finish!"
    }
});

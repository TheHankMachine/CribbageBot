import { Constants } from "../../../../constants.js";
import { Card } from "../../../card/card.js";
import { getUserData, setUserData } from "../../../db.js";
import { Player } from "../../../player/player.js";
import { registerTarot } from "../definitions.js";
import { transformCards } from "../util.js";


registerTarot({
    card: "Death",
    description: "if cribbage has not been played today, convert the left card into the right card and postpone your next cribbage play",
    face: [
        String.raw`╭───────╮`,
        String.raw`│ XIII  │`,
        String.raw`│ (}/[] │`,
        String.raw`│/%/~~, │`,
        String.raw`│|‾ /\| │`,
        String.raw`│‾‾|>   │`,
        String.raw`╰───────╯`
    ],
    nSelect: 2,
    callback: async (user, hand, selectedIndices) => {

        const today = Constants.today();
        const lastPlayed = await getUserData<string>(user.id, "date", "");
        if (today == lastPlayed) return "nothing happened";
        await setUserData<string>(user.id, "date", today);

        selectedIndices.sort();

        const left = hand[selectedIndices[0]];
        const right = hand[selectedIndices[1]];

        const removed = await Player.removeCard(user, left);
        if (!removed) return "nothing happened (there was a bug)";

        await Player.giveCard(user, right);

        return Card.Display.renameMeLaterTransmutationDisplay(left, right, "->");
    }
});
import { User } from "discord.js";
import { Card, Hand } from "../../card/card.js";
import { Player } from "../../player/player.js";

export async function transformCards(
    user: User, 
    hand: Hand, 
    selectedIndices: number[], 
    transformCallback: (card: Card) => (Card | undefined)
): Promise<string> {
    const selection = hand.filter((_, i) => selectedIndices.includes(i));
    const displayFunc = selectedIndices.length == 1 ? Card.Display.renameMeLaterTransmutationDisplay : Card.Display.renameMeLaterTransmutationDisplayButSmall;
    let result = "";

    for (const card of selection) {
        // deep copy the card so the callback may alter it
        const newCard = transformCallback({ ...card });
        if (newCard == undefined) continue;

        const removed  = await Player.removeCard(user, card);
        if (!removed) continue;

        await Player.giveCard(user, newCard);

        result += displayFunc(card, newCard, "->") + "\n";
    }

    if (result.trim() == "") {
        return "nothing happened";
    }

    return result;
}
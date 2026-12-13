import { User } from "../../user.js";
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

        const removed = await Player.removeCard(user, card);
        if (!removed) continue;

        await Player.giveCard(user, newCard);

        result += displayFunc(card, newCard, "->") + "\n";
    }

    if (result.trim() == "") {
        return "nothing happened";
    }

    return result;
}

export function getRandOptionWeighted<T>(weightedOptions: { value: T, weight: number }[]): T {
    let r = Math.random() * weightedOptions.map(o => o.weight).reduce((a, b) => a + b);
    for (let o of weightedOptions) {
        r -= o.weight;
        if (r <= 0) {
            return o.value;
        }
    }
    return weightedOptions[weightedOptions.length - 1].value;
}

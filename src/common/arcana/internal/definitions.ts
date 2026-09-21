import { User } from "discord.js";
import { Card } from "../../card/card.js";
import { TarotCard } from "../arcana.js";


export type TarotCallback = (user: User, hand: Card[], selectedIndices: number[]) => Promise<string>;


export type TarotDefinition = {
    card: TarotCard,
    description: string,
    face: string[],
    nSelect: number,
    callback: TarotCallback
}


export namespace Definitions {
    export const cards: TarotCard[] = [];
    export const descriptions: Record<TarotCard, string> = {};
    export const faces: Record<TarotCard, string[]> = {};
    export const nSelect: Record<TarotCard, number> = {};
    export const callbacks: Record<TarotCard, TarotCallback> = {};
}


export function registerTarot(definition: TarotDefinition) {
    Definitions.cards.push(definition.card);

    Definitions.descriptions[definition.card] = definition.description;
    Definitions.faces[definition.card] = definition.face;
    Definitions.nSelect[definition.card] = definition.nSelect;
    Definitions.callbacks[definition.card] = definition.callback;
}
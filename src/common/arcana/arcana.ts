import { User } from "discord.js";
import { Definitions } from "./internal/definitions.js";
import { Hand } from "../card/card.js";


import "./internal/tarot-cards/the-hanged-man.js";
import "./internal/tarot-cards/the-magician.js";
import "./internal/tarot-cards/the-hierophant.js";
import "./internal/tarot-cards/the-lovers.js";
import "./internal/tarot-cards/strength.js";
import "./internal/tarot-cards/the-empress.js";
try { require("./internal/tarot-cards/the-fool.js"); } catch (e) { ; }


export type TarotCard = string;


const ANSI_CARD_BACKGROUND = "[47m"; 
const ANSI_CLEAR = "[0m";
const ANSI_BLACK = "[30m"


function hasAnsi(str: string): boolean {
    return str.match(/\[\d+m/g) != null;
}


export namespace Arcana {

    export function all(): TarotCard[] {
        return Definitions.cards;
    }

    export function getDescription(card: TarotCard): string {
        return Definitions.descriptions[card];
    }

    export function getFace(card: TarotCard): string[] {
        return Definitions.faces[card];
    }

    export function getDisplay(cards: TarotCard[]): string {
        return ANSI_CARD_BACKGROUND + ANSI_BLACK + cards.map(card => getFace(card)).reduce((a, b) => a.map((_, i) => a[i] + b[i])).join("\n") + ANSI_CLEAR;
    }

    export function getNSelect(card: TarotCard): number {
        return Definitions.nSelect[card];
    }

    export async function doCallback(card: TarotCard, user: User, hand: Hand, selectedIndices: number[]): Promise<string> {
        return await Definitions.callbacks[card](user, hand, selectedIndices);
    }

}
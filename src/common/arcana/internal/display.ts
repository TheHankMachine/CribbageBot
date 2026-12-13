import { TarotCard } from "./types.js";
import { Definitions } from "./definitions.js";

const ANSI_CARD_BACKGROUND = "[47m";
const ANSI_CLEAR = "[0m";
const ANSI_BLACK = "[30m"


function hasAnsi(str: string): boolean {
    return str.match(/\[\d+m/g) != null;
}

export function getFace(card: TarotCard): string[] {
    return Definitions.faces[card];
}

export function getDisplay(cards: TarotCard[]): string {
    return ANSI_CARD_BACKGROUND + ANSI_BLACK + cards.map(card => getFace(card)).reduce((a, b) => a.map((_, i) => a[i] + b[i])).join("\n") + ANSI_CLEAR;
}
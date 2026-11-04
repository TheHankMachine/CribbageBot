import { User } from "discord.js";
import { Definitions } from "./internal/definitions.js";
import { Hand } from "../card/card.js";

/*   0   - The Fool           */ try { require("./internal/tarot-cards/the-fool.js"); } catch (e) { ; }
/*   I   - The Magician       */ import "./internal/tarot-cards/the-magician.js";
/*  II   - The High Priestess */ import "./internal/tarot-cards/the-high-priestess.js";
/*  III  - The Empress        */ import "./internal/tarot-cards/the-empress.js";
/*  IV   - The Emperor        */ import "./internal/tarot-cards/the-emperor.js";
/*   V   - The Hierophant     */ import "./internal/tarot-cards/the-hierophant.js";
/*  VI   - The Lovers         */ import "./internal/tarot-cards/the-lovers.js";
/*  VII  - The Chariot        */ import "./internal/tarot-cards/the-chariot.js";
/*  VIII - Strength           */ import "./internal/tarot-cards/strength.js";
/*  IX   - The Hermit         */ import "./internal/tarot-cards/the-hermit.js";
/*   X   - Wheel of Fortune   */ import "./internal/tarot-cards/the-wheel-of-fortune.js";
/*  XI   - Justice            */ import "./internal/tarot-cards/justice.js";
/*  XII  - The Hanged man     */ import "./internal/tarot-cards/the-hanged-man.js";
/*  XIII - Death              */ import "./internal/tarot-cards/death.js";
/*  XIV  - Temperance         */ import "./internal/tarot-cards/temperance.js";
/*  XV   - The Devil          */ import "./internal/tarot-cards/the-devil.js";
/*  XVI  - The Tower          */ import "./internal/tarot-cards/the-tower.js";
/*  XVII - The Star           */ import "./internal/tarot-cards/the-star.js";
/* XVIII - The Moon           */ import "./internal/tarot-cards/the-moon.js";
/*  XIX  - The Sun            */ import "./internal/tarot-cards/the-sun.js";
/*  XX   - The Judgement      */
/*  XXI  - The World          */ import "./internal/tarot-cards/the-world.js";
/*       - The Joker          */ 


export type TarotCard = string;

const ANSI_CARD_BACKGROUND = "[47m"; 
const ANSI_CLEAR = "[0m";
const ANSI_BLACK = "[30m"


function hasAnsi(str: string): boolean {
    return str.match(/\[\d+m/g) != null;
}


export namespace Arcana {

    export const PACK_COST = 65;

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
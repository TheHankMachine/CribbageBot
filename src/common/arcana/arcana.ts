import { User } from "../user.js";
import { Definitions } from "./internal/definitions.js";
import { Hand } from "../card/card.js";

/*   0   - The Fool           */ try { require("./internal/tarot-cards/the-fool.js"); } catch { ; }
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
/*  XIV  - Temperance         */ import "./internal/tarot-cards/temperance.js"
/*  XV   - The Devil          */ import "./internal/tarot-cards/the-devil.js";
/*  XVI  - The Tower          */ import "./internal/tarot-cards/the-tower.js";
/*  XVII - The Star           */ import "./internal/tarot-cards/the-star.js";
/* XVIII - The Moon           */ import "./internal/tarot-cards/the-moon.js";
/*  XIX  - The Sun            */ import "./internal/tarot-cards/the-sun.js";
/*  XX   - Judgement          */ 
/*  XXI  - The World          */ import "./internal/tarot-cards/the-world.js";
/*       - The Joker          */ 

import * as Types from "./internal/types.js";
import * as Display from "./internal/display.js";
import * as Pack from "./internal/pack.js"

export namespace Arcana {
    export type TarotCard = Types.TarotCard;
};

export const Arcana = {
    ...Types,
    ...Display,
    ...Pack,
    getNSelect: (card: Types.TarotCard): number => {
        return Definitions.nSelect[card];
    },
    getDescription: (card: Types.TarotCard): string => {
        return Definitions.descriptions[card];
    },
    doCallback: async (card: Types.TarotCard, user: User, hand: Hand, selectedIndices: number[]): Promise<string> => {
        return await Definitions.callbacks[card](user, hand, selectedIndices);
    },
    all: (): Types.TarotCard[] => {
        return Definitions.cards;
    }
}
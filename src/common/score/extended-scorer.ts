import { Card, Hand } from "../card/card.js";
import { BaseScorer } from "./base-scorer.js";
import { ScoringComponent } from "./scoring-component.js";
import * as Constants from "../../constants.js"
import { Definitions as RankDefinitions } from "../card/internal/rank/definitions.js";
import { Definitions as ModifierDefinitions } from "../card/internal/modifier/definitions.js";


const SCORING_COMPONENT_TO_NAME: Record<ScoringComponent, string> = {
    [ScoringComponent.FIFTEEN]: "fifteens",
    [ScoringComponent.PAIR]:    "pairs",
    [ScoringComponent.RUN]:     "runs",
    [ScoringComponent.FLUSH]:   "flush",
    [ScoringComponent.NIB]:     "nibs",
    [ScoringComponent.NOB]:     "nobs",
    [ScoringComponent.BONUS]:   "bonus"
};


export class ExtendedScorer extends BaseScorer {


    public scoreMults: Record<ScoringComponent, number> = ScoringComponent.entries().map(_ => 1);
    public bonus: number = 0;

    public hand: Hand = [];
    public cut: Card[] = [];

    public unprocessedHand: Hand = [];
    public unprocessedCut: Hand = [];


    constructor(hand: Hand, cut: Card[] = []) {
        super();

        this.unprocessedHand = hand.slice();
        this.unprocessedCut = cut.slice();

        this.processBucket(this.unprocessedHand, this.hand);
        this.processBucket(this.unprocessedCut, this.cut);

        // for (const card of hand) {
        //     this.hand.push(...this.process(card));
        // }

        // for (const card of cut) {
        //     this.cut.push(...this.process(card));
        // }

        // this.hand = hand.flatMap(card => this.process(card));
        // this.cut = cut.flatMap(card => this.process(card));
        
        this.hand.forEach(card => this.addHandCard(card));
        this.cut.forEach(card => this.addCutCard(card));
    }


    private processBucket(bucket: Card[], finishedAcc: Card[]) {

        while (bucket.length > 0) {
            const card = bucket.shift()!;
            this.processCard(card, bucket, finishedAcc);
        }
    }

    private processCard(card: Card, bucket: Card[], finishedAcc: Card[]) {
        for (const pscb of RankDefinitions.preScoringCallbacks) {
            let skip = pscb(this, card, bucket);
            if (skip) return;
        }

        if (card.modifier) {
            const modcb = ModifierDefinitions.scoreCallbacks[card.modifier];
            if (modcb) {
                let skip = modcb(this, card, bucket);
                if (skip) return;
            }
        }

        const rankcb = RankDefinitions.scoreCallbacks[card.rank];
        if (rankcb) {
            let skip = rankcb(this, card, bucket);
            if (skip) return;
        }


        finishedAcc.push(card);
    }


    public getExplainationAndScore(): [string, bigint] {
		const halfWidth = Math.floor(Constants.MAX_ANSI_WIDTH / 2);

        const scores: Record<ScoringComponent, bigint> = {
            [ScoringComponent.FIFTEEN]: this.getFifteensScore(),
            [ScoringComponent.PAIR]:    this.getPairScore(),
            [ScoringComponent.RUN]:     this.getRunScore(),
            [ScoringComponent.FLUSH]:   this.getFlushScore(),
            [ScoringComponent.NIB]:     this.getNibsScore(),
            [ScoringComponent.NOB]:     this.getNobsScore(),
            [ScoringComponent.BONUS]:   BigInt(this.bonus)
        };

        for (const component of ScoringComponent.entries()) {
            scores[component] *= BigInt(this.scoreMults[component]);
        } 

        const total: bigint = Object.values(scores).reduce((a, b) => a + b);

        let explaination = "";
        let explainationRow = "";
        for (const component of ScoringComponent.entries()) {
            if (scores[component] == 0n) continue;

            explainationRow += `${SCORING_COMPONENT_TO_NAME[component]}: ${scores[component].toString()}`;

            if (explainationRow.length > halfWidth) {
                explaination += "\n" + explainationRow;
                explainationRow = "";
            } else {
                explainationRow = explainationRow.padEnd(halfWidth, " ");
            }
        }
        if (explainationRow) {
            explaination += "\n" + explainationRow;
        }
        explaination += `\ntotal: ${total.toString()}`;

        return [explaination.trimStart(), total];
    }

    
    // this is dumb
    public getTotal() {
        const scores: Record<ScoringComponent, bigint> = {
            [ScoringComponent.FIFTEEN]: this.getFifteensScore(),
            [ScoringComponent.PAIR]:    this.getPairScore(),
            [ScoringComponent.RUN]:     this.getRunScore(),
            [ScoringComponent.FLUSH]:   this.getFlushScore(),
            [ScoringComponent.NIB]:     this.getNibsScore(),
            [ScoringComponent.NOB]:     this.getNobsScore(),
            [ScoringComponent.BONUS]:   BigInt(this.bonus)
        };

        for (const component of ScoringComponent.entries()) {
            scores[component] *= BigInt(this.scoreMults[component]);
        } 

        return Object.values(scores).reduce((a, b) => a + b);
    }

}
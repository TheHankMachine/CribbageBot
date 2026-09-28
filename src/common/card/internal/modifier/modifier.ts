import "./simple-modifiers.js"
import { Definitions } from "./definitions.js";

export type Modifier = string;
export type ModifierValueType = "rank" | "number" | undefined;

export namespace Modifier {

    export function all(): Modifier[] {
        return Definitions.modifiers;
    }

    export function getValueType(modifier: Modifier): ModifierValueType {
        return Definitions.modifierValueTypes[modifier];
    }

}
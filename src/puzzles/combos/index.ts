import { type PuzzleDefinition } from "../types"
import Combos from "./Combos.tsx"





export const combos:PuzzleDefinition = {
	id: "combos",
	title: "Combos",
	subtitle: "Reach the target number by combining the starter numbers.",
	frequency: "weekly",
	Component: Combos,
}

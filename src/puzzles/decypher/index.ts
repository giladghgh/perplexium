import { type PuzzleDefinition } from "../types"
import Decypher from "./Decypher.tsx"





export const decypher:PuzzleDefinition = {
	id: "decypher",
	title: "Ceaser Decypher",
	subtitle: "Crack the Caesar-encrypted phrase.",
	frequency: "monthly",
	Component: Decypher,
}

import { decypher } from "./decypher"
import { combos } from "./combos"               // Numbers round from Countdown
// import { flurry } from "./flurry"            // solve short word game in quick succession (e.g. anagram)
// import { poker } from "./poker"              // Texas Hold 'Em
// import { verbatim } from "./poker"           // Wordle from 4-8 characters

import { type PuzzleDefinition } from "./types"





export const puzzles: PuzzleDefinition[] = [
	decypher
	,combos
	// ,flurry
	// ,poker
	// ,verbatim
]

export function getPuzzle(id:string):PuzzleDefinition|undefined {
	return puzzles.find((p) => p.id === id)
}

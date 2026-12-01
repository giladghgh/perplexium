import { Link } from "react-router-dom";

import { type PuzzleDefinition } from "../../puzzles/types.ts";
import FrequencySticker from "./FrequencySticker.tsx";





export default function Puzzlecard({ puzzle }:{ puzzle:PuzzleDefinition }) {
	return (
		<Link key={puzzle.id} to={`/play/${puzzle.id}`} className="puzzlecard">
			<h2>{puzzle.title}</h2>
			<p>{puzzle.subtitle}</p>
			<FrequencySticker frequency={puzzle.frequency}/>
		</Link>
	);
}

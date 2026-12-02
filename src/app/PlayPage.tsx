import { Suspense } from "react";
import { Link , useParams } from "react-router-dom";

import { getPuzzle } from "../puzzles/registry";





export default function PlayPage() {
	const { id } = useParams()
	const puzzle = id
		? getPuzzle(id)
		: undefined
	
	if (!puzzle) {
		return (
			<div>
				<h1>Hmm, I don't know that one. </h1>
				<Link to="/">Let's go home</Link>.
			</div>
		)
	}
	
	const { Component } = puzzle
	return (
		<section>
			<h1>{puzzle.title}</h1>
			<Link to="/" className="back">
				← All puzzles
			</Link>
			<Suspense fallback={<p className="tarry">Fetching...</p>}>
				<Component />
			</Suspense>
		</section>
	)
}

import { useState , useEffect } from "react"

import { type Frequency } from "../../puzzles/types.ts";

import { msToReset , displayCountdown } from "./CountdownLogic.ts"





export default function Countdown({ frequency }:{ frequency:Frequency }) {
	const [ms,setMS] = useState(msToReset(frequency))

	useEffect(() => {
		const id = window.setInterval(() => setMS(msToReset(frequency)),1000)
		return () => window.clearInterval(id)
	}, [])

	return (
		<p className="next">
			Next puzzle in
			<span className="countdown">
				{displayCountdown(ms)}
			</span>
		</p>
	)
}

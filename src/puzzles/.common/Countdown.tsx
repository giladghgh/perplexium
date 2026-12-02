import { useState , useEffect } from "react";

import { displayCountdown } from "./CountdownLogic.ts";





export default function Countdown({ until , delay }:{ until:number ; delay:number }) {
	const remaining = () => until - (Date.now() + delay);
	const [ms,setMS] = useState(remaining);
	

	useEffect(() => {
		const id = window.setInterval(() => setMS(remaining()),1000);
		return () => window.clearInterval(id)
	},[until,delay]);
	

	return (
		<p className="next">
			Next puzzle in
			<span className="countdown">
				{displayCountdown(ms)}
			</span>
		</p>
	)
}

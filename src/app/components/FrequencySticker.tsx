import { type Frequency } from "../../puzzles/types.ts";





export default function FrequencySticker({ frequency }: { frequency:Frequency }) {
	let cname = "badge";
	switch (frequency) {
		case "weekly":
			cname += " w"
			break;
		case "monthly":
			cname += " m"
			break;
	}
	
	return (
		<span className={cname}>{frequency}</span>
	);
}

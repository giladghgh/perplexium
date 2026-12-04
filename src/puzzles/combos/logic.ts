export const MAX_DURATION = 5 * 60_000;        // 5 minutes

export type Operator = "+" | "-" | "×" | "÷";
export const OPERATORS = ["+","-","×","÷"] as Operator[];

export interface Tile { id:number ; value:number ; expr:string ; prec:number };
export interface Move { a:number ; op:Operator ; b:number };
export interface Step { text:string ; value:number };
export interface Solution { value:number ; expr:string ; steps:string[] };

export type Illegal = "idempotent" | "negative" | "zero" | "fraction" | "missing";

export type Applied = { ok:true ; value:number } | { ok:false ; reason:Illegal };
export type Combined =
	| { ok:true ; tiles:Tile[] ; step:Step }
	| { ok:false ; reason:Illegal }


/* Help with order of precedence for display */
const PREC:Record<Operator,number> = {"+":1,"-":1,"×":2,"÷":2};
const ATOM = 3;


export function toTile( value:number , id:number ):Tile {
	return { id , value , expr:String(value) , prec:ATOM }
}

/* Determine bracketing for an expression when adding an operator to the left/right of it */
export function toBracket( tile:Tile , side:"left"|"right" , op:Operator ):string {
	const p = PREC[op];
	return (
		tile.prec < p || (                              // new operator binds more loosely
			tile.prec === p && side === "right" && (    // new operator binds equally but isn't associative
				op === "-" || op === "÷"
			)
		)
	)
		? `(${tile.expr})`
		: tile.expr
}

function apply( a:number , op:Operator , b:number ):Applied {
	switch (op) {
		case "+":
			return { ok:true , value:a+b }
		case "-":
			if (a === b) return { ok:false , reason:"zero" }
			if (a < b)   return { ok:false , reason:"negative" }
			return { ok:true , value:a-b }
		case "×":
			return { ok:true , value:a*b }
		case "÷":
			return a % b === 0
				? { ok:true , value:a/b }
				: { ok:false , reason:"fraction" }
	}
}

export function combine( tiles:Tile[] , move:Move , nid:number ):Combined {
	const A = tiles.find((t) => t.id === move.a);
	const B = tiles.find((t) => t.id === move.b);
	if (!A || !B) return { ok:false , reason:"missing" }
	if (A.id === B.id) return { ok:false , reason:"idempotent" }
	
	const applied = apply(A.value,move.op,B.value);
	if (!applied.ok) return applied
	
	return {
		ok: true,
		tiles: [...tiles.filter((t) => (t !== A && t !== B)) , {
			id: nid,
			value: applied.value,
			expr: `${toBracket(A,"left",move.op)} ${move.op} ${toBracket(B,"right",move.op)}`,
			prec: PREC[move.op],
		}],
		step: { text:`${A.value} ${move.op} ${B.value}` , value:applied.value },
	}
}

export function nearest( tiles:Tile[] , target:number ):number {
	return tiles.reduce(
		(best,tile) => Math.abs(tile.value - target) < Math.abs(best - target)
			? tile.value
			: best
		,
		tiles[0].value
	)
}

export function reform( starters:number[] , moves:Move[] ) {
	let tiles:Tile[] = starters.map(toTile);
	
	const steps:Step[] = [];
	moves.forEach((m,k) => {
		const result = combine(tiles,m,starters.length + k);
		if (result.ok) {
			tiles = result.tiles;
			steps.push(result.step);
		}
	})
	
	return {tiles,steps}
}

export function solve( target:number , starters:number[] ):Solution {
	let best:Solution = { value:starters[0] , expr:String(starters[0]) , steps:[] };
	
	function search( tiles:Tile[] , steps:string[] ) {
		for (const t of tiles) {
			if (Math.abs(t.value - target) < Math.abs(best.value - target)) {
				best = { value:t.value , expr:t.expr , steps }
			}
		}
		if (best.value === target) return
		
		const nid = starters.length + steps.length;      // unique within this branch
		for ( let i=0 ; i<tiles.length ; i++ ) {
			for ( let j=i+1 ; j<tiles.length ; j++ ) {
				const [hi,lo] = tiles[i].value >= tiles[j].value
					? [tiles[i],tiles[j]]
					: [tiles[j],tiles[i]]
				;
				for (const op of OPERATORS) {
					const result = combine(tiles,{a:hi.id,op,b:lo.id},nid);
					
					if (!result.ok) continue
					
					search(result.tiles,[...steps,`${result.step.text} = ${result.step.value}`]);
					
					if (best.value === target) return
				}
			}
		}
	}
	
	search(starters.map(toTile),[]);
	return best
}

export function evaluate( target:number , total:number ) {
	const diff = Math.abs(target - total);
	
	let score = 0;
	let cname = "wrong";
	if (diff === 0) {
		score = 10;
		cname = "right";
	} else if (diff <= 5) {
		score = 7;
		cname = "kinda";
	} else if (diff <= 10) {
		score = 5;
		cname = "kinda";
	}
	
	return { diff , cname , score }
}


export function explain( reason:Illegal , a:number , b:number ):string {
	switch (reason) {
		case "idempotent":  return "Pick two different numbers."
		case "negative":    return `${a} - ${b} is negative.`
		case "zero":        return `${a} - ${b} is zero.`
		case "fraction":    return `${a} ÷ ${b} is not a whole number.`
		case "missing":     return ""
	}
}

export const MAX_DURATION = 5 * 60_000;        // 5 minutes

export type Operator = "+" | "-" | "×" | "÷";
export const OPERATORS = ["+","-","×","÷"] as Operator[];

export interface Tile { id:number ; value:number ; expr:string ; prec:number };
export interface Move { a:number ; op:Operator ; b:number };
export interface Step { text:string ; value:number };
export interface Solution { value:number ; expr:string ; steps:string[] };

/* Help with order of precedence */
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

function apply( a:number , op:Operator , b:number ):number|null {
	switch (op) {
		case "+":
			return a + b
		case "-":
			const c = a - b;
			return c > 0
				? c
				: null
		case "×":
			return a * b
		case "÷":
			return (b !== 0) && (a%b === 0)
				? a / b
				: null
	}
}

export function combine( tiles:Tile[] , move:Move , nid:number ):{tiles:Tile[];step:Step}|null {
	const a = tiles.find((t) => t.id === move.a);
	const b = tiles.find((t) => t.id === move.b);
	if (!a || !b || a.id === b.id) return null
	
	const value = apply(a.value,move.op,b.value);
	if (value === null) return null
	
	return {
		tiles: [...tiles.filter((t) => (t !== a && t !== b)) , {
			id: nid,
			value,
			expr: `${toBracket(a,"left",move.op)} ${move.op} ${toBracket(b,"right",move.op)}`,
			prec: PREC[move.op]
		}]
		,step: { text:`${a.value} ${move.op} ${b.value}` , value:value}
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
		if (result) {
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
					
					if (!result) continue
					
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

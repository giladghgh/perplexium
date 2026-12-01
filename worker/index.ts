export default {
	async fetch( request:Request ):Promise<Response> {
		const url = new URL(request.url)
		
		if (url.pathname === "/api/hello") {
			return Response.json({
				message:"Hello from Perplexium's backend!"
			})
		}
		
		return new Response("Not found",{status:404})
	},
}

import { Link , Route , Routes } from "react-router-dom"
import Home from "./Home"
import PlayPage from "./PlayPage"

import logo from "../media/logo-accent.png"

import "../styles.css"





export default function App() {
  return (
    <>
	    <div id="app">
		    <header>
			    <section className="placard">
				    <Link to="/">
					    <img
						    className="logo"
						    src={logo}
					    />
				    </Link>
				    <Link to="/" className="name">
					    PERPLEXIUM
				    </Link>
			    </section>
			    <section className="navigation">
				   <div className="navbar">
					   navbar
				   </div>
			    </section>
		    </header>
		    <main>
			    <Routes>
				    <Route path="/" element={<Home />} />
				    <Route path="/play/:id" element={<PlayPage />} />
				    <Route
					    path="*"
					    element={
						    <div>
							    <h1>Hmm, I don't know that one. </h1>
							    <Link to="/" className="back">Let's go home.</Link>
						    </div>
					    }
				    />
			    </Routes>
		    </main>
	    </div>
	    {/* footer remains just out of view on page load */}
	    <footer>
		    <p>New puzzles every <s>day</s> so often.</p>
		    <p>Website created by Gilad.</p>
	    </footer>
    </>
  )
}

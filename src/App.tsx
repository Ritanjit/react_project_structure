import { Routes, Route } from "react-router";

import { Navbar } from "@/widgets";
import HomePage from "@/pages/home";
import AboutPage from "@/pages/about";

function App() {
	return (
		<>
			<Navbar />

			<Routes>
				<Route index element={<HomePage />} />
				<Route path="about" element={<AboutPage />} />
			</Routes>
		</>
	);
}

export default App;

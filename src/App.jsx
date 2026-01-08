import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import MyProjects from "./pages/MyProjects";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/AboutMe" element={<AboutMe />} />
        <Route path="/MyProjects" element={<MyProjects />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

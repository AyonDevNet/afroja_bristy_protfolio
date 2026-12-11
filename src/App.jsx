
// Global CSS files
import "./index.css";
import "./App.css";

// React Router components
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Website components
import Navbar from "./components/Navbar";

// Website pages
import Home from "./pages/Home";
import About from "./pages/About";
import Research from "./pages/research";
import Teaching from "./pages/Teaching";
import Skills from "./pages/Skills";
import Awards from "./pages/Awards";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar stays visible on every page */}
      <Navbar />

      {/* Render pages according to the URL */}
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About Page */}
        <Route path="/about" element={<About />} />

        {/* Research Page */}
        <Route path="/research" element={<Research />} />

        {/* Teaching Page */}
        <Route path="/teaching" element={<Teaching />} />

        {/* Skills Page */}
        <Route path="/skills" element={<Skills />} />

        {/* Awards & Achievements Page */}
        <Route path="/awards" element={<Awards />} />

        {/* Contact & References Page */}
        <Route path="/contact" element={<Contact />} />

        {/* Redirect unknown URLs to Home */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

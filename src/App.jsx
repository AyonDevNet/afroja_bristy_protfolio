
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

function App() {
  return (
    <BrowserRouter>

      {/* Navbar stays visible on every page */}
      <Navbar />

      {/* React displays pages according to the URL */}
      <Routes>

        {/* Home page */}
        <Route path="/" element={<Home />} />

        {/* About page */}
        <Route path="/about" element={<About />} />

        {/* Research page */}
        <Route path="/research" element={<Research />} />

        {/* Other pages - placeholders for now */}
        <Route path="/teaching" element={<div>Teaching Page</div>} />
        <Route path="/skills" element={<div>Skills Page</div>} />
        <Route path="/awards" element={<div>Awards Page</div>} />
        <Route path="/contact" element={<div>Contact Page</div>} />

        {/* Redirect unknown URLs to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

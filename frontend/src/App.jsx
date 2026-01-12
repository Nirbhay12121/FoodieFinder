import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Restaurants from "./pages/Restaurants";
import Order from "./pages/Order";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import About from "./pages/About";
import { useEffect } from "react";
import "./styles/scroll.css";

// initialize scroll reveal on client
import { initScrollReveal } from "./utils/scrollReveal";

function App() {
  useEffect(() => {
    initScrollReveal();
  }, []);
  return (
    <Router>
       <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/order" element={<Order />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;

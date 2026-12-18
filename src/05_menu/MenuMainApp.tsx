import { BrowserRouter, Link, Route, Routes } from "react-router";
import Home from "./pages/Home";
import Help from "./pages/Help";
import About from "./pages/About";

function MenuMainApp() {
  return (
    <BrowserRouter>
      <ul style={{ listStyle: "none", display: "flex", gap: "50px" }}>
        <li>
          <Link to="/" >홈</Link>
        </li>
        <li>
          <Link to="/about" >소개</Link>
        </li>
        <li>
          <Link to="/help" >도움</Link>
        </li>
      </ul>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/help" element={<Help />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default MenuMainApp;
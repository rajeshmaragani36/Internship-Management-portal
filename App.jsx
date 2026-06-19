import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import Documentation from "./pages/Documentation";
import Presentation from "./pages/Presentation";
import Screenshots from "./pages/Screenshots";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/students" element={<Students />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/documentation" element={<Documentation />} />
        <Route path="/presentation" element={<Presentation />} />
        <Route path="/screenshots" element={<Screenshots />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
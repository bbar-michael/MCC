import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {Home} from "./Home";
import {Merchandise} from "./Merchandise";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/merchandise" element={<Merchandise />} />
      </Routes>
    </Router>
  );
}

export default App;

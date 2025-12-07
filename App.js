import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#222" }}>
        <Link to="/" style={{ marginRight: "20px", color: "white" }}>Home</Link>
        <Link to="/add-employee" style={{ color: "white" }}>Employee Form</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-employee" element={<EmployeeForm />} />
      </Routes>
    </Router>
  );
}

export default App;

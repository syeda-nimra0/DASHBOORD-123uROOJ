import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./pages/Login.jsx"
import Signup from "./pages/Signup.jsx"
import Bio from "./pages/Bio.jsx"
import Courses from "./pages/Courses.jsx"
import IDCard from "./pages/IDCard.jsx"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/bio" element={<Bio />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/idcard" element={<IDCard />} />
      </Routes>
    </Router>
  )
}

export default App





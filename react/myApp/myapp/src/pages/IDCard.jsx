import { useLocation } from "react-router-dom"
import "../css/style.css"

function IDCard() {
  const location = useLocation()
  const data = location.state || {}

  // Simple roll number generate kar sakti ho
  const rollNumber = "STU" + Math.floor(Math.random() * 10000)

  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h2>Student ID Card</h2>

      <div className="id-card" style={{
        width: "350px",
        margin: "20px auto",
        padding: "20px",
        border: "2px solid #007bff",
        borderRadius: "10px",
        background: "#f9f9f9"
      }}>
        <p><strong>Roll Number:</strong> {rollNumber}</p>
        <p><strong>Name:</strong> {data.name}</p>
        <p><strong>Age:</strong> {data.age}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Interests:</strong> {data.interests}</p>
        <p><strong>Course:</strong> {data.category}</p>
        <p><strong>Timing:</strong> {data.timing}</p>
        <p><strong>Mentor:</strong> {data.mentor}</p>
      </div>

      <button onClick={() => window.print()}>Print ID</button>
    </div>
  )
}

export default IDCard
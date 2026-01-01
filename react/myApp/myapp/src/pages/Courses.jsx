import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import "../css/style.css"

function Courses() {
  const navigate = useNavigate()
  const location = useLocation()
  const studentData = location.state || {}

  const [category, setCategory] = useState("")
  const [timing, setTiming] = useState("")
  const [mentor, setMentor] = useState("")

  const handleEnroll = () => {
    if (!category || !timing || !mentor) {
      alert("Please select all fields")
      return
    }

    // Firebase me enroll info store karna ho to yahan add kar sakti ho
    const enrollmentData = {
      ...studentData,
      category,
      timing,
      mentor
    }

    // Next page me IDCard me send karenge
    navigate("/idcard", { state: enrollmentData })
  }

  return (
    <div className="container">
      <h2>Course Enrollment</h2>

      <label>Course Category</label>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Select Category</option>
        <option value="Web Development">Web Development</option>
        <option value="Data Science">Data Science</option>
        <option value="Design">Design</option>
      </select>

      <label>Timing</label>
      <select value={timing} onChange={e => setTiming(e.target.value)}>
        <option value="">Select Timing</option>
        <option value="Morning">Morning</option>
        <option value="Evening">Evening</option>
        <option value="Weekend">Weekend</option>
      </select>

      <label>Mentor</label>
      <select value={mentor} onChange={e => setMentor(e.target.value)}>
        <option value="">Select Mentor</option>
        <option value="Alice">Alice</option>
        <option value="Bob">Bob</option>
        <option value="Charlie">Charlie</option>
      </select>

      <button onClick={handleEnroll}>Enroll & Generate ID</button>
    </div>
  )
}

export default Courses
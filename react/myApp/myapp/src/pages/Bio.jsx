import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "../css/style.css"

function Bio() {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")
  const [interests, setInterests] = useState("")

  const handleNext = () => {
    if (!name || !age || !email || !interests) {
      alert("Please fill all fields")
      return
    }

    // Agar Firebase me store karna hai to yahan logic add karna
    // Abhi sirf next page navigate karte hain
    navigate("/courses", { state: { name, age, email, interests } })
  }

  return (
    <div className="container">
      <h2>Student Bio</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={e => setAge(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <input
        type="text"
        placeholder="Your Interests"
        value={interests}
        onChange={e => setInterests(e.target.value)}
      />

      <button onClick={handleNext}>Next</button>
    </div>
  )
}

export default Bio
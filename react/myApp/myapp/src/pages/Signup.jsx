import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase/config"
import { useNavigate } from "react-router-dom"
import InputField from "../component/InputField"
import Button from "../component/Button"
import "../css/style.css"

function Signup() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const navigate = useNavigate()

  const handleSignup = () => {
    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields")
      return
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Signup successful!")
        navigate("/bio")
      })
      .catch(err => alert(err.message))
  }

  return (
    <div className="container">
      <h2>Student Signup</h2>

      <InputField
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <InputField
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />

      <InputField
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={e => setConfirmPassword(e.target.value)}
      />

      <Button text="Signup" onClick={handleSignup} />

      <p>
        Already have an account?{" "}
        <span onClick={() => navigate("/")}>Login</span>
      </p>
    </div>
  )
}

export default Signup
import { useState } from "react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase/config"
import { useNavigate } from "react-router-dom"
import InputField from "../component/InputField"
import Button from "../component/Button"
import "../css/style.css"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then(() => navigate("/bio"))
      .catch(err => alert(err.message))
  }

  return (
    <div className="container">
      <h2>Student Login</h2>
      <InputField type="email" placeholder="Enter Email" value={email} onChange={e => setEmail(e.target.value)} />
      <InputField type="password" placeholder="Enter Password" value={password} onChange={e => setPassword(e.target.value)} />
      <Button text="Login" onClick={handleLogin} />
      <p>Don't have an account? <span onClick={() => navigate("/signup")}>Signup</span></p>
    </div>
  )
}

export default Login
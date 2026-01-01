import { useState } from "react"
import { auth } from "./firebase"
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth"
import "./AuthForm.css"

export default function Auth(){

  const [mode, setMode] = useState("login")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [msg, setMsg] = useState("")

  const handleSubmit = async(e)=>{
    e.preventDefault()

    try{

      if(mode === "signup"){
        const res = await createUserWithEmailAndPassword(auth, email, password)
        setMsg("Account created. User ID: " + res.user.uid)
      } else {
        const res = await signInWithEmailAndPassword(auth, email, password)
        setMsg("Logged in as: " + res.user.email)
      }

    } catch(err){
      setMsg(err.message)
    }
  }

  return(
    <div className="container">

      <h2>{mode === "signup" ? "Create Account" : "Welcome Back"}</h2>

      <form onSubmit={handleSubmit}>

        <div className="inputBox">
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>

        <div className="inputBox">
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>

        <button type="submit">
          {mode === "signup" ? "Signup" : "Login"}
        </button>

      </form>

      <p className="switch" onClick={()=> setMode(mode === "signup" ? "login" : "signup")}>
        {mode === "signup" ? "Already have account? Login" : "No account? Signup"}
      </p>

      <p className="msg">{msg}</p>

    </div>
  )
}
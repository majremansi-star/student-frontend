import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"
import "./style.css"

export default function Register() {
  const { registerUser } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({})

  const handleRegister = async () => {
    const success = await registerUser(form.name, form.email, form.password)
    success ? navigate("/") : alert("Registration failed")
  }

  return (
    <div className="container">
      <h2>Register</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button onClick={handleRegister}>Register</button>
      <p>Already registered? <NavLink to="/">Login</NavLink></p>
    </div>
  )
}

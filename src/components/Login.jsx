import { useForm } from "react-hook-form"
import { NavLink, useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"
import "./style.css"

export default function Login() {
  const { register, handleSubmit } = useForm()
  const { login } = useAuth()
  const navigate = useNavigate()

  const onLogin = async (data) => {
    const success = await login(data.email, data.password)
    if (success) {
      navigate("/dashboard")
    } else {
      alert("Invalid credentials or missing fields")
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit(onLogin)}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" {...register("email")} required />
        <input type="password" placeholder="Password" {...register("password")} required />
        <button type="submit">Login</button>
        <p>New User? <NavLink to="/register">Register</NavLink></p>
      </form>
    </div>
  )
}

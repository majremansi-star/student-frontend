import { NavLink, Outlet, Navigate, useNavigate } from "react-router-dom"
import { useAuth } from "../auth/AuthContext"
import "./style.css"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  if (!user) return <Navigate to="/" />

  return (
    <>
      <div className="dashboard-header">
        <h3>Student Dashboard</h3>
        <div>
          <NavLink to="add-student"><button>Add</button></NavLink>
          <NavLink to="view-students"><button>View</button></NavLink>
          <button onClick={() => { logout(); navigate("/") }}>Logout</button>
        </div>
      </div>
      <Outlet />
    </>
  )
}

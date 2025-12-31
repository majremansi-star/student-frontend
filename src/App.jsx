import { Routes, Route } from "react-router-dom"
import Login from "./components/Login"
import Register from "./components/Register"
import Dashboard from "./components/Dashboard"
import AddStudent from "./components/AddStudent"
import ViewStudents from "./components/ViewStudents"
import './components/style.css'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="add-student" element={<AddStudent />} />
        <Route path="view-students" element={<ViewStudents />} />
      </Route>
    </Routes>
  )
}

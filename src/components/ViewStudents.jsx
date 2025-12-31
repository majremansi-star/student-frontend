import { useEffect, useState } from "react"
import API from "../api/api"
import "./style.css"

export default function ViewStudents() {
  const [students, setStudents] = useState([])

  const fetchStudents = async () => {
    const res = await API.get("/student")
    if (res.data.status) setStudents(res.data.data)
  }

  const deleteStudent = async (id) => {
    await API.delete(`/student/${id}`)
    fetchStudents()
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  return (
    <div className="view-product-container">
      <h2>Students</h2>
      <table>
        <thead>
          <tr><th>Name</th><th>Course</th><th>Delete</th></tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.course}</td>
              <td><button onClick={() => deleteStudent(s._id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

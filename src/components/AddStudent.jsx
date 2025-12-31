import { useForm } from "react-hook-form"
import API from "../api/api"
import "./style.css"

export default function AddStudent() {
  const { register, handleSubmit, reset } = useForm()

  const onSubmit = async (data) => {
    const res = await API.post("/student/add", data)
    if (res.data.status) {
      alert(res.data.message)
      reset()
    }
  }

  return (
    <div className="add-product-container">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Name" {...register("name")} required />
        <input placeholder="Email" {...register("email")} required />
        <input type="number" placeholder="Age" {...register("age")} required />
        <input placeholder="Course" {...register("course")} required />
        <button>Add Student</button>
      </form>
    </div>
  )
}

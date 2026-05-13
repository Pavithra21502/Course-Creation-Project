import axios from 'axios'
import { useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

const UpdateCourse = () => {

  let { id } = useParams()

  let { state } = useLocation()

  let navigate = useNavigate()

  // OLD COURSE DATA
  let [course, setCourse] = useState({
    name: state.name,
    instructor: state.instructor,
    duration: state.duration,
    price: state.price,
    path: state.path
  })

  let { name, instructor, duration, price, path } = course

  // HANDLE INPUT CHANGE
  let handleChange = (e) => {

    let { name, value } = e.target

    setCourse({
      ...course,
      [name]: value
    })
  }

  // UPDATE COURSE
  let handleSubmit = async (e) => {

    e.preventDefault()

    await axios.put(
      `http://localhost:5001/courses/${id}`,
      course
    )

    alert("Course Updated Successfully")

    // NAVIGATE TO COURSE DETAIL PAGE
    navigate(`/allcourses/${id}`, {
      state: course
    })
  }

  return (

    <div className="flex justify-center items-center min-h-[90vh] bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-xl flex flex-col gap-4 w-[400px]"
      >

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center">
          Update Course
        </h1>

        {/* COURSE NAME */}
        <input
          type="text"
          placeholder="Course Name"
          name="name"
          value={name}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        {/* INSTRUCTOR */}
        <input
          type="text"
          placeholder="Instructor"
          name="instructor"
          value={instructor}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        {/* DURATION */}
        <input
          type="text"
          placeholder="Duration"
          name="duration"
          value={duration}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        {/* PRICE */}
        <input
          type="number"
          placeholder="Price"
          name="price"
          value={price}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        {/* IMAGE URL */}
        <input
          type="text"
          placeholder="Image URL"
          name="path"
          value={path}
          onChange={handleChange}
          className="border p-2 rounded-lg"
        />

        {/* IMAGE PREVIEW */}
        <img
          src={
            path ||
            "https://via.placeholder.com/300"
          }
          alt="course"
          className="h-[220px] w-full object-cover rounded-lg"
        />

        {/* UPDATE BUTTON */}
        <button
          className="bg-green-600 text-white h-[5vh] rounded-lg text-lg"
        >
          Update Course
        </button>

      </form>

    </div>
  )
}

export default UpdateCourse
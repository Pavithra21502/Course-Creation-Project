import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

function Allcourses() {
  const [courses, setCourses] = useState([])

  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch('http://localhost:5001/courses')
        const data = await res.json()
        setCourses(data)
        console.log(data);
        
      } catch (err) {
        console.error(err)
      }                        
    }
    fetchCourses()
  }, [])

  return (
    <div className="p-6" >
      <h2 className="text-xl font-bold mb-4">All Courses</h2>
      {courses.length === 0 ? (
        <p>No courses available.</p>
      ) : (
        <ul className="space-y-4 flex flex-row flex-wrap gap-5">
          {courses.map(course => (
            <li key={course.id} className="border rounded p-4 bg-white shadow-sm">
              <h3 className="text-lg font-semibold">{course.name}</h3>
              <p className="text-sm text-gray-600">Instructor: {course.instructor}</p>
              <p className="text-sm text-gray-600">Price: {course.price}</p>
              <p className="text-sm text-gray-600">Duration: {course.duration}</p>
              <NavLink to={`/allcourses/${course.id}`} state={course}>
              <button className='bg-gray-600 text-blue-50 px-5'>View More</button></NavLink>
            </li>
          ))}
        </ul>
        
      )}
    </div>
  )
}

export default Allcourses
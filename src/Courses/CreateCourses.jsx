
import React, { useState } from 'react'

function CreateCourses() {
  const [form, setForm] = useState({
    name: '',
    instructor: '',
    price: '',
    duration: '',
    description: '',
    url: '',
  })

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      name: form.name,
      instructor: form.instructor,
      price: form.price,
      duration: form.duration,
      description: form.description,
      url: form.url,
    }

    try {
      const res = await fetch('http://localhost:5001/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (res.ok) {
        alert('Course created')
        setForm({ name: '', instructor: '', price: '', duration: '', description: '', url: '' })
        window.location.href = '/'
      } else {
        alert('Failed to create course')
      }
    } catch (err) {
      console.error(err)
      alert('Error connecting to server')
    }
  }

  return (
    <section className="flex justify-center items-start min-h-screen p-8 ">
      <div className="bg-white shadow-md rounded-lg w-full max-w-2xl p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full text-gray-800">
          <h1 className="text-2xl font-bold text-gray-900">Create your course</h1>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Course name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 w-full"
              type="text"
              placeholder="Enter the course name"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Instructor name</label>
            <input
              name="instructor"
              value={form.instructor}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 w-full "
              type="text"
              placeholder="Instructor name"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Price</label>
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 w-full "
              type="number"
              placeholder="Enter amount"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Duration</label>
            <input
              name="duration"
              value={form.duration}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-amber-300"
              type="text"
              placeholder="e.g. 6 weeks"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Description</label>
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 w-full "
              type="text"
              placeholder="Enter course description"
            />
          </div>

            <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Course Image URL</label>
            <input
              name="url"
              value={form.url}
              onChange={handleChange}
              className="border border-gray-300 rounded px-3 py-2 w-full "
              type="text"
              placeholder="Enter course image URL"
            />
          </div>



          <div className="pt-2">
            <button type="submit" className="bg-amber-500 text-white py-2 px-4 rounded hover:bg-amber-600 transition-colors w-full">
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default CreateCourses

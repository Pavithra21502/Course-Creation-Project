import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import toast from 'react-hot-toast';
import './Auth.css';
const Register = () => {
  let [state, setState] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmpassword: ""
  })
  let { firstname, lastname, email, password, confirmpassword } = state
  let [eye, setEye] = useState(false)
  let handleEye = () => {
    setEye(!eye)
  }
  let handleChange = (e) => {
    let { name, value } = e.target
    setState({ ...state, [name]: value })
  }

  let handleSubmit = async (e) => {
    e.preventDefault()

    if (firstname === "" || lastname === "" || email === "" || password === "" || confirmpassword === "") {
      return toast.error("All fields are Mandatory")
    }
    if (password !== confirmpassword) {
      return toast.error("Password and confirm Password are not Matching")
    }
    if (password.length < 6) {
      return toast.error("Password length must be greater than 6")
    }
    try {
      let emaildata = await fetch(`http://localhost:5001/users?email=${email}`)
      let parsedData = await emaildata.json()
      if (parsedData.length > 0) {
        return toast.error("Email Id Already Registered")
      }
       await fetch("http://localhost:5001/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      })
      toast.success(`${email} has been successfully Registered`)
    }
    catch (err) {
      console.log(err);
      toast.error("Something went Wrong")

    }
  }
  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h1 className='auth-title'>Create Account</h1>
        <p className='auth-subtitle'>Join us today to get started</p>
        
        <form className='auth-form' onSubmit={handleSubmit}>
          <div className='form-group'>
            <label htmlFor="firstname" className='form-label'>First Name</label>
            <input 
              id="firstname"
              type="text" 
              className='form-input' 
              placeholder='Enter first name' 
              onChange={handleChange} 
              name='firstname' 
              value={firstname}
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor="lastname" className='form-label'>Last Name</label>
            <input 
              id="lastname"
              type="text" 
              className='form-input' 
              placeholder='Enter last name' 
              onChange={handleChange} 
              name='lastname' 
              value={lastname}
              required
            />
          </div>

          <div className='form-group'>
            <label htmlFor="email" className='form-label'>Email Address</label>
            <input 
              id="email"
              type="email" 
              className='form-input' 
              placeholder='Enter your email' 
              onChange={handleChange} 
              name='email' 
              value={email}
              required
            />
          </div>

          <div className='form-group password-field-wrapper'>
            <label htmlFor="password" className='form-label'>Password</label>
            <input 
              id="password"
              type={eye ? "text" : "password"} 
              className='form-input' 
              placeholder='Enter password (min 6 characters)' 
              onChange={handleChange} 
              name='password' 
              value={password}
              required
            />
            <div onClick={handleEye} className='password-toggle'>
              {eye ? <FaEye /> : <FaEyeSlash />}
            </div>
          </div>

          <div className='form-group'>
            <label htmlFor="confirmpassword" className='form-label'>Confirm Password</label>
            <input 
              id="confirmpassword"
              type="password" 
              className='form-input' 
              placeholder='Confirm your password' 
              onChange={handleChange} 
              name='confirmpassword' 
              value={confirmpassword}
              required
            />
          </div>

          <button type='submit' className='auth-button register-button'>
            Create Account
          </button>
        </form>

        <div className='auth-link-container'>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
            Already have an account?{' '}
            <NavLink to="/login" className='auth-link'>
              Sign in
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register

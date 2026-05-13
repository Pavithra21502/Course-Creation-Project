import React, { useContext, useEffect, useState } from 'react'
import NavbarContainer from '../Navbar/NavbarContainer'
import { FaEye } from "react-icons/fa";
import axios from 'axios';
import { FaEyeSlash } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast';
import { AuthContext } from '../ContextApi/Context';
import './Auth.css';
const Login = () => {
 let {user,setUser}= useContext(AuthContext)
  let [state, setState] = useState({
    email: "",
    password: ""
  })
  let navigate = useNavigate()
  let [userData, setUserData] = useState()
  let { email, password } = state
  let [eye, setEye] = useState(false)
  useEffect(() => {
    let fetching = async () => {
      try {
        let response = await axios.get("http://localhost:5001/users")
        setUserData(response.data)
        console.log(userData);
      } catch (error) {
        console.log(error);
      }
    }
    fetching()
  }, [])
  console.log(userData);
  let handleEye = () => {
    setEye(!eye)
  }
  let handleChange = (e) => {
    let { name, value } = e.target
    setState({ ...state, [name]: value })
  }
  let handleSubmit = async (e) => {
    e.preventDefault()

    try {
      let UserDetails = userData.find((x) => x.email === email && x.password === password)
      if (UserDetails) {
        setUser(UserDetails)
        localStorage.setItem("users", JSON.stringify(UserDetails))
        toast.success(`${email} has been Successfully Logeged In`)
        
        
        navigate("/")
      }
    } catch (error) {
      toast.error("Something went Wrong")
      console.log(error);

    }
  }


  return (
    <div className='auth-container'>
      <div className='auth-card'>
        <h1 className='auth-title'>Welcome Back</h1>
        <p className='auth-subtitle'>Sign in to your account</p>
        
        <form className='auth-form' onSubmit={handleSubmit}>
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
              placeholder='Enter your password' 
              onChange={handleChange} 
              name='password' 
              value={password}
              required
            />
            <div onClick={handleEye} className='password-toggle'>
              {eye ? <FaEye /> : <FaEyeSlash />}
            </div>
          </div>

          <button type='submit' className='auth-button login-button'>
            Sign In
          </button>
        </form>

        <div className='auth-link-container'>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
            Don't have an account?{' '}
            <NavLink to="/register" className='auth-link'>
              Create one
            </NavLink>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

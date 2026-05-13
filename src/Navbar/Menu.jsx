import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthContext } from '../ContextApi/Context'

const Menu = () => {
    let {user,logout}= useContext(AuthContext)
    console.log(user);
    const displayName = user && user.firstname ? `${user.firstname}${user.lastname ? ' ' + user.lastname : ''}` : 'User'
    
    return (
        <div>
            {
                user ? (
                    <ul className='flex gap-10'>
                        <NavLink to="/">    <li>HOME</li></NavLink>
                        <NavLink to="/updateprofile">
                        <li>{displayName}</li></NavLink>
                        <li onClick={logout} className='cursor-alias'>LOGOUT</li>
                    </ul>
                ) : (
                    <ul className='flex gap-10'>
                        <NavLink to="/">    <li>HOME</li></NavLink>
                        <NavLink to="/login">    <li>LOGIN</li></NavLink>
                        <NavLink to="/register" >    <li>REGISTER</li></NavLink>
                    </ul>
                )
            }
        </div>
    )
}

export default Menu

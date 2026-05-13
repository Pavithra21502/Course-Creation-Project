import React, { createContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';


export let AuthContext = createContext()
const Context = ({ children }) => {
  
    let [user, setUser] = useState()
    useEffect(()=>{
        let data = localStorage.getItem("users")
     if(data){
           setUser(JSON.parse(data))
     }
    },[])

    console.log(user);
    let logout = () => {
        localStorage.removeItem("users")
        setUser(null)
        toast.success('Logout succesfull')
      
    }


    return (
        <AuthContext.Provider value={{ user, setUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default Context

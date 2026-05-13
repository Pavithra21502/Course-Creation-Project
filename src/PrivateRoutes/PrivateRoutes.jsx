import { useContext } from "react"
import { AuthContext } from "../ContextApi/Context"
import { Navigate } from "react-router-dom"
import toast from "react-hot-toast"

const PrivateRoutes = ({children}) => {
  let {user}=useContext(AuthContext)
  if(!user){
    toast.error("Please Login First")
    return <Navigate to="/login" />
  }
  else{
   return  children
  }
}

export default PrivateRoutes

import { useContext } from "react"
import { AuthContext } from "../ContextApi/Context"
import { Navigate } from "react-router-dom"
import toast from "react-hot-toast"

const PublicRoute = ({children}) => {
    let {user}=useContext(AuthContext)
 if(user){
    
    return <Navigate to="/" />
 }
 else{
    return children
 }
}

export default PublicRoute

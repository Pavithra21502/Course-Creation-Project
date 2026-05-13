import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Login from './Auth/Login'
import Register from './Auth/Register'
import Home from './Pages/Home'
import Layout from './Pages/Layout'
import UpdateProfile from './Profile/UpdateProfile'
import AllCourses from './Courses/AllCourses'
import CreateCourses from './Courses/CreateCourses'
import PublicRoute from './PublicRoute/PublicRoute'
import PrivateRoutes from './PrivateRoutes/PrivateRoutes'
import CourseDetails from './Courses/CourseDetails'
import UpdateCourse from './Courses/UpdateCourse'
import ErrorPage from './Pages/ErrorPage'


const App = () => {
    let routes = createBrowserRouter([{
        path: "/",
        element: <Layout />,
        errorElement: <ErrorPage />,
        children: [{
            path:"/",
            element:<Home/>,
            children:[{
                index:true,
                element:<PrivateRoutes>
                    <AllCourses/>
                </PrivateRoutes>
            },{
                path:"/createcourse",
                element:<PrivateRoutes>
                    <CreateCourses/>
                </PrivateRoutes>
            }]
        },{
            path: "/login",
            element: <PublicRoute>
                <Login />
            </PublicRoute>
        }, {
            path: "/register",
            element: <PublicRoute>
                <Register />
            </PublicRoute>
        },{
            path:"/updateprofile",
            element:<UpdateProfile/>
        },{
            path:"/allcourses/:id",
            element:<CourseDetails/>
        },{
            path:"/updatecourse/:id",
            element:<UpdateCourse/>
        },{
            path: "*",
            element: <ErrorPage />
        }]
    }])
    return (
        <div>
       
               <RouterProvider router={routes} />
        
        </div>
    )
}

export default App

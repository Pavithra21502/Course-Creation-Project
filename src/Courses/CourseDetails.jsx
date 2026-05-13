import {  useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
const CourseDetails = () => {
    const {id} = useParams()
     let navigate = useNavigate()
    let location = useLocation();
    let data = location.state
    console.log(data)
    
    if (!data) {
      return (
        <div className="p-6 text-center">
          <p>Course not found. Please select a course from the list.</p>
        </div>
      )
    }
     let handleUpdate = () => {
    navigate(`/updatecourse/${id}`, {
      state: location.state
    })
  }
  let handleDelete = async () => {
    await axios.delete(`http://localhost:5001/courses/${id}`)
    toast.success("Course Deleted Successfully")
    navigate("/")
  }
    
  return (
    <div className="bg-gray-300 flex flex-row gap-20 h-[95vh] p-20">

          <div >
            <img className="w-[20vw] " src={data.url}></img>
          </div>

          <div className="p-15 font-serif bg-gray-200 rounded-4xl">
            <h2><span>Title : </span>{data.name}</h2>
            <h2><span>Trainer : </span>{data.instructor}</h2>
            <h2><span>Price : </span>{data.price}</h2>
            <h2><span>Duration : </span>{data.duration}</h2>
            
            <div className="flex gap-10">
            <button onClick={handleDelete} className="bg-white  p-2 mt-2 hover:scale-110 hover:bg-blue-400 ">Delete</button>
            <button onClick={handleUpdate} className="bg-white  p-2 mt-2 hover:scale-110 hover:bg-blue-400 ">Update</button>
            </div>
          </div>
    </div>
  );
};

export default CourseDetails;
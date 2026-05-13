import { NavLink } from "react-router-dom"

const SideNavContainer = () => {
  return (
    <div className="w-[17vw] h-[120vh] bg-black/50 text-amber-50 p-2 ">
      <ul className="flex gap-4 flex-col">
        <NavLink to="/"><li className="hover:bg-black/60 px-2">Courses</li></NavLink>
        <NavLink to="/createcourse"><li className="hover:bg-black/60 px-2">Create course</li></NavLink>
      </ul>
    </div>
  )
}

export default SideNavContainer

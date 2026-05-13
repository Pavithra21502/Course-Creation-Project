import { Outlet } from 'react-router-dom'
import SideNavContainer from '../SideNav/SideNavContainer'

const Home = () => {
  return (
    <div className='flex'>
        
      <SideNavContainer/>
      <Outlet/>
    </div>
  )
}

export default Home

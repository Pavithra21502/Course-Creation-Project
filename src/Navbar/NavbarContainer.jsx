import Logo from './Logo'
import Menu from './Menu'

const NavbarContainer = () => {
  return (
    <div className='flex w-[100vw] justify-between px-10 bg-black/75 h-[10vh] text-white font-serif font-black items-center '>
      <Logo/>
      <Menu/>
    </div>
  )
}

export default NavbarContainer

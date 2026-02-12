import { NavLink } from 'react-router-dom'
export default function Header() {
  return (
    <nav className='h-10 p-4 justify-between flex items-center'>
        <NavLink to="/"  >Home </NavLink>
        <NavLink to="/login">Login </NavLink>
        <NavLink to="/register">Register </NavLink>
        <NavLink to="/contact">Contact</NavLink>
    </nav>
  )
}


import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">Digital Queue Management</div>

      <div className="nav-links">
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/join">Join Queue</NavLink>
        <NavLink to="/search">Search Token</NavLink>
        <NavLink to="/manage">Queue Management</NavLink>
        <NavLink to="/receptionist">Receptionist</NavLink>
      </div>
    </nav>
  )
}

export default Navbar

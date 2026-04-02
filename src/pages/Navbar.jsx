import './Navbar.css'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <nav className="navbar">
        <div className="nav-left">
          <NavLink to='/'>Home</NavLink>
          <NavLink to='/category'>Category</NavLink>
          <NavLink to='/contact'>Contact</NavLink>

        </div>
        <div className="nav-right">
          <button>Login</button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
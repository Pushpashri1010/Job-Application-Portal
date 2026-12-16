
import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { Briefcase, Menu, X, LogOut } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState(null)

  const navigate = useNavigate()
  const location = useLocation()

  // Get logged-in user
  useEffect(() => {
    const loadUser = () => {
      try {
        const loggedUser = JSON.parse(
          localStorage.getItem('user') || 'null'
        )
        setUser(loggedUser)
      } catch {
        setUser(null)
      }
    }

    loadUser()
  }, [location.pathname])

  // Dashboard based on user role
  const dashboardPath = {
    seeker: '/dashboard/seeker',
    employer: '/dashboard/employer',
    admin: '/dashboard/admin',
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    setUser(null)
    setOpen(false)

    navigate('/login')
  }

  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <div className="navbar-inner container">

        {/* Logo */}
        <Link
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <span className="brand-icon">
            <Briefcase size={18} />
          </span>
          JobPortal
        </Link>

        {/* Navigation links */}
        <nav className={'nav-links' + (open ? ' open' : '')}>

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              'nav-link' + (isActive ? ' active' : '')
            }
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <NavLink
            to="/jobs"
            className={({ isActive }) =>
              'nav-link' + (isActive ? ' active' : '')
            }
            onClick={closeMenu}
          >
            Browse Jobs
          </NavLink>

          {!user ? (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  'nav-link' + (isActive ? ' active' : '')
                }
                onClick={closeMenu}
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  'nav-link' + (isActive ? ' active' : '')
                }
                onClick={closeMenu}
              >
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to={dashboardPath[user.role] || '/'}
                className={({ isActive }) =>
                  'nav-link' + (isActive ? ' active' : '')
                }
                onClick={closeMenu}
              >
                Dashboard
              </NavLink>

              <button
                className="btn btn-primary nav-cta"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          )}

        </nav>

        {/* Mobile menu button */}
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((previous) => !previous)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>
    </header>
  )
}

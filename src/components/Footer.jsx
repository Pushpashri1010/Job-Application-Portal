import { Link } from 'react-router-dom'
import { Briefcase, Globe, AtSign, Send } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-icon"><Briefcase size={18} /></span>
          <div>
            <strong>JobPortal</strong>
            <p>Connecting great people with great companies since 2026.</p>
          </div>
        </div>
        <div className="footer-col">
          <h4>For Candidates</h4>
          <Link to="/jobs">Browse Jobs</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/dashboard/seeker">My Dashboard</Link>
        </div>
        <div className="footer-col">
          <h4>For Employers</h4>
          <Link to="/dashboard/employer">Employer Dashboard</Link>
          <Link to="/register">Post a Job</Link>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/jobs">About</Link>
          <Link to="/jobs">Contact</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>&copy; 2026 JobPortal. All rights reserved.</span>
        <span className="footer-social">
          <a href="#" aria-label="Website"><Globe size={16} /></a>
          <a href="#" aria-label="Email"><AtSign size={16} /></a>
          <a href="#" aria-label="Share"><Send size={16} /></a>
        </span>
      </div>
    </footer>
  )
}

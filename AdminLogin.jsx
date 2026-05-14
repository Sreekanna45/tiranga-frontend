import { Link } from 'react-router-dom'

export default function AdminLogin() {
  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <h1>Admin Login</h1>
        <input placeholder="Admin ID" />
        <input type="password" placeholder="Password" />
        <Link className="primary" to="/admin-super">Login as Super Admin</Link>
        <Link className="primary" to="/admin-sub">Login as Sub Admin</Link>
      </div>
    </div>
  )
}

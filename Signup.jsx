import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { createDemoUser, saveUser } from './authSupport.js'

export default function Signup() {
  const [phone, setPhone] = useState('')
  const navigate = useNavigate()

  function submit() {
    if (!phone.trim()) return alert('Enter phone number')
    saveUser(createDemoUser(phone))
    navigate('/')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="brand big"><b>7</b>iranga</div>
        <h1>Sign Up</h1>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" />
        <input type="password" placeholder="Password" />
        <input placeholder="Invite code optional" />
        <button className="primary" onClick={submit}>Register</button>
        <Link to="/login">Already have account?</Link>
      </div>
    </div>
  )
}

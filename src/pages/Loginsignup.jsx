import React, { useState } from 'react'
import './Loginsignup.css'
import { Link } from 'react-router-dom'
const Loginsignup = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    // Add login logic here
    alert(`Email: ${email}\nPassword: ${password}`)
  }

  return (
    <div className="form">
      <form onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
          <Link to='/Home'><button>login</button></Link>
        <p>Don't have an account? <a href="/signup">Sign up</a></p>
        <p>Forgot your password? <a href="/reset">Reset it</a></p>
      </form>
    </div>
  )
}

export default Loginsignup

import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'

const Login = () => {
  const [signState, setSignState] = useState("Sign In")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const user_auth = async (event) => {
    event.preventDefault()
    
  }
  return (
    <div className='login'>
      <div className="login-overlay"></div>
      <img src={logo} className='login-logo' alt="Netflix" />
      <div className="login-center">
        <div className="login-form">
          <h1>{signState}</h1>
          <form onSubmit={user_auth}>
            {signState === "Sign Up" && (
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}

            <input
              type="email"
              placeholder="Email or phone number"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className='login-btn'>
              {signState}
            </button>

            <div className="form-help">
              <div className="remember">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember me</label>
              </div>
              <p className='need-help'>Need help?</p>
            </div>

          </form>

          <div className="form-switch">
            {signState === "Sign In"
              ? <p>New to Netflix? <span onClick={() => setSignState("Sign Up")}>Sign up now.</span></p>
              : <p>Already have an account? <span onClick={() => setSignState("Sign In")}>Sign in now.</span></p>
            }
            <p className='recaptcha'>
              This page is protected by Google reCAPTCHA to ensure you're not a bot.
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Login
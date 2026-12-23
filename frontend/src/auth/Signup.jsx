import React, { useState } from 'react'
import api from '../api/api.js'

const Signup = () => {
    const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
    const handleSubmit=async(e)=>{
        e.preventDefault()

        try {
            const response=await api.post("/auth/register",{
                name,email,password
            })
            alert("Account Created successfully")
            window.location.href="/login"
        } catch (error) {
            alert(error.response?.data?.message || "Registration Failed")
        }
    }
  return (
    <>
    
  <main>
    <article aria-labelledby="signupTitle">
      <header>
        <h1 id="signupTitle">Create account</h1>
        <p>Set up Postlane and send your first event today.</p>
      </header>
      <form onSubmit={handleSubmit} novalidate>
        {/* <!-- Error area: remove the hidden attribute to preview the error state. --> */}
        <p id="signupError" role="alert" hidden>Check the highlighted fields and try again.</p>
        <label for="signupName"><span>Full name</span>
          <input id="signupName" name="name" type="text"  value={name}
  onChange={(e) => setName(e.target.value)} placeholder="Aarav Mehta" autocomplete="name" required/>
        </label>
        <label for="signupEmail"><span>Email</span>
          <input id="signupEmail" name="email" value={email}
  onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@company.com" autocomplete="email" required/>
        </label>
        <label for="signupPassword"><span>Password</span>
          <input id="signupPassword"  value={password}
  onChange={(e) => setPassword(e.target.value)} name="password" type="password" placeholder="At least 8 characters" autocomplete="new-password" minlength="8" aria-describedby="signupPasswordHint" required/>
          <small id="signupPasswordHint">Use at least 8 characters.</small>
        </label>
       
        <button type="submit" data-width="full" data-size="large">Create account</button>
      </form>
      <p>Already have an account? <a href="login.html">Log in</a></p>
    </article>
  </main>
    </>
  )
}

export default Signup
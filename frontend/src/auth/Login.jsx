import React, { useState } from 'react'
import api from '../api/api'

const Login = () => {
    const [email,setEmail]=useState("")
    const [ password,setPassword]=useState("")
    const handleSubmit=async(e)=>{
        e.preventDefault()

        try {
           const response=await api.post("/auth/login",{
            email,password
           }) 
           console.log("Login response:", response.data);
           localStorage.setItem("token",response.data.data.token)
            alert("Login Successfully successfully")
        } catch (error) {
            alert(error.response?.data?.message || "Login Failed")
        }
    }
  return (
   <>
    <main>
    <article aria-labelledby="loginTitle">
      <header>
        <h1 id="loginTitle">Welcome back</h1>
        <p>Log in to manage your endpoints and deliveries.</p>
      </header>
      <form onSubmit={handleSubmit} novalidate>
        {/* <!-- Error area: remove the hidden attribute to preview the error state. --> */}
        <p id="loginError" role="alert" hidden>Check the highlighted fields and try again.</p>
        <label for="loginEmail"><span>Email</span>
          <input id="loginEmail" name="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@company.com" autocomplete="email" required/>
        </label>
        <label for="loginPassword"><span>Password</span>
          <input id="loginPassword" name="password" type="password" onChange={(e)=>setPassword(e.target.value)} placeholder="Enter your password" autocomplete="current-password" required/>
        </label>
        <button type="submit" data-width="full" data-size="large">Log in</button>
      </form>
      <p>New to Postlane? <a href="signup.html">Create an account</a></p>
    </article>
  </main>
   </>
  )
}

export default Login
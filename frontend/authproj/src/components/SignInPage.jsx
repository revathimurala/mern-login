import React from 'react'
import { useState } from 'react'
import axios from 'axios'
const SignInPage = () => {
  const [email,setEmail]=useState("");
  const [name,setName]=useState("");
  const [password,setPassword]=useState("");
  const handleSignIn=async (e)=>{
    e.preventDefault();
    try{
      const response = await axios.post("http://localhost:5000/api/register",{
        name,email,password
      })
      console.log(response.data);
    }catch(error){
      console.log(error);
      console.log(error.response?.data)
    }

  }
  return (
    <div>
      <h1>SignIn Here</h1>
      <form onSubmit={handleSignIn}>
      <table className="border-separate border-spacing-y-2">
        <tbody>
        <tr>
          <td>
            <label htmlFor="name">Name:</label>
          </td>
          <td>
            <input type="name"
              className="text-white border border-gray-300 rounded-md p-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <td>
            <label htmlFor="email">E-mail:</label>
          </td>
          <td>
            <input type="email" 
              className= "text-white border border-gray-300 rounded-md p-2"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
          </td>
        </tr>
        <tr>
          <td>
            <label htmlFor="password">Password:</label>
          </td>
          <td>
            <input type="password" 
              className="text-white border border-gray-300 rounded-md p-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </td>
        </tr>
        </tbody>
      </table>
      <button type="submit"> SignIn </button>
      </form>
    </div>
  )
}

export default SignInPage
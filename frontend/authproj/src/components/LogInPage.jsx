import React from 'react'
import axios from 'axios'
import { useState } from 'react';

const LogInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogIn = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email, password
      })
      console.log(response.data);
    } catch (error) {
      console.log(error);
      console.log(error.response?.data)
    }

  }
  return (
    <div>
      <h1>Login Here</h1>
      <form onSubmit={handleLogIn}>
        <table className="border-separate border-spacing-y-2">
          <tbody>
            <tr>
              <td>
                <label htmlFor="email">E-mail:</label>
              </td>
              <td>
                <input type="email"
                  className="text-white border border-gray-300 rounded-md p-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
        <button type="submit"> LogIn </button>
      </form>
    </div>
  )
}

export default LogInPage
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import SignInPage from './components/SignInPage'
import { Link, NavLink, Outlet } from 'react-router-dom'
import LogInPage from './components/LoginPage'

function App() {

  return (
    <>
      <Link to='/signin'>Sign In</Link>
      <Link to='/login'>Log In</Link>
      <Outlet/>
    </>
  )
}

export default App

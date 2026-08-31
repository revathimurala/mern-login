import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import LogInPage from './components/LoginPage.jsx'
import SignInPage from './components/SignInPage.jsx'

const routeDefinitions=createRoutesFromElements(
  <Route path='/' element={<App/>}>
    <Route path="/login" element={<LogInPage/>}/>
    <Route index path="/signin" element={<SignInPage />} />
  </Route>
)
const appRouter=createBrowserRouter(routeDefinitions)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>
)

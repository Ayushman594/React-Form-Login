import { createRoot } from 'react-dom/client'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
import Error from './Components/Error.jsx'
import Login from './Components/Login.jsx'
import Dashboard from './Components/Dashboard.jsx'
import App from './App.jsx'

const routes=createBrowserRouter([{
  path:"*",
  element:<Error/>
},{
  path:"/",
  element:<App/>
},{
  path:"/login",
  element:<Login/>
},{
  path:"/dashboard",
  element:<Dashboard/>
}])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={routes} />
)

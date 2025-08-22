import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Register from './Components/Register/Register';
import Login from './Components/Login/Login';
import Profile from './Components/Profile/Profile';
import UserContextProvider from './Context/UserContext'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import PostContextProvider from './Context/PostContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import PostDetails from './Components/PostDetails/PostDetails'
import  { Toaster } from 'react-hot-toast';
function App() {
  const query=new QueryClient()
 
  const path = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        {
          index: true, element: 
        <ProtectedRoute><Home/></ProtectedRoute> },
        { path: "register", element: <Register /> },
        { path: "login", element: <Login /> },
        { path: "profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
        {
          path: "postdetails/:id",
          element: <ProtectedRoute>
            <PostDetails />
          </ProtectedRoute>
        }
      
      ]
    }
 ])
 
  return (
    <>
      <UserContextProvider>
        {/* <PostContextProvider> */}
        <QueryClientProvider client={query}>
          <RouterProvider router={path}></RouterProvider>
          <Toaster/>
        </QueryClientProvider>
        {/* </PostContextProvider> */}
      </UserContextProvider>
    </>
  )
}

export default App

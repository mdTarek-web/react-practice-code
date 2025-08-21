import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import Error from './pages/Error'
import Navbar  from './Navbar'
import NewBlogs from './pages/NewBlogs'
import Blog from './pages/Blog'
import User from './pages/User'


 function RouterApp() {
  return (
     <BrowserRouter>
           <Navbar/>
          <Routes>
             <Route path='/' element={<Home/>}/>
             <Route path="/blogs" element={<Blogs/>}/>
             <Route path="/newblogs" element={<NewBlogs/>}/>
             <Route path="/newblogs/:title" element={<Blog/>}/>
             <Route path="/contact" element={<Contact/>}/>
             <Route path="*" element={<Error/>}/>
             <Route path="/user" element={<User/>}/>
          </Routes>
     </BrowserRouter>
  )
}

export default RouterApp

//58
//59
//60

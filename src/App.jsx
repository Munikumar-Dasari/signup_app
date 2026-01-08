import React from 'react';
import {Routes, Route} from 'react-router-dom';
import Login from './component/Login';
import Signup from './component/Signup';
import Home from './component/Home';
import NotFound from './component/NotFound';


const App = () => {
  return (
   <div>
    <Routes>
      <Route path="/" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/home" element={<Home/>} />
      <Route path='*' element={<NotFound/>} />
    </Routes>
   </div>
  )
}

export default App
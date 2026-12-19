


import { useState } from 'react';
import {v4 as uuidv4 } from 'uuid'

import Header from './components/Header';
import Employees from './pages/Employees';
import Customers from './pages/customers';
import {BrowserRouter ,Routes, Route, Link} from 'react-router';
import Dictionary from './components/Dictionary';

function App() {
  return(
    
     <BrowserRouter>
     <Header>
    
       <Routes>
        <Route path='/' element={<Employees/>}/>
        <Route path='/customers' element={<Customers/>}/>
        <Route path='/employees' element={<Employees/>}/>
        <Route path='/dictionary' element={<Dictionary/>}/>

      </Routes>

     </Header>
     
     </BrowserRouter>
    
  )
}
export default App
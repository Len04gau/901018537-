import { useState } from 'react';
import { Routes,Route } from 'react-router-dom';


import LoginForm from "./LoginForm.jsx";
import ManagerDashboard from "./ManagerDashboard.jsx";
import UserDashboard from "./UserDashboard.jsx";



function App() {


  return (
     
     
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/manager-dashboard" element={<ManagerDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
      </Routes>
    
    
   

  )
}

export default App;

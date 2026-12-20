import {useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./Login_page/login.jsx"
import Dashboard from "./Login_page/dashboard.jsx"
import Home from "./Login_page/home.jsx"
import About from "./Login_page/about.jsx"
import Contact from "./Login_page/contact.jsx"
import { Routes, Route, Navigate } from 'react-router-dom';
function App(){
    const [loggedin,setLoggedIn]=useState(false)
    return (
        <Routes>
            <Route path="/" element={loggedin?<Navigate to="/home"/>:<Login onLogin={()=>setLoggedIn(true)}/>}/>
            <Route element={loggedin?<Dashboard onLogout={()=>setLoggedIn(false)}/>:<Navigate to="/" />}>
                <Route path="home" element={<Home/>}/>
                <Route path="about" element={<About/>}/>
                <Route path="contact" element={<Contact/>}/>
            </Route>
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );   
}
export default App
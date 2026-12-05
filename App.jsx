import {useState} from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Login from "./Login_page/login.jsx"
function App(){
    const [loggedin,setLoggedIn]=useState(false)
    return (
        <div>
            {loggedin?(
                <div className='container mt-5 text-center'>
                    <h1 className='text-success'>Welcome to my dashboard</h1>
                </div>
            ):(
                <Login onLogin={()=>setLoggedIn(true)}/>
            )}
        </div>
       
    );   
}
export default App

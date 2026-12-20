import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
function Login({onLogin}){
    const [username,setUserName] = useState("")
    const [password,setPassword] = useState("")
    const [error,seterror] = useState("")
    const navigate = useNavigate();
    const handlelogin = (e) => {
        e.preventDefault();
        if(username=="kanish" && password=="kanish@17"){
            onLogin();
            navigate('/home');
        }
        else{
            seterror("Invalid details");
        }
    };
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4">Login</h2>
                            <form onSubmit={handlelogin}>
                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Username"
                                        value={username}
                                        onChange={(e)=>setUserName(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter Password"
                                        value={password}
                                        onChange={(e)=>setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-primary w-100">Login</button>
                                <p className='text-danger text-center mt-3'>{error}</p>
                            </form>                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Login
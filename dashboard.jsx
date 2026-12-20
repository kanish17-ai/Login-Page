import {Link,Outlet,useNavigate} from 'react-router-dom';
function Dashboard({onLogout}) {
    const navigate = useNavigate();
    const handleLogout = () => {onLogout(); navigate('/');};
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand" to="/home">My Portfolio</Link>
                    <ul className="navbar-nav ms-auto flex-row align-items-center gap-3">
                        <li className="nav-item">
                            <Link className="nav-link" to="/home">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/contact">Contact</Link>
                        </li>
                        <li className="nav-item">
                            <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
                        </li>
                    </ul>
                </div>
            </nav>
            <Outlet />
        </div>
    );
}
export default Dashboard
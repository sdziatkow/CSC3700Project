import {NavLink, useNavigate} from "react-router-dom";

/** Bootstrap NavBar with NavLinks for React Routing. */
function NavBar() {
    const navigate = useNavigate();
    const isLoggedIn = !!localStorage.getItem('accessToken');
    function handleLogout() {
        localStorage.removeItem('accessToken');
        navigate('/login');
    }
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom border-dark">
            <a className="navbar-brand fw-bold text-info-emphasis">Aurora CS Course Scheduler</a>
            <div className="navbar-collapse">
                <ul className="navbar-nav mr-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/" end> Home </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/about"> About </NavLink>
                    </li>
                    <li className="nav-item">
                        {isLoggedIn ?
                            <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                            :
                            <NavLink className="nav-link" to="/login"> Login </NavLink>
                        }
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/register"> Register </NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default NavBar;
import {useState} from "react";
import {useNavigate} from "react-router-dom";

function LoginPage() {
    const AUTH_URL = import.meta.env.VITE_API_AUTH_URL;
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        const res  = await fetch(`${AUTH_URL}/login`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ userName, password })
        });
        const data = await res.json();
        if (!res.ok) {
            setError(data.error || 'Login failed');
            return;
        }
        localStorage.setItem('accessToken', data.accessToken);
        navigate('/');
    }

    return (
        <div className="container-lg border border-3 border-primary rounded w-50 mx-auto p-3">
            {error && <div className='alert alert-danger'>{error}</div>}
            <form onSubmit={handleSubmit}>
                <h2 className="border-bottom border-bottom-3 border-primary pb-2">
                    Login - Existing Account
                </h2>
                <div className="form-group mb-3">
                    <label className="form-label">Username</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Username"
                        required
                        value={userName}
                        onChange={(e) => setUserName(String(e.target.value))}
                    />
                </div>
                <div className="form-group mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Enter Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(String(e.target.value))}
                    />
                </div>
                <button
                    type="submit"
                    className="btn btn-primary"
                >
                    Login
                </button>
            </form>
        </div>
    )
}

export default LoginPage;
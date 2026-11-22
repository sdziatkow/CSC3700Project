import {useState} from "react";
import {useNavigate} from "react-router-dom";

function LoginPage() {
    const AUTH_URL = import.meta.env.VITE_AUTH_URL;
    const navigate = useNavigate();
    const [userName, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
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
        navigate('/')
    }

    return (
        <div>

        </div>
    )
}
export default LoginPage;
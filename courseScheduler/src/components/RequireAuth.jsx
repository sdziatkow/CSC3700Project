import { Navigate } from 'react-router-dom'

function RequireAuth({ children }) {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        return (
            // replace - Without it - back button takes user back to the protected page (loop).
            // replace - With it - back button takes user back to wherever they were before the protected page.
            <Navigate to='/login' replace/>
        );
    }
    return (
        children
    );
}

export default RequireAuth;

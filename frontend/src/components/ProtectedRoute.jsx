import {Navigate} from "react-router-dom";

function ProtectedRoute({children}) {
    const token = localStorage.getItem('token');

    // can only navigate to the route if there is a token (if logged in)
    // else redirected to login page
    if(!token) {
        return <Navigate to='/login' replace/>
    }

    return children;
}

export default ProtectedRoute
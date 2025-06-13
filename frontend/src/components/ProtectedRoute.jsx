import {Navigate, useLocation} from "react-router-dom";

function ProtectedRoute({children}) {
    const location = useLocation();
    const token = localStorage.getItem('token');
    // can only navigate to the route if there is a token (if logged in)
    // else redirected to login page
    if(!token) {
        return <Navigate to='/login' state={{from: location}} replace/>
    }

    return children;
}

export default ProtectedRoute
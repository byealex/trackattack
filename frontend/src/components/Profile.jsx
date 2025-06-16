import {useEffect, useState} from "react";
import * as apiService from "../services/apiService.js";
import {Link, useNavigate} from "react-router-dom";
import {formatDistanceToNow} from "date-fns";

function Profile() {
    // const { id } = useParams();
    const [user, setUser] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchUser = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getProfile(token);
            console.log('Fetched user by id:', data);
            setUser(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login'); // or navigate to homepage
    };

    useEffect(() => {
        fetchUser();
        // if(localStorage.getItem('token')){
        //     fetchUser();
        // } else {
        //     navigate('/login');
        // }
    }, []);

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <div>
            <h1>Profile</h1>
            <button onClick={handleLogout}>Logout</button>
            <Link to={`/users/${user.id}/edit`}>Edit</Link>
                <div key={user.id}>
                    <p>{user.username}</p>
                    <p>{user.email}</p>
                </div>
                <table>
                    <thead>
                    <tr>
                        <th>Posted</th>
                        <th>Track Name</th>
                        <th>Time</th>
                        <th>Game</th>
                        <th>Type</th>
                        <th>Car</th>
                    </tr>
                    </thead>
                    <tbody>
                    {user.laps?.map(lap => (
                        <tr key={lap.id}>
                            <td>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</td>
                            <td>{lap.track_name}</td>
                            <td>{lap.lap_time}</td>
                            <td>{lap.game_name}</td>
                            <td>{lap.type}</td>
                            <td>{lap.car}</td>
                            <td>{lap.verified ? 'verified' : 'not verified'}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
        </div>
    )
}

export default Profile
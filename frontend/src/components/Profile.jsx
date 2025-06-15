import {useEffect, useState} from "react";
import * as apiService from "../services/apiService.js";
import {useNavigate} from "react-router-dom";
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
                <div key={user.id}>
                    <p>{user.username}</p>
                    <p>{user.email}</p>
                </div>
            <div>
                {user.laps?.map(lap => (
                    <div key={lap.id}>
                        <p key={lap.id}>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</p>
                        <p>{lap.track_name}</p>
                        <p>{lap.track_name}</p>
                        <p>{lap.lap_time}</p>
                        <p>{lap.game_name}</p>
                        <p>{lap.type}</p>
                        <p>{lap.car}</p>
                        <p>{lap.verified ? 'verified' : 'not verified'}</p>
                    </div>
                ))}
            </div>
            <button onClick={handleLogout}>Logout</button>
        </div>
    )
}

export default Profile
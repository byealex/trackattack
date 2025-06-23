import {useEffect, useState} from "react";
import * as apiService from "../services/apiService.js";
import {Link, useNavigate} from "react-router-dom";
import {formatDistanceToNow} from "date-fns";
import './Profile.css'

// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

function Profile() {
    const [user, setUser] = useState('');
    const [showAllLaps, setShowAllLaps] = useState(false);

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
    }, []);

    const visibleLaps = showAllLaps ? user.laps : user.laps?.slice(0, 5);

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <div className='content'>
            <h1>Profile</h1>
            <div className="push-button-right-container">
                <Link className="edit" to={`/users/${user.id}/edit`}>Edit</Link>
            </div>

            <div className='profile-container' key={user.id}>
                <img className="profile-user-pic" src={ user.profile_image_url ? `${backendUrl}${user.profile_image_url}` : '/default-avatar.png'} alt="User avater" />
                <div>
                    <h1>{user.username}</h1>
                    <p>{user.email}</p>
                </div>
            </div>

            <h2>Recent Submissions</h2>
            <table className="recent-submissions">
                <colgroup><col /><col /><col /><col /><col /><col /><col style={{ width: "160px" }} /></colgroup>
                <thead>
                <tr>
                    <th>Posted</th>
                    <th>Track Name</th>
                    <th>Time</th>
                    <th>Game</th>
                    <th>Type</th>
                    <th>Car</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {visibleLaps?.map((lap) => (
                    <tr
                        key={lap.id}
                        onClick={() => navigate(`/laps/${lap.id}`)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                navigate(`/laps/${lap.id}`);
                            }
                        }}
                        tabIndex={0} // optional: allows keyboard navigation
                    >
                        <td>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</td>
                        <td>{lap.track_name}</td>
                        <td>{lap.lap_time}</td>
                        <td>{lap.game_name}</td>
                        <td>{lap.type}</td>
                        <td>{lap.car}</td>
                        <td>
                            {lap.verified ? (
                                <div className="verified" aria-label="Verified lap">
                                    Verified
                                    <img src="/verified.svg" alt="" aria-hidden="true" />
                                </div>
                            ) : (
                                <span className="unverified">Not verified</span>
                            )}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            {user.laps?.length > 5 && (
                <div className='show-more-container'>
                    <button className='show-more' onClick={() => setShowAllLaps(prev => !prev)}>
                        {showAllLaps ? 'Show less' : 'Show more'}
                        <img
                            src={`../../public/${showAllLaps ? 'show_more_arrow_up' : 'show_more_arrow_down'}.svg`}
                            alt=""
                        />
                    </button>
                </div>
            )}
            <div className="push-button-center-container">
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    )
}

export default Profile
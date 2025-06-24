import {useEffect, useState} from "react";
import * as apiService from "../services/apiService.js";
import {Link, useNavigate} from "react-router-dom";
import {formatDistanceToNow} from "date-fns";
import '../styles/Profile.css'

// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

function Profile() {
    const [user, setUser] = useState('');

    // Controls whether to show all laps or just the latest 5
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
            // console.log('Fetched user by id:', data);
            setUser(data);
        } catch (error) {
            setError(error.message);

            // Redirect to home if unauthorized
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    useEffect(() => {
        fetchUser();
    }, []);

    // Control how many laps to display
    const visibleLaps = showAllLaps ? user.laps : user.laps?.slice(0, 5);

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <div className='content'>
            <h1>Profile</h1>

            {/* User card: avatar, username, email, and edit link */}
            <div className='profile-container' key={user.id}>
                <img className="profile-user-pic" src={ user.profile_image_url ? `${backendUrl}${user.profile_image_url}` : '/default-avatar.png'} alt="User avatar" />
                <div>
                    <h1>{user.username}</h1>
                    <p>{user.email}</p>
                    <Link className="edit" to={`/users/${user.id}/edit`}>Edit</Link>
                </div>
            </div>

            {/* Table of recent lap submissions */}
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
                {/* Render each lap as a clickable row */}
                {visibleLaps?.map((lap) => (
                    <tr
                        key={lap.id}
                        onClick={() => navigate(`/laps/${lap.id}`)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                navigate(`/laps/${lap.id}`);
                            }
                        }}
                        tabIndex={0} // Enables keyboard accessibility
                    >
                        <td>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</td>
                        <td>{lap.track_name}</td>
                        <td>{lap.lap_time}</td>
                        <td>{lap.game_name}</td>
                        <td>{lap.type}</td>
                        <td>{lap.car}</td>
                        <td>
                            {/* Display verification status with badge */}
                            {lap.verified ? (
                                <div className="verified">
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

            {/* Toggle for showing more or fewer laps */}
            {user.laps?.length > 5 && (
                <div className='show-more-container'>
                    <button className='show-more' onClick={() => setShowAllLaps(prev => !prev)}>
                        {showAllLaps ? 'Show less' : 'Show more'}
                        <img
                            src={`/${showAllLaps ? 'show_more_arrow_up' : 'show_more_arrow_down'}.svg`}
                            alt=""
                            aria-hidden="true"
                        />
                    </button>
                </div>
            )}

            {/* Logout button */}
            <div className="push-button-center-container">
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    )
}

export default Profile
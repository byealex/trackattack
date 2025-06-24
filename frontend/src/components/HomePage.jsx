import '../App.css'
import '../styles/layout.css';
import '../styles/HomePage.css';
import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import * as apiService from "../services/apiService.js";
import {formatDistanceToNow} from "date-fns";
import ReactPlayer from "react-player";

// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

function HomePage() {
    const [data, setData] = useState([]);
    const [tracks, setTracks] = useState([]);
    const [showAllLaps, setShowAllLaps] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const fetchData = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await apiService.getHomeFeed();
            setData(data);
            const tracks = await apiService.getTracks();
            setTracks(tracks);
            console.log(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [])

    // only show the 5 most recent laps as default
    // if user presses 'show more' -> showAllLaps turns true -> show all recentLaps
    const visibleLaps = showAllLaps ? data.recentLaps : data.recentLaps?.slice(0,5);

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    const featuredLap = data.leaderBoardLaps?.[0];

    return (
        <div className="content" id="home-div">
            <div id="hero-section">
                <img id="f1-hero-img" src="/f1-hero.png" alt="" aria-hidden="true"/>
                <h1>Push your limits. Share your best laps. Join the race.</h1>
                <Link id='hero-btn-post-lap' to='/laps/newLap'>Post your lap</Link>
            </div>

            {/*featured cards*/}
            <div id="feature-row">
                <div id="featured-track">
                    <h2>Featured Track</h2>
                    <div className="featured-card">
                        <img src={`${backendUrl}${tracks[8]?.layout_url}`} alt={`Layout of ${tracks[8]?.name}`}/>
                        <p>{tracks[8]?.name}</p>
                    </div>
                </div>
                <div>
                    <h2>Featured Driver/Lap</h2>
                    {featuredLap && (
                        <div className="featured-card" id='featured-lap'>
                            {featuredLap.media_url && (
                                <div id="media-section-home">
                                    <ReactPlayer
                                        url={featuredLap.media_url}
                                        width="420px"
                                        height="240px"
                                        controls
                                        playing={false}
                                        onPlay={() => console.log("Video started!")}
                                        onError={(e) => console.error("Error loading video", e)}
                                    />
                                </div>)
                            }
                            <div>
                                <p className='highlight'>{featuredLap.lap_time}</p>
                                <p>{featuredLap.username}</p>
                                <p>{featuredLap.type}</p>
                                <p>{featuredLap.game_name}</p>
                                <p>{featuredLap.track_name}</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div>
                <h2>Recent Submissions</h2>
                <table className="recent-submissions">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Track Name</th>
                            <th>Time</th>
                            <th>Game</th>
                            <th>Type</th>
                            <th>Posted</th>
                        </tr>
                    </thead>
                    <tbody>
                    {/* Render each visible lap as a clickable row */}
                        {/* Uses optional chaining (the ? after visibleLaps) in case visibleLaps is still undefined during the initial render.*/}
                        {/* This can happen because the component renders before the data is fetched from the server.*/}
                        {visibleLaps?.map(lap => (
                        <tr
                            onClick={() => navigate(`/laps/${lap.id}`)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    navigate(`/laps/${lap.id}`);
                                }
                            }}
                            tabIndex={0}
                            key={lap.id}
                        >
                            <td>{lap.username}</td>
                            <td>{lap.track_name}</td>
                            <td>{lap.lap_time}</td>
                            <td>{lap.game_name}</td>
                            <td>{lap.type}</td>
                            {/* Shows how long ago the lap was posted (e.g., "3 hours ago") */}
                            {/* The addSuffix option adds context like "ago" or "in" to the time string. */}
                            <td>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
                {/* Show/hide toggle for more laps, only if there are more than 5 */}
                { data.recentLaps?.length > 5 && (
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
            </div>
        </div>
    );
}

export default HomePage;
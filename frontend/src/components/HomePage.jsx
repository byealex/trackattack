import './style.css';
import './HomePage.css';
import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import * as apiService from "../services/apiService.js";
import {formatDistanceToNow} from "date-fns";

function HomePage() {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchData = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await apiService.getHomeFeed();
            setData(data);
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


    // triggers every time the id changes
    // useEffect(() => {
    // }, []);

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div id="home-div">
            <div id="hero-section">
                <img id="f1-hero-img" src="/f1-hero.png" alt="generic black and yellow f1 car"/>
                <h1>Push your limits. Share your best laps. Join the race.</h1>
                <Link id='hero-btn-post-lap' to='/laps/newLap'>Post your lap</Link>
            </div>

            <div>
                <div>Featured Track</div>
                <div>Featured Driver/Lap</div>
            </div>

            <div>
                <h2>Recent Submissions</h2>
                {data.map(lap => (
                    <div key={lap.id}>
                        <p>{lap.track_name}</p>
                        <p>{lap.game_name}</p>
                        <p>{lap.username}</p>
                        <p>{lap.type}</p>
                        <p>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default HomePage;
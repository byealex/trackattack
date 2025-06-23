import {useEffect, useState} from "react";
import {Link, useNavigate, useParams} from "react-router-dom";
import * as apiService from "../services/apiService.js";
import './TrackDetail.css'
import '../App.css'
import {LAP_TYPES} from "../constants/lapTypes.js";
import {formatDistanceToNow} from "date-fns";

// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

function TrackDetail () {
    const { id } = useParams();
    const [track, setTrack] = useState({});
    const [games, setGames] = useState([]);
    const [gameFilter, setGameFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState('');

    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()

    const fetchTrack = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getTrack(token, id);
            console.trace("TrackDetail is mounting");
            console.log(data)
            setTrack(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/tracks');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const fetchGames = async () => {
        setIsLoading(true);
        setError('');

        try {
            const data = await apiService.getGames();
            console.log(data)
            setGames(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/tracks');
            }
        } finally {
            setIsLoading(false);
        }
    }

    // const handleClick = async (lapId) => {
    //     setIsLoading(true);
    //     setError('');
    //
    //     try {
    //         navigate(`/laps/${lapId}`)
    //     } catch (error) {
    //         setError(error.message);
    //         if(error.status === 401 || error.status === 403) {
    //             navigate('/tracks');
    //         }
    //     } finally {
    //         setIsLoading(false);
    //     }
    // }

    useEffect(() => {
        fetchTrack();
        fetchGames();
    }, []);

    const filteredLeaderboardLaps = track.leaderboard?.filter(lap => {
        const matchesGame = !gameFilter || lap.game_name === gameFilter;
        const matchesType = !typeFilter || lap.type === typeFilter;
        return matchesGame && matchesType;
    })

    const filteredRecentLaps = track.recentLaps?.filter(lap => {
        const matchesGame = !gameFilter || lap.game_name === gameFilter;
        const matchesType = !typeFilter || lap.type === typeFilter;
        return matchesGame && matchesType;
    })

    // let rank=1;

    if(isLoading) return <div>Loading track...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <>
            <div className='content track-details-grid'>
                <div className="grid-back-button">
                    <button id='return-btn' onClick={() => navigate(-1)}>
                        <img id="return-arrow" src="/back_arrow.svg" alt=""/>
                    </button>
                </div>

                {/*top row*/}
                    {/*left half*/}
                <div className="grid-track-info">
                    <h1 id="track-detail-title">{track.name}</h1>
                    <div id="track-stats">
                        <img className="flag" src={`${backendUrl}${track.flag_url}`} alt="country flag"/>
                        <p>{track.location}</p>
                        <p>{track.length_km} km long</p>
                        <p>{track.track_type}</p>
                        <p>{track.turns} turns</p>
                    </div>
                    <div className="game-availibility">
                        <p>Available in:</p>
                        {/*track.games? because by the time the games are attached to the track,
                        react has already rendered the page. Since .map crashes if undefined,
                        we 'wait' for the games with ?. Until the games are attached/defined, .map won't run
                        and therefore not crash. The waiting usually takes only a few ms, but that's enough
                        for react to render the page faster and crash*/}
                        {track.games?.map(game => (
                            <div key={game.id}>
                                {/*<p>{game.name}</p>*/}
                                <img className="game-cover" src={`${backendUrl}${game.cover_url}`} alt=""/>
                            </div>
                        ))}
                    </div>
                    <div className="filter">
                        <select
                            id="gameFilter"
                            value={gameFilter}
                            onChange={(e) => setGameFilter(e.target.value)}
                        >
                            <option value="">All Games</option>
                            {games.map(game => (
                                <option key={game.id} value={game.name}>{game.name}</option>
                            ))}
                        </select>
                        <select
                            id="typeFilter"
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                        >
                            <option value="">All Types</option>
                            {LAP_TYPES.map(type => (
                                <option key={type.value} value={type.value}>{type.value}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid-track-layout">
                    <img className="track-layout" src={`${backendUrl}${track.layout_url}`} alt="layout of the track"/>
                </div>

                <div className='grid-leaderboard'>
                    <h2>Leaderboard</h2>
                    <div className="leaderboard">
                        {filteredLeaderboardLaps?.map((lap) => (
                            <div
                                className="leaderboard-row"
                                tabIndex={0}
                                onClick={() => navigate(`/laps/${lap.id}`)}
                                onKeyDown={(e) => {
                                    if(e.key === 'Enter')
                                        navigate(`/laps/${lap.id}`)
                                }}
                                key={lap.id}
                            >
                                <div className="username">{lap.username}</div>
                                <div className="lap-time">
                                    {lap.verified === 1 && (
                                        <img src="/verified.svg" alt="Verified" />
                                    )}
                                    <span className="highlight">{lap.lap_time}</span>
                                </div>
                                <div className="game">{lap.game_name}</div>
                                <div className="lap-type">{lap.type}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid-recent-laps">
                    <h2>Recent Submissions</h2>
                    <table className="recent-submissions">
                        <thead>
                        <tr>
                            <th>User</th>
                            <th>Time</th>
                            <th>Game</th>
                            <th>Type</th>
                            <th>Posted</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredRecentLaps?.map(lap => (
                            <tr
                                tabIndex={0}
                                onClick={() => navigate(`/laps/${lap.id}`)}
                                onKeyDown={(e) => {
                                    if(e.key === 'Enter')
                                        navigate(`/laps/${lap.id}`)
                                }}
                                key={lap.id}
                            >
                                <td>{lap.username}</td>
                                <td>{lap.lap_time}</td>
                                <td>{lap.game_name}</td>
                                <td>{lap.type}</td>
                                <td>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</td>
                                <td>
                                    {lap.verified ? (
                                        <div className="verified" aria-label="Verified lap">
                                            Verified
                                            <img src="/verified.svg" alt="" aria-hidden="true" />
                                        </div>
                                    ) : (
                                        <span className="unverified">Not verified</span>
                                    )}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default TrackDetail
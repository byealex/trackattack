import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import * as apiService from "../services/apiService.js";
import './TrackDetail.css'
import '../App.css'
import {LAP_TYPES} from "../constants/lapTypes.js";
import {formatDistanceToNow} from "date-fns";

const apiUrl = import.meta.env.VITE_API_URL;

function TrackDetail () {
    const { id } = useParams();
    const [track, setTrack] = useState({});
    // const [recentLaps, setRecentLaps] = useState([]);
    // const [Leaderboard, setLeaderboard] = useState([]);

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

    const handleClick = async (lapId) => {
        setIsLoading(true);
        setError('');

        try {
            navigate(`/laps/${lapId}`)
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/tracks');
            }
        } finally {
            setIsLoading(false);
        }
    }

    // const fetchRecentLaps = async () => {
    //     setIsLoading(true);
    //     setError('');
    //
    //     try {
    //         const token = localStorage.getItem('token');
    //         const data = await apiService.getRecentlaps(token, id, 3);
    //         console.log(data)
    //         setRecentLaps(data);
    //     } catch (error) {
    //         setError(error.message);
    //         if(error.status === 401 || error.status === 403) {
    //             navigate('/tracks');
    //         }
    //     } finally {
    //         setIsLoading(false);
    //     }
    // }
    //
    // const fetchLeaderboard = async () => {
    //     setIsLoading(true);
    //     setError('');
    //
    //     try {
    //         const token = localStorage.getItem('token');
    //         const data = await apiService.getLeaderboard(token, id, 3);
    //         console.log(data)
    //         setLeaderboard(data);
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
        // fetchRecentLaps();
        // fetchLeaderboard();
    }, []);

    let rank=1;

    if(isLoading) return <div>Loading track...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <>
            <div>
                {/*top row*/}
                <div id="top-row">
                    {/*left half*/}
                    <div>
                        <h1 id="track-detail-title">{track.name}</h1>
                        <div id="track-stats">
                            <img className="flag" src={`${apiUrl}${track.flag_url}`} alt="country flag"/>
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
                                    <img className="game-cover" src={`${apiUrl}${game.cover_url}`} alt=""/>
                                </div>
                            ))}
                        </div>
                        <div className="filter">
                            <select
                                name="gameFilter"
                                id="gameFilter"
                                // value={track.name}
                                // onChange={(e) => setLapData(prev => ({...prev, track_id: parseInt(e.target.value)}))}
                                required
                            >
                                <option value="">All Games</option>
                                {track.games?.map(game => (
                                    <option key={game.id} value={game.id}>{game.name}</option>
                                ))}
                            </select>
                            <select
                                name="types"
                                id="types"
                                // value={lap.type}
                                // onChange={(e) => setLap(prev => ({...prev, type: e.target.value}))}
                            >
                                <option value="">All Types</option>
                                {LAP_TYPES.map(type => (
                                    <option key={type.value} value={type.value}>{type.value}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    {/*right half/track*/}
                    {/*<div>*/}
                    <img className="track-layout" src={`${apiUrl}${track.layout_url}`} alt="layout of the track"/>
                    {/*</div>*/}
                </div>

                {/*bottom row*/}
                <div id="bottom-row">
                    <div className="leaderboard">
                        <h2>Leaderboard</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>User</th>
                                    <th>Game</th>
                                    <th>Time</th>
                                    <th>Type</th>
                                    <th>Car</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                            {track.leaderboard?.map(lap => (
                                <tr onClick={() => handleClick(lap.id)} key={lap.id}>
                                    <td>{rank++}</td>
                                    <td>{lap.username}</td>
                                    <td>{lap.game_name}</td>
                                    <td>{lap.lap_time}</td>
                                    <td>{lap.type}</td>
                                    <td>{lap.verified? 'verified' : 'not verified'}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        {/*<h2>Leaderboard</h2>*/}
                        {/*{track.leaderboard?.map(lap => (*/}
                        {/*    <div key={lap.id}>*/}
                        {/*        <p>{rank++}</p>*/}
                        {/*        <p>{lap.username}</p>*/}
                        {/*        <p>{lap.game_name}</p>*/}
                        {/*        <p>{lap.lap_time}</p>*/}
                        {/*        <p>{lap.type}</p>*/}
                        {/*        <p>{lap.verified ? 'verified' : 'not verified'}</p>*/}
                        {/*    </div>*/}
                        {/*))}*/}
                    </div>
                    <div>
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
                            {track.recentLaps?.map(lap => (
                                <tr key={lap.id}>
                                    <td>{lap.username}</td>
                                    <td>{lap.lap_time}</td>
                                    <td>{lap.game}</td>
                                    <td>{lap.type}</td>
                                    <td>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</td>
                                    <td>{lap.verified ? 'verified' : 'not verified'}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                        {/*{track.recentLaps?.map(lap => (*/}
                        {/*    <div key={lap.id}>*/}
                        {/*        <p>{lap.username}</p>*/}
                        {/*        <p>{lap.lap_time}</p>*/}
                        {/*        <p>{lap.game}</p>*/}
                        {/*        <p>{lap.type}</p>*/}
                        {/*        <p key={lap.id}>{formatDistanceToNow(lap.created_at, { addSuffix: true })}</p>*/}
                        {/*        <p>{lap.verified ? 'verified' : 'not verified'}</p>*/}
                        {/*    </div>*/}
                        {/*))}*/}
                    </div>
                </div>
            </div>
        </>
    )
}

export default TrackDetail
import * as apiService from "../services/apiService.js";
import {replace, useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import { LAP_TYPES } from "../constants/lapTypes.js";
import {getLapDetails} from "../services/apiService.js";

function PostLapForm() {
    const { id } = useParams();
    const [lapData, setLapData] = useState({
        user_id: '',
        game_id: 1,
        track_id: 1,
        lap_time: '',
        type: '',
        car: '',
        setup_notes: '',
        media_url: '',
        verified: false
    });
    const [games, setGames] = useState([]);
    const [tracks, setTracks] = useState([]);
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()

    let isEdit = !!id;

    const getProfile = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getProfile(token);
            setLapData(prev => ({...prev, user_id: data.id}));
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    const getGames = async () => {
        setIsLoading(true);
        setError('');

        try {
            // const token = localStorage.getItem('token');
            const data = await apiService.getGames();
            setGames(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    const getTracks = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getTracks();
            setTracks(data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    const getLapDetails = async () => {
        try {
            const token = localStorage.getItem('token');
            const lapDetails = await apiService.getLapDetails(token, id);
            setLapData(lapDetails);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleLapPost = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            let postedLap;
            if(isEdit) {
                postedLap = await apiService.updateLap(token, lapData);
            } else {
                postedLap = await apiService.postLap(token, lapData);
            }
            navigate(`/laps/${postedLap.id}`, {replace: true});
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getProfile();
        getTracks();
        getGames();
        if(isEdit) {
            getLapDetails();
        }
    }, [])

    if(isLoading) return <div>Posting lap...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    // const games = [
    //     { id: 1, name: "F1 25" },
    //     { id: 2, name: "iRacing" },
    //     { id: 3, name: "Gran Turismo" },
    //     { id: 4, name: "Assetto Corsa" },
    // ];

    // const tracks = [
    //     { id: 1, name: "Monza" },
    //     { id: 3, name: "Monaco" },
    //     { id: 5, name: "Imola" },
    //     { id: 10, name: "Spa" },
    // ];

    return(
        <div>
            <h1>{isEdit ? 'Edit Form' : 'PostLapForm'}</h1>
            <div id='userForm-container'>
                <form id='userForm' onSubmit={handleLapPost}>
                    <div>
                        <select
                            name="games"
                            id="games"
                            value={lapData.game_id}
                            onChange={(e) => setLapData(prev => ({...prev, game_id: parseInt(e.target.value)}))}
                            required
                        >
                            {games.map(game => (
                                <option key={game.id} value={game.id}>{game.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <select
                            name="tracks"
                            id="tracks"
                            value={lapData.track_id}
                            onChange={(e) => setLapData(prev => ({...prev, track_id: parseInt(e.target.value)}))}
                            required
                        >
                            {tracks.map(track => (
                                <option key={track.id} value={track.id}>{track.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className='input-section'>
                        <label htmlFor="lapTime">Lap Time</label>
                        <input
                            id="lapTime"
                            type="text"
                            value={lapData.lap_time}
                            placeholder='mm:ss.fff'
                            onChange={(e) => setLapData(prev => ({...prev, lap_time: e.target.value}))}
                            required
                        />
                    </div>
                    <select
                        name="types"
                        id="types"
                        value={lapData.type}
                        onChange={(e) => setLapData(prev => ({...prev, type: e.target.value}))}
                        required
                    >
                        {LAP_TYPES.map(type => (
                            <option key={type.value} value={type.value}>{type.value}</option>
                        ))}
                    </select>
                    <div className='input-section'>
                        <label htmlFor="car">Car (optional)</label>
                        <input
                            id="car"
                            type="text"
                            // cant take null values, therefore must be converted to '' if null
                            value={lapData.car || ''}
                            placeholder='Car'
                            onChange={(e) => setLapData(prev => ({...prev, car: e.target.value}))}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="url">Url (optional)</label>
                        <input
                            id="url"
                            type="text"
                            value={lapData.media_url || ''}
                            placeholder='www.youtube/roadragerracing.com'
                            onChange={(e) => setLapData(prev => ({...prev, media_url: e.target.value}))}
                        />
                    </div>
                    {/*<div>*/}
                    {/*    <label htmlFor="custom-setup">Custom Setup</label>*/}
                    {/*    <button>Yes</button>*/}
                    {/*    <button>No</button>*/}
                    {/*</div>*/}
                    <div className='input-section'>
                        <label htmlFor="setupSpecs">Setup Specs (optional)</label>
                        <input
                            id="setupSpecs"
                            value={lapData.setup_notes || ''}
                            type="text"
                            placeholder='- Brake bias: 55%...'
                            onChange={(e) => setLapData(prev => ({...prev, setup_notes: e.target.value}))}
                        />
                    </div>
                    <button className='btn btn-primary' type='submit'>Post</button>
                </form>
            </div>
        </div>
    )
}

export default PostLapForm
import * as apiService from "../services/apiService.js";
import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import { LAP_TYPES } from "../constants/lapTypes.js";

import '../styles/PostLapForm.css'

// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

function PostLapForm() {
    const { id } = useParams();
    const [currentUser, setCurrentUser] = useState('')
    const [lapData, setLapData] = useState({
        user_id: '',
        game_id: 1,
        track_id: 1,
        lap_time: '',
        type: 'Hotlap',
        car: '',
        setup_type: 'default',
        setup_notes: '',
        media_url: ''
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
            setCurrentUser(data); // needed for redirecting if un-authorized user tries to edit
            setLapData(prev => ({...prev, user_id: data.id})); // needed for lap creating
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

    const handleLapSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // console.log('Submitting lapData:', lapData);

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

    const handleLapDelete = async () => {
        const confirmed = confirm('Are you sure you want to delete this lap?');
        if(!confirmed) return;

        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            await apiService.deleteLap(token, lapData);
            navigate('/');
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

        //load lap details into the form so it can be edited
        if(isEdit) {
            getLapDetails();
        }
    }, [])


    // After both currentUser and lapData are fetched, check if the logged-in user
    // is allowed to edit the lap. If not, redirect them to the lap detail page.

    // This extra protection is necessary in case someone manually navigates to
    // the edit page (e.g. by typing the URL), bypassing the UI-level checks.
    useEffect(() => {
        if (isEdit && currentUser && lapData?.user_id) {
            // If the logged-in user is not the owner of the lap, redirect them to the lap detail page
            if (lapData.user_id !== currentUser.id) {
                navigate(`/laps/${id}`);
            }
        }
    }, [isEdit, currentUser, lapData, id, navigate]);

    if(isLoading) return <div>Posting lap...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <div className='content'>
            <div id='userForm-container'>
                <form id='postForm' key={lapData.id} onSubmit={handleLapSubmit}>
                    <h1>{isEdit ? 'Edit Form' : 'Post a Lap'}</h1>
                    <div className="push-button-right-container">
                        {isEdit && <button className="delete-btn" type="button" onClick={handleLapDelete}>Delete</button>}
                    </div>
                    <div>
                        <p>Select Game</p>
                        <div id='games-row'>
                            {games.map(game => (
                                <button
                                    type="button" // if not specified, it till try to submit the form
                                    className={lapData.game_id === game.id ? 'game-select active' : 'game-select'}
                                    key={game.id}
                                    onClick={() => setLapData(prev => ({...prev, game_id: game.id}))}
                                >
                                    { lapData.game_id === game.id && (
                                        <img id='selected-check' src="/selected_check.svg" alt="" aria-hidden="true"/>
                                    )}
                                    <img className="game-select-cover" src={`${backendUrl}${game.cover_url}`} alt={`${game.name} cover`}/>
                                    <p>{game.name}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='input-row'>
                        <div className="input-section">
                            <label htmlFor="tracks">Select Track</label>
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
                            <label htmlFor="lapTime">Lap Time (hh:mm:ss.fff)</label>
                            <input
                                id="lapTime"
                                type="text"
                                value={lapData.lap_time}
                                placeholder='hh:mm:ss.fff'
                                onChange={(e) => setLapData(prev => ({...prev, lap_time: e.target.value}))}
                                required
                            />
                        </div>
                    </div>
                    <div className="input-row">
                        <div className="input-section">
                            <label htmlFor="types">Select Type</label>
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
                        </div>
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
                    <div className="input-row">
                        <div id='custom-setup-container'>
                            <label htmlFor="setup-options">Custom Setup</label>
                            <div className='btn-row'>
                                <button
                                    id='setup-options'
                                    type="button"
                                    className={lapData.setup_type === 'custom' ? 'active' : ''}
                                    onClick={() => setLapData(prev => ({...prev, setup_type: 'custom'}))}
                                >Yes</button>
                                <button
                                    type="button"
                                    className={lapData.setup_type === 'default' ? 'active' : ''}
                                    onClick={() => setLapData(prev => ({...prev, setup_type: 'default'}))}>No</button>
                            </div>
                        </div>
                        <div className='input-section'>
                            <label htmlFor="setupSpecs">Setup Specs (optional)</label>
                            <textarea
                                id="setupSpecs"
                                value={lapData.setup_notes || ''}
                                placeholder='- Brake bias: 55%...'
                                onChange={(e) => setLapData(prev => ({...prev, setup_notes: e.target.value}))}
                            />
                        </div>
                    </div>
                    <button id='post-btn' type='submit'>Post</button>
                </form>
            </div>
        </div>
    )
}

export default PostLapForm
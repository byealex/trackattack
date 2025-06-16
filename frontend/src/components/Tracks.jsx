// import {Link} from "react-router-dom";
// import './HomePage.css';
import './Tracks.css'

import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
const apiUrl = import.meta.env.VITE_API_URL;

function Tracks() {
    // const {id} = useParams();
    const [tracks, setTracks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchTrack = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getTracks();
            console.log('Fetched tracks:', data);
            setTracks(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleClick = async (trackId) => {
        setIsLoading(true);
        setError('');


        try {
            navigate(`/tracks/${trackId}`)
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/tracks');
            }
        } finally {
            setIsLoading(false);
        }
    }

    // triggers every time the id changes
    useEffect(() => {
        fetchTrack();
    }, []);

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div id='intro-container'>
            <h1>Track List</h1>
            <div className="tracks-overview">
                {tracks.map(track => (
                        <div onClick={() => handleClick(track.id)} key={track.id}>
                            <img className="track-layout" src={`${apiUrl}${track.layout_url}`} alt={track.name} width="100" />
                            <p>{track.name}</p>
                        </div>
                ))}
            </div>
            {/*<table>*/}
            {/*    <thead>*/}
            {/*    <tr>*/}
            {/*        <th>Track Name</th>*/}
            {/*        <th>Layout</th>*/}
            {/*    </tr>*/}
            {/*    </thead>*/}
            {/*    <tbody>*/}
            {/*    {tracks.map(track => (*/}
            {/*        <tr key={track.id}>*/}
            {/*            <td>{track.name}</td>*/}
            {/*            <td><img className="track-layout" src={`${apiUrl}${track.layout_url}`} alt={track.name} width="100" /></td>*/}
            {/*        </tr>*/}
            {/*    ))}*/}
            {/*    </tbody>*/}
            {/*</table>*/}
        </div>
    );
}

export default Tracks
// import {Link} from "react-router-dom";
// import './HomePage.css';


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

    // handler function that fetches the user depending on the id of the url
    const fetchUser = async () => {
        setIsLoading(true);
        setError('');

        try {
            // const token = localStorage.getItem('token');
            const data = await apiService.getTracks();
            console.log('Fetched user:', data);
            setTracks(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/users');
            }
        } finally {
            setIsLoading(false);
        }
    }

    // triggers every time the id changes
    useEffect(() => {
        fetchUser();
    }, []);

    if(isLoading) return <div>Loading users...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div id='intro-container'>
            <h1>Track List</h1>
            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Track Name</th>
                    <th>Layout</th>
                </tr>
                </thead>
                <tbody>
                {tracks.map(track => (
                    <tr key={track.id}>
                        <td>{track.id}</td>
                        <td>{track.name}</td>
                        <td><img src={`${apiUrl}${track.layout_url}`} alt={track.name} width="100" /></td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default Tracks
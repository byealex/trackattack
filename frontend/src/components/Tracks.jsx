// import {Link} from "react-router-dom";
// import './HomePage.css';
import './Tracks.css'

import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
import {LAP_TYPES} from "../constants/lapTypes.js";
const apiUrl = import.meta.env.VITE_API_URL;

function Tracks() {
    const [tracks, setTracks] = useState([]);
    const [filterText, setFilterText] = useState('');
    const [nameSort, setNameSort] = useState('');
    const [lengthSort, setLengthSort] = useState('');

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const fetchTrack = async () => {
        setIsLoading(true);
        setError('');

        try {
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

    // const handleClick = async (trackId) => {
    //     setIsLoading(true);
    //     setError('');
    //
    //
    //     try {
    //         navigate(`/tracks/${trackId}`)
    //     } catch (error) {
    //         setError(error.message);
    //         if(error.status === 401 || error.status === 403) {
    //             navigate('/tracks');
    //         }
    //     } finally {
    //         setIsLoading(false);
    //     }
    // }

    // triggers every time the id changes
    useEffect(() => {
        fetchTrack();
    }, []);

    const filteredTracks = [...tracks]
        .filter((track) =>
            track.name.toLowerCase().includes(filterText.toLowerCase())
        )
        .sort((a, b) => {
            if (nameSort === "asc") {
                return a.name.localeCompare(b.name);
            } else if (nameSort === "desc") {
                return b.name.localeCompare(a.name);
            }
            return 0;
        })
        .sort((a, b) => {
            if (lengthSort === "short") {
                return a.length_km - b.length_km;
            } else if (lengthSort === "long") {
                return b.length_km - a.length_km;
            }
            return 0;
        });


    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div className="content">
            <h1>Track List</h1>

            <div className="filter-row">
                <div className="filter">
                    <div className="dropdown">
                        <label htmlFor="nameSort">Sort by Name</label>
                        <select
                            id="nameSort"
                            value={nameSort}
                            onChange={(e) => setNameSort(e.target.value)}
                        >
                            <option value="">-- Choose --</option>
                            <option value="asc">A-Z</option>
                            <option value="desc">Z-A</option>
                        </select>
                    </div>

                    <div className="dropdown">
                        <label htmlFor="lengthSort">Sort by Length</label>
                        <select
                            id="lengthSort"
                            value={lengthSort}
                            onChange={(e) => setLengthSort(e.target.value)}
                        >
                            <option value="">-- Choose --</option>
                            <option value="short">Short-Long</option>
                            <option value="long">Long-Short</option>
                        </select>
                    </div>
                </div>

                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search tracks..."
                        value={filterText}
                        onChange={(e) => setFilterText(e.target.value)}
                        className="search-bar"
                    />
                </div>
            </div>

            <div className="tracks-overview">
                {filteredTracks.map(track => (
                        <button className='track-card' onClick={() => navigate(`/tracks/${track.id}`)} key={track.id}>
                            <img src={`${apiUrl.replace('/api', '')}${track.layout_url}`} alt={track.name} width="100" />
                            <p>{track.name}</p>
                        </button>
                ))}
            </div>
        </div>
    );
}

export default Tracks
import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
import '../styles/Tracks.css'

// const apiUrl = import.meta.env.VITE_API_URL;
const backendUrl = import.meta.env.VITE_API_URL.replace('/api', '');

function Tracks() {
    const [tracks, setTracks] = useState([]);

    // filters
    // search filter
    const [filterText, setFilterText] = useState('');
    // dropdown filters/sorting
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
            // console.log('Fetched tracks:', data);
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

    useEffect(() => {
        fetchTrack();
    }, []);

    // Filters and sorts the track list based on user input and selected sort options.
    // Sorting is applied in two stages: first by name, then by length.
    // Creates a copy of the tracks array to avoid mutating the original
    const filteredTracks = [...tracks]
        // Filters tracks based on user input (case-insensitive match on track name)
        .filter((track) =>
            track.name.toLowerCase().includes(filterText.toLowerCase())
        )
        // Sorts tracks by name if a nameSort option is selected ("asc" or "desc")
        .sort((a, b) => {
            if (nameSort === "asc") {
                return a.name.localeCompare(b.name);
            } else if (nameSort === "desc") {
                return b.name.localeCompare(a.name);
            }
            return 0; // No sorting if nameSort is not set
        })
        // Then sort tracks by length (in kilometers) if a lengthSort is selected
        .sort((a, b) => {
            if (lengthSort === "short") {
                return a.length_km - b.length_km;
            } else if (lengthSort === "long") {
                return b.length_km - a.length_km;
            }
            return 0; // No sorting if lengthSort is not set
        });

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return (
        <div className="content">
            <h1>Track List</h1>

            {/*the row of filters (dropdowns and search input) above the track cards*/}
            <div className="filter-row">
                {/*dropdowns*/}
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

                {/*search input*/}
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

            {/*displays the tracks as cards, based on applied filters*/}
            <div className="tracks-overview">
                {filteredTracks.map(track => (
                    <button className='track-card' onClick={() => navigate(`/tracks/${track.id}`)} key={track.id}>
                        <img src={`${backendUrl}${track.layout_url}`} alt={`Layout of the track ${track.name}`} />
                        <p>{track.name}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Tracks
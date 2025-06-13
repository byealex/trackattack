import * as apiService from "../services/apiService.js";
import {useNavigate} from "react-router-dom";
import {useState} from "react";

function PostLapForm() {
    // const [lapData, setLapData] = useState({});
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate()


    async function handleLapPost() {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            await apiService.postLap(token);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    if(isLoading) return <div>Loading tracks...</div>;

    if(error) return <div style={{color: 'red'}}>{error}</div>

    return(
        <div>
            <h1>PostLapForm</h1>
            <div id='userForm-container'>
                {/* form for creating or editing user, depending on isEdit */}
                <form id='userForm' onSubmit={handleLapPost}>
                    <div className='input-section'>
                        <label htmlFor="name">Select track</label>
                        <input
                            type="text"
                            // value={user.name}
                            placeholder='Track'
                            // onChange={(e) => {setUser({...user, name: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="surname">Lap Time</label>
                        <input
                            type="text"
                            // value={user.surname}
                            placeholder='mm:ss.fff'
                            // onChange={(e) => {setUser({...user, surname: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="email">Lap Type</label>
                        <input
                            type="text"
                            // value={user.email}
                            placeholder='Hotlap'
                            // onChange={(e) => {setUser({...user, email: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="hero">Car</label>
                        <input
                            type="text"
                            // value={user.hero}
                            placeholder='Car'
                            // onChange={(e) => {setUser({...user, hero: e.target.value})}}
                        />
                    </div>
                    <div className='input-section'>
                        <label htmlFor="info">Url</label>
                        <input
                            type="text"
                            // value={user.info}
                            placeholder='www.youtube/roadragerracing.com'
                            // onChange={(e) => {setUser({...user, info: e.target.value})}}
                        />
                    </div>
                    <div>
                        <label htmlFor="custom-setup">Custom Setup</label>
                        <button>Yes</button>
                        <button>No</button>
                    </div>
                    <div className='input-section'>
                        <label htmlFor="password">Setup Specs</label>
                        <input
                            type="text"
                            // value={user.password}
                            placeholder='- Brake bias: 55%...'
                            // onChange={(e) => {setUser({...user, password: e.target.value})}}
                        />
                    </div>
                    <button className='btn btn-primary' type='submit'>Post</button>
                </form>
            </div>
        </div>
    )
}

export default PostLapForm
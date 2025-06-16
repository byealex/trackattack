import {useEffect, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
// import './LoginPage.css'

function ProfileEditForm() {
    const [user, setUser] = useState({
        username: '',
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState('');

    const navigate = useNavigate();

    const fetchUser = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.getProfile(token);
            console.log('Fetched user by id:', data);
            setUser(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleEdit = async () => {
        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            const data = await apiService.editProfile(token, user.id, user);
            setUser(data);
        } catch (error) {
            setError(error.message);
            if(error.status === 401 || error.status === 403) {
                navigate('/');
            }
        } finally {
            setIsLoading(false);
        }
    }

    const handleDelete = async () => {
        const confirmed = confirm('Are you sure you want to delete your profile?');
        if(!confirmed) return;

        setIsLoading(true);
        setError('');

        try {
            const token = localStorage.getItem('token');
            console.log('Trying to delete this user: ', user.id)
            await apiService.deleteProfile(token, user.id);
            alert('Profile successfully deleted')
            localStorage.removeItem(token);
            navigate('/');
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
        fetchUser()
    }, [])

    return(
        <div id='login'>
            <h2>Register</h2>

            {error && <p style={{color: 'red'}}>{error}</p>}

            <form id='login-form' onSubmit={handleEdit}>
                <div className='input-section'>
                    <label htmlFor='username'>Username: </label>
                    <input
                        type='text'
                        id='username'
                        value={user.username}
                        onChange={(event) => setUser(prev => ({...prev, username: event.target.value}))}
                        required
                    />
                </div>
                <div className='input-section'>
                    <label htmlFor='username'>Email: </label>
                    <input
                        type='text'
                        id='email'
                        value={user.email}
                        onChange={(event) => setUser(prev => ({...prev, email: event.target.value}))}
                        required
                    />
                </div>
                <div className='input-section'>
                    <label htmlFor='password'>Password: </label>
                    <input
                        type='password'
                        id='password'
                        onChange={(event) => setUser(prev => ({...prev, password: event.target.value}))}
                        required
                    />
                </div>
                <button className='btn btn-primary' type='submit'>Save</button>
                <button onClick={handleDelete} type='button'>Delete Profile</button>
            </form>
        </div>
    )
}

export default ProfileEditForm

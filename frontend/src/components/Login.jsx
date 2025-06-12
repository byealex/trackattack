import {useState} from "react";
import {useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
// import './LoginPage.css'

function LoginPage() {
    // default credentials for testing/demo purposes
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    // handles login submission by calling the API and navigating to users if successful
    const handleLogin = async(event) => {
        event.preventDefault();
        setError('');

        try {
            await apiService.login(username, password);
            navigate('/');
        } catch (error) {
            setError(error.message);
            console.error('Login error message: ', error.message);
        }
    }

    return(
        <div id='login'>
            <h2>Login</h2>

            {error && <p style={{color: 'red'}}>{error}</p>}

            <form id='login-form' onSubmit={handleLogin}>
                <div className='input-section'>
                    <label htmlFor='username'>Username: </label>
                    <input
                        type='text'
                        id='username'
                        value={username}
                        onChange={(event) => {setUsername(event.target.value)}}
                        required
                    />
                </div>
                <div className='input-section'>
                    <label htmlFor='password'>Password: </label>
                    <input
                        type='password'
                        id='password'
                        value={password}
                        onChange={(event) => {setPassword(event.target.value)}}
                        required
                    />
                </div>
                <button className='btn btn-primary' type='submit'>Login</button>
            </form>
        </div>
    )
}

export default LoginPage
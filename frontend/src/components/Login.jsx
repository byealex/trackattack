import {useState} from "react";
import {Link, useLocation, useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
import './Login.css'

function Login() {
    // default credentials for testing/demo purposes
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    // handles login submission by calling the API and navigating to users if successful
    const handleLogin = async(event) => {
        event.preventDefault();
        setError('');

        try {
            await apiService.login(username, password);
            navigate(from, { replace: true });
        } catch (error) {
            setError(error.message);
            console.error('Login error message: ', error.message);
        }
    }

    return(
        <div id='login'>
            <h1>Login</h1>

            {error && <p style={{color: 'red'}}>{error}</p>}

            <form className='content' id='login-form' onSubmit={handleLogin}>
                <div className="form-input-fields">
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
                </div>
                <p>Don't have an account? <Link className="cta" to={'/register'}>Register</Link></p>
                <button className='cta-long' type='submit'>Login</button>
            </form>
        </div>
    )
}

export default Login
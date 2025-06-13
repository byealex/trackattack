import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
// import './LoginPage.css'

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();
    // const location = useLocation();
    // const from = location.state?.from?.pathname || '/';

    // handles login submission by calling the API and navigating to users if successful
    const handleRegister = async(event) => {
        event.preventDefault();
        setError('');

        try {
            await apiService.register(username, email, password);
            navigate('/login');
        } catch (error) {
            setError(error.message);
            console.error('Login error message: ', error.message);
        }
    }

    return(
        <div id='login'>
            <h2>Register</h2>

            {error && <p style={{color: 'red'}}>{error}</p>}

            <form id='login-form' onSubmit={handleRegister}>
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
                    <label htmlFor='username'>Email: </label>
                    <input
                        type='text'
                        id='email'
                        value={email}
                        onChange={(event) => {setEmail(event.target.value)}}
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
                <p>Already registered? <Link to={'/login'}>Log in</Link></p>
                <button className='btn btn-primary' type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register
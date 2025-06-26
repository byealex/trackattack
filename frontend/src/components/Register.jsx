import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import * as apiService from '../services/apiService.js'
import '../styles/Register.css'

function Register() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleRegister = async(event) => {
        event.preventDefault();
        setError('');

        try {
            await apiService.register(username, email, password);

            // user then needs to log-in after creating an account to get a valid token
            navigate('/login');
        } catch (error) {
            setError(error.message);
            console.error('Login error message: ', error.message);
        }
    }

    return(
        <div className='content' id='register'>
            <h1>Register</h1>

            {error && <p style={{color: 'red'}}>{error}</p>}

            <form id='register-form' onSubmit={handleRegister}>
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
                        <label htmlFor='email'>Email: </label>
                        <input
                            type='email'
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
                </div>
                <p>Already registered? <Link className="cta" to={'/login'}>Log in</Link></p>
                <button className='cta-long' type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register
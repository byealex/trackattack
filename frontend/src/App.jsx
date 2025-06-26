import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Homepage from './components/HomePage.jsx';
import Tracks from './components/Tracks.jsx';
import PostLapForm from './components/PostLapForm.jsx';
import Profile from './components/Profile.jsx';
import LoginPage from "./components/Login.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LapDetail from "./components/LapDetail.jsx";
import Register from "./components/Register.jsx";
import TrackDetail from "./components/TrackDetail.jsx";
import ProfileEditForm from "./components/ProfileEditForm.jsx";

function App() {
    return (
        <Router>
            <nav>
                <div>
                    <Link to="/">
                        <img src="/ta-logo.png" alt="Logo"/>
                    </Link>
                </div>
                <div className="main-nav">
                    <Link to="/tracks">Tracks</Link>
                    <Link id="newPost" to="/laps/newLap">+ Post</Link>
                    <Link to={`/users/profile`}>Profile</Link>
                </div>
            </nav>

            <Routes>
                <Route path='/' element={<Homepage/>}/>
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/register' element={<Register/>}/>
                <Route path='/tracks' element={<Tracks/>}/>

                {/*protected paths*/}
                <Route path='/tracks/:id' element={
                    <ProtectedRoute>
                        <TrackDetail/>
                    </ProtectedRoute>
                }/>
                <Route path='/laps/newLap' element={
                    <ProtectedRoute>
                        <PostLapForm/>
                    </ProtectedRoute>
                }/>
                <Route path='/users/profile' element={
                    <ProtectedRoute>
                        <Profile/>
                    </ProtectedRoute>
                }/>
                <Route path='/laps/:id' element={
                    <ProtectedRoute>
                        <LapDetail/>
                    </ProtectedRoute>
                }/>
                <Route path='/laps/:id/edit' element={
                    <ProtectedRoute>
                        <PostLapForm/>
                    </ProtectedRoute>
                }/>
                <Route path='/users/:id/edit' element={
                    <ProtectedRoute>
                        <ProfileEditForm/>
                    </ProtectedRoute>
                }/>
            </Routes>

            <footer>
                <p>&copy; 2025</p>
            </footer>
        </Router>
    )
}

export default App

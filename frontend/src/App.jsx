import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Homepage from './components/HomePage.jsx';
import Tracks from './components/Tracks.jsx';

function App() {

    return (
        <Router>
            <nav>
                <div>
                    <a href="/">Logo</a>
                </div>
                <div className="main-nav">
                    <a href="/tracks">Tracks</a>
                    <a id="newPost" href="/laps/newLap">+ Post</a>
                    <a href="/users/1">Profile</a>
                </div>
            </nav>
            <Routes>
                <Route path='/' element={<Homepage/>}/>
                <Route path='/tracks' element={<Tracks/>}/>
            </Routes>
        </Router>
    )
}

export default App

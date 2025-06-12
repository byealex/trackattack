// import {Link} from "react-router-dom";
import './style.css';
import './HomePage.css';
import {Link} from "react-router-dom";


// import {useEffect, useState} from "react";
// import {useNavigate} from "react-router-dom";
// import * as apiService from '../services/apiService.js'
// const apiUrl = import.meta.env.VITE_API_URL;

function HomePage() {

    // triggers every time the id changes
    // useEffect(() => {
    // }, []);

    return (
        <div id="home-div">
            <div id="hero-section">
                <img id="f1-hero-img" src="/f1-hero-cropped.png" alt="generic black and yellow f1 car"/>
                <h1>Push your limits. Share your best laps. Join the race.</h1>
                <Link id='hero-btn-post-lap' to='/laps/newLap'>Post your lap</Link>
            </div>

            <div>
                <div>Featured Track</div>
                <div>Featured Driver/Lap</div>
            </div>
        </div>
    );
}

export default HomePage;
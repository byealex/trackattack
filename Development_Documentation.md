## 💻 Hosting Setup

Where and how did you host your app?   

The app was hosted on the Campus Cloud provided by FH St. Pölten.    
I run the app on two instances, one for backend and another one for frontend.

What tools/services did you use for you app?

* Campus Cloud for hosting the live app
* FileZilla to upload project files to the server
* MySQL database hosted at database.atp.fhstp.ac.at, managed via phpMyAdmin
* Vite (React frontend tooling)
* Node.js / Express backend
* Multer for handling image uploads
* Socket.IO for real-time commenting

How did you deploy the frontend and backend?

I deployed the frontend and backend on two separate Campus Cloud instances.   
The backend runs via node app.js, while the frontend runs using Vite’s dev server (npm run dev). Both parts were uploaded via FileZilla.

## 🏗️ Project Architecture

```
/backend
├── controllers/
├── models/
├── public/    # track layouts, flags, covers
├── routes/    
├── services/  # db, auth, socket.io
└── uploads/   # user-uploaded profile images

/frontend
├── public/
└── src/
    ├── components/
    ├── constants/   # lap types (Hotlap, Race and Qualifying)
    ├── services/    # apiServices
    └── styles/
```

## 👤 User Interaction Overview

### What problem does your solution solve? 

It's an application designed for sim racers who are trying to keep track (no pun intended) of their lap times on a certain track.
When you drive on many different tracks, with different cars, different setups etc., it's easy to forget about your previous lap times and are then left wondering if you have actually progressed. This app enables you to manually log your best lap times, upload a link to your video as proof and compare it with other lap times (your old lap times or lap times of other users).

### What is its main purpose?

Whether you want to post your lap times for future references, simply share it with others or analyze the laps driven by other drivers, is up to you; or do all 3!

### What features should I test?

Posting a lap is the heart of this application. Everything is built around this core feature, so it's a must-try. \
To do so, press on 'Post your lap' in the home page or '+ Post' in the navbar to enter the Post Lap Form. Choose any game, any tracks, enter any time using hh:mm:sss.fff format and for best experience, go to YouTube and search for a random hotlap video (or any other video, doesn't matter for testing purposes) and copy the link into the url input field. Any other field can be left out and are optional. Post the lap and you will be redirected to the Lap Detail page of your newly created/posted lap.

After that, go to a different track than what you have posted, in the Track Details Page, choose any lap from either the leaderboard or recent submissions and post a comment on it. You may also edit and delete that comment.

If you are up for a side-quest, go to the Profile page and change the profile picture.

### What is the main flow?

The main flow depends on your main use-case. Generally there are two main flows:

1. Post a lap time:
    
   Press on 'Post your lap' in the home page or '+ Post' in the navbar -> fill out the form -> post it -> done\
   You can find all your posted laps in your Profile page. 

2. View laps of other people:
   1. Select a lap from the recent submissions table in the Home page -> done
   2. Go to Tracks page -> select a track -> select a lap from the leaderboard or recent submissions table -> done
   3. Select a lap from within a Lap Detail page -> done

### Any design decisions you want to highlight?

- Lap posting as central feature; all other pages connect to it
- Filtering, profiles, and comments enhance user interaction
- Used video embedding via `react-player` for flexibility
- `socket.io` for real-time feedback without page refreshes
- Profile picture upload using `multer`
- Users can only edit or delete their own laps and profiles, enforced via backend ownership checks

### Any known issues or limitations?

#### Attention for lap time input 

Users have to be careful when filling out a lap time. There will most likely never be a lap that last 1h or longer, but the times have to start with hh, for example, 00:01:13.445. When entering the milliseconds, make sure you write a dot (.) after the seconds and not a colon (:).\
Examples:

❌ 01:23:456 -> no leading hours provided (**hh**:mm...) and a colon was used after the seconds (...23:456)

✅ 00:01:23.345 -> leading hours were provided (**00**:01...) and a dot was used between seconds and milliseconds (...23.456)

#### Limited amount of games

Currently, there are only 4 games supported:
1. F1 25
2. iRacing
3. Gran Turismo
4. Assetto Corsa

#### Limited amount of tracks

Currently, there are only 12 tracks available:
1. Autodromo Nazionale Monza 
2. Circuit de la Sarthe
3. Circuit de Monaco
4. Circuit of The Americas
5. Autodromo Enzo e Dino Ferrari (Imola)
6. Laguna Seca Raceway
7. Mount Panorama Circuit
8. Nordschleife
9. Road America
10. Spa-Francorchamps
11. Suzuka Circuit
12. Tsukuba Circuit

These tracks consist of a mix of all four games.\
Not all tracks are available, some tracks are available in multiple games, while others might only be available in one game.

#### Verified lap times/videos

Currently, there is no validation in place that checks whether the provided video link is actually a valid lap. Users could provide random video links and the lap would be shown as verified, as it only checks whether a link was provided or not.\
A possible solution could be to introduce user voting. Once enough upvotes, likes, confirmations or something similar are gathered, then and only then does the lap receive a verified-badge. 

## ♿ Accessibility (Optional)
I incorporated accessibility by applying the POUR principles into my app.

I ensured each image has an appropriate alt property, further enhanced by the addition of aria-labels.
  
I made sure that users can navigate the pages using only a keyboard.

I ensured good contrast between the background and the contents of the app.   
Furthermore, there are no large chunks of texts and simple terminology is applied.

I tested each page with lighthouse from the dev tools. Each page achieves a score of 100 in accessibility.
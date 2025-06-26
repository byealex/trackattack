# 🏎️ TrackAttack

TrackAttack is a racing lap tracker built for sim racing fans. It lets users post and compare lap times, comment on laps, and manage their personal records across various racing games and tracks. The app features real-time interactions, video submissions, and personal profiles — all packaged in a clean and responsive interface.

---

## 🚀 Features

- 🕒 Post your own lap times (with video proof)
- 👤 View and manage your personal lap history
- 📈 Leaderboards and recent submissions per track
- 💬 Real-time comments via WebSockets
- 🔍 Filter laps by game, track, or type
- 📁 Profile picture uploads
- 🔒 Token-based authentication and protected routes

---

## 🧱 Tech Stack

| Layer    | Tech                                    |
|----------|-----------------------------------------|
| Frontend | React (Vite), React Router, CSS         |
| Backend  | Node.js, Express, WebSocket (socket.io) |
| Database | MySQL                                   |
| Hosting  | Campus Cloud + FileZilla                |

---

## 📁 Project Structure

```
/backend
├── controllers/
├── models/
├── public/     # track layouts, flags, covers
├── routes/
├── services/   # db, auth, socket.io
└── uploads/    # user-uploaded profile images

/frontend
├── public/
└── src/
    ├── components/
    ├── constants/
    ├── services/ 
    └── styles/
```

---

## ⚙️ Local Setup

Clone the repo:

```bash
git clone https://git.nwt.fhstp.ac.at/cc241018/ss2025_ccl_cc241018.git
```

### Backend

```bash
cd backend
npm install
node app.js
```

### Frontend (in a new terminal tab)

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables

### `/backend/.env`

```env
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password
ACCESS_TOKEN_SECRET=your_secret
```

### `/frontend/.env`

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 👥 Test Users

```
Username: alice85
Password: password123

Username: bobster
Password: hunter2
```

---

## 🔎 Testing Flow

1. Log in as a user.
2. Post a lap via "+ Post" or "Post your lap".
3. Log in as another user.
4. Find the lap in Recent Submissions or Track Detail and comment on it.
5. View the leaderboard, recent submissions table or profile for lap history.

---

## 🧠 Design Decisions

- Lap posting as central feature; all other pages connect to it
- Filtering, profiles, and comments enhance user interaction
- Used video embedding via `react-player` for flexibility
- `socket.io` for real-time feedback without page refreshes
- Profile picture upload using `multer`

---

## ⚠️ Known Issues

- Lap time input must follow strict format `hh:mm:ss.fff`
- Only 4 games and 12 tracks are supported
- No automatic video validation — all laps are marked “verified” if a link is present

---

## 🧾 Licensing / Academic Info

This project was built as part of a coursework assignment for FH St. Pölten’s CCL course in SS2025.

---

## 🙋‍♂️ Author

**Name:** Alexandre Erzadeoglu  
**Student ID:** cc241018  
**Program:** Creative Computing  
**University:** FH St. Pölten
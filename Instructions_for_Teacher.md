## 🧾 Instructions for Teacher

This file must be submitted with your final project. If any of the required information is missing or incomplete, you will receive **0 points** for your development documentation — no exceptions.

---

### ▶️ 1. Setup Instructions (Copy-paste Ready)

#### How to clone your repository:
```bash
# Replace with your actual repository link
# Make sure I actually have access in Gitlab
git clone https://git.nwt.fhstp.ac.at/cc241018/ss2025_ccl_cc241018.git
```


List the exact commands needed to install and start both backend and frontend:

I recommend splitting the terminal or using two different terminals, one for backend and one for frontend, otherwise this might not work as intended. 
```bash
# Backend setup
cd backend
npm install
node app.js
```

```bash
# Frontend setup
cd frontend
npm install
npm run dev
```

Add any environment variables or `.env` file setup notes if required - here's an example:

```bash
# Environment setup (if needed)
Create a file called .env in /backend and add the following:
DB_USERNAME=cc241018
DB_PASSWORD=Ij7+Wn0+Sw1@
ACCESS_TOKEN_SECRET=99069dbc37e4cd20d28e6cf74e21ac4afb18312930989ac0f7d41227f9b9947a60e5a1a1e23f7365baf3bff9cac5ab0d2d2913667fb5169b18fffe3c6ceb769c
```

```bash
# Environment setup (if needed)
Create a file called .env in /frontend and add the following:
VITE_API_URL=http://localhost:3000/api
```

---

### 🔑 2. Credentials

#### Database Access (if applicable):
```
Host: database.atp.fhstp.ac.at
User: cc241018
Password: Ij7+Wn0+Sw1@
Database Name: cc241018
```
If you used another service (e.g., MongoDB Atlas, Airtable), include a working access link and instructions.


#### The link(s) to your instance(s):
```
Backend: 
Frontend: 
```

#### Admin Login (if you have one) - create this in your app:
```
Email: N/A
Password: N/A
```

#### Two Normal Users:
```
User 1 Username: alice85
User 1 Password: password123

User 2 Username: bobster
User 2 Password: hunter2
```

---

### 🧭 3. User Flow / Grading Instructions

Provide a clear walkthrough for testing your app - here's an example:

1. Visit the homepage at: http://localhost:5173/
2. Login as a user.
3. Try to post a new lap.
   - Press on "Post your lap" in the home page or "+ Post" in the navbar
   - Fill out the form:
     - Select a game
     - Select a track
     - Input a time in hh:mm:sss.fff format
     - Select a type
     - Fill out the remaining fields (optional)
   - Post the lap
4. Logout and log in as a second user.
5. Find the recently created lap in home under recent submissions or in the Tracks Detail page (by navigating to "Tracks" which can be found in the navbar and then select the track for which the new lap was created for) also under recent submissions (or even leaderboard if it was fast enough).
6. Open the lap and try commenting on it.

Feel free to number the steps. Be as specific as possible. This helps ensure your app is tested fairly and accurately.

---

Add any additional notes or testing considerations here:

- This app was designed for desktop and not for mobile. For best experiences use a desktop device.
- In case the token expires (after 1h), you might have to navigate to the profile page under /users/profile and then logout from there and then log back in.\
In case the profile page is not working properly either, open the dev tools, then go to Application and under Storage > Local Storage > http://localhost:5173 you should find a token. Delete this token and then try to access the profile page again.

---

Delete everything from my examples in here before you submit :)

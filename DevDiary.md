# Daily Dev Diary

## Day Nr. 1 - [06/06/2025]

- ✅ What I worked on today:

N/A

- 💡 Biggest learning:

N/A

- ❌ Biggest mistake/blocker:

N/A

- 📌 Notes for tomorrow:

Start designing the mockup.


## Day Nr. 2 - [07/06/2025]

- ✅ What I worked on today:

Started designing my mockup. Introduced colour and proper text to my mockups.

- 💡 Biggest learning:

Taking a wireframe and adding colour and text to it, is the most fun part. Can see the biggest visual differences.

- ❌ Biggest mistake/blocker:

Finding the right colour theme for my design.

- 📌 Notes for tomorrow:

Start adding more tracks and other elements - and replace dummy data.


## Day Nr. 3 - [08/06/2025]

- ✅ What I worked on today:

Added more tracks, text and tables to the mockup. Tried to rearrange some data elements to make it visually more appealing while keeping important information displayed.

- 💡 Biggest learning:

User Feedback is more important than I thought. I asked some friends and family about some design choices, gave them A/B tests and I was surprised by their choices, even though I thought it was obvious which design was better.

- ❌ Biggest mistake/blocker:

Finding track layouts on the internet, removing background/making the background transparent and then crop it into my card so it looks similar to other track sizes and spacing.

- 📌 Notes for tomorrow:

Work on a logo and finetune the pages even further.


## Day Nr. 4 - [09/06/2025]

- ✅ What I worked on today:

Created a fitting logo, replaced some element, such as filters with other filters or removed them entirely. Added a new page to my mockup: the form page for users to post their lap times.

- 💡 Biggest learning:

Realized it was good to have a form page in my mockup, even though I didn’t include it in my wireframes. It’s easier for others to understand what the form should look like (for pitching purposes), while it also helps me creating a frontend where I don’t have to worry about the layout and styling to much, as I’d only have to look at my mockup.

- ❌ Biggest mistake/blocker:

Trying to create a logo with AI tools took me way longer than it should have.

- 📌 Notes for tomorrow:

Finish the mockup. Iterate over each page and check if everything looks fine.


## Day Nr. 5 - [10/06/2025]

- ✅ What I worked on today:

Setting up repository and basic folder structure.

Also polished, finetuned and finished the mockup. I was more precise about the spacing between elements.

- 💡 Biggest learning:

Creating a base folder structure where backend and react frontend are in the same project.

- ❌ Biggest mistake/blocker:

Finetuning the layout/structure of a page. Took me the longest time to figure out a way to display data that looks nice and also makes sense.

- 📌 Notes for tomorrow:

Set up the db with all tables and columns. Then start working on the backend, using the MVC pattern. Create controllers and models and connect them to the db. Start with CRUD for tables where necessary.


## Day Nr. 6 - [11/06/2025]

- ✅ What I worked on today:

Created tables in my database for each entity. Inserted dummy data into each table. Started with backend implementation. Created models for each table and read functionality in each controller. Also created full CRUD for user table, but only in the model and not connected to the controller yet.

- 💡 Biggest learning:

How to properly set up the tables in the db. What value types to use, how to apply n:m relation into the db. Correctly assigning foreign keys.

- ❌ Biggest mistake/blocker:

Debugging properly for the backend, especially for CRUD. Almost started with the frontend to properly debug, but then Postman saved the day. Using Postman was easier than I thought/remembered and is underrated. Recommend.

- 📌 Notes for tomorrow:

Create CRUD for the remaining tables, add user register/login and connect backend with frontend. If there is time, start working on the frontend.


## Day Nr. 7 - [12/06/2025]

- ✅ What I worked on today:

Implemented CRUD for lap and comment tables as well.

Added user login and authentication, using cookies. I adjusted some routes, added apiServices in the frontend as well and connected backend with frontend using cors. Then I started implementing the Home and Tracks Page. Also added some styling for the Home Page already.

I fixed authentication later in the evening. No more cookies but auth header instead. Added all remaining pages/components and started implementing them all, except for TrackDetail and LapDetail pages. Worked on frontend routing and included protected routing. Added a profile functionality to fetch user data depending on the logged in user, instead of fetching the id from the url.

- 💡 Biggest learning:

I need cors so backend and frontend can talk to each other, since they run on different ports.

- ❌ Biggest mistake/blocker:

I used cookies in the backend and tokens in the frontend for user authentication. But they don’t work together, so I had to decide for one. I decided on tokens.

- 📌 Notes for tomorrow:

Implement basic LapDetail page so users can comment on it using websocket.


## Day Nr. 8 - [13/06/2025]

- ✅ What I worked on today:

Started with a basic implementation of LapDetail page and added socket.io for real-time comment posts. Also slightly adjusted routing after logging in, so user proceeds to where they wanted to before they logged in, instead of redirect them to the index page

Later, I also added edit and delete functionality to the comments; had to readjust comment controller and model for that. Additionally, added apiServices, implemented a register page and added flag images after expanding the track table in the database with additional columns.

- 💡 Biggest learning:

The use of socket.io was new to me. Now I understand better how to create real-time comments, without users having to refresh the page to see the changes.

How to navigate users to the intended page, even when interrupted by the login screen. For example, user wants to look at the track details → login pops up → user logs in → navigate to track details page instead of simply redirecting back to the index page after logging in.

- ❌ Biggest mistake/blocker:

Socket.io took me by far the longest amount of time. There were many struggles involved when I tried to make it work, such as actually inserting the comments into the db, making them visible and making them visible without having to refresh the page.

- 📌 Notes for tomorrow:

Work on PostLapForm Page, so users can also submit video links and then display these videos.


## Day Nr. 9 - [14/06/2025]

- ✅ What I worked on today:

Worked on lap posts mainly. Laps can now be posted and edited. Installed react-play to embed videos by URL in the lap detail page. Comments can now also be edited and deleted and are sorted by newest to oldest.

- 💡 Biggest learning:

How to embed video URLs into my app.

- ❌ Biggest mistake/blocker:

Embedding videos. I tried to do it with iframe at first but turned out, that users would have to submit embedded video links in order for it to work. For more flexibility and easier video submissions, I found react-play which allows you to also submit ‘watch’ video links that parse them into an embed link automatically. That way users, can simply copy a youtube link for example and submit it without it having to be an embed video link already.

- 📌 Notes for tomorrow:

Add delete functionality to posted lap and format times for lap time input, so user only has to type mm:ss.fff instead of hh:mm:sss.fff, as hh are always going to be 00. Also format time for comments, so only dates and hh:mm are visible. Then start working on the track detail page.


## Day Nr. 10 - [15/06/2025]

- ✅ What I worked on today:

Added TrackDetail page and worked on the Post Lap Form submission. Added the delete functionality for it and user can now choose between default and custom setup. Also added a most recent laps and leaderboard for Track Detail page, though not finished yet.

Later that day I formated created_time by using the date-fns library, so users can see the time passed from when it was posted. Also, continued to work on the TrackDetail page, added more data, such as Leaderboard and Recent Laps. Implemented Recent Laps also for Profile and Home page, but not styled/structured properly yet.

- 💡 Biggest learning:

How to retrieve data from a junction table for the Track Detail Page.
Also, how to transform the created_at timestamp into a human-readable “posted x hours/mins/… ago”.

- ❌ Biggest mistake/blocker:

I tried to format lap time input so the user can omit the hours and only has to type mm.ss.fff instead. Also tried to perhaps make it auto-formatted, so they only have to type the numbers and not worry about the punctuation, as this is a common error, despite having a placeholder text. However, I was unable to implement any of these and decided to move on with other functionalities.

Other than that, the biggest blocker of today was to figure out how to properly fetch the leaderboard and recent submissions data into one state.

- 📌 Notes for tomorrow:

Improve the profile page by adding an edit and delete functionality to it. Then bring some structure into the data, especially leaderboard and recent submissions.


## Day Nr. 11 - [16/06/2025]

- ✅ What I worked on today:

Today I added an edit and delete functionality for the Profile Page. Also implemented protection against unauthorized lap edits, so only user who posted the lap can edit them.
Afterwards, I added tables/structure for the data in Home, Profile, LapDetails and TrackDetails.
Then I started with some styling.

Later that day I added additional data for the homepage feed, the featured track and featured driver/lap. Then worked on more styling, mainly for the tables and the newly added featured cards.

Even later that same day, in the late evening, I added more styling to Home, Tracks and PostLapForm page.

- 💡 Biggest learning:

My biggest learning for today was the protection against unauthorized edits. Despite it being actually a simple solution, its effective and not something I thought of straight away.

- ❌ Biggest mistake/blocker:

It was quite a productive day and there wasn’t much that blocked me from progressing. But if I had to choose, I’d say the protection against unauthorized edits, as well as fetching the necessary data for the home page feed took me overall the longest.

- 📌 Notes for tomorrow:

Make the dropdowns work and also implement a search functionality. Maybe try to implement user image uploads for profile pictures and continue working on styling.


## Day Nr. 12 - [17/06/2025]

- ✅ What I worked on today:

Started the day with some more styling for PostLapForm and Profile. Then I implemented image upload in the profile edit form using multer. Users can now edit their profile to upload a profile picture.
Additionally, I implemented a search functionality for tracks and also dropdown filters for tracks and track details pages.

- 💡 Biggest learning:

I never used multer or worked with user uploaded files so far, so implementing this was an achievement.
The search and dropdown filters were also part of the learning for the day. Even though I had a rough idea how to do it and we even implemented a search in one of the FWoC lessons, I was still unsure about the details. So making them work, was also a win for me.

- ❌ Biggest mistake/blocker:

By far the biggest blocker of today was the images upload with multer. It took me a lot tries, debugging and AI for this one. After about 2 hours I managed to get it to work.

- 📌 Notes for tomorrow:

Now that I have implemented all the functionalities I had planned, I can start polishing the design of the app. That means a lot of CSS.


## Day Nr. 13 - [18/06/2025]

- ✅ What I worked on today:

I kept working on styling. No new functionality added, since I’m done with that. I added styling to home, tracks and lap details page.

- 💡 Biggest learning:

Nothing, I already had an idea how to achieve what I had planned and I did it without a struggle.

- ❌ Biggest mistake/blocker:

It was about finetuning already, so it took a while to find the right values, like for width and height of an element for example. But nothing I didn’t know how to handle.

- 📌 Notes for tomorrow:

Finish the styling for the remaining pages and then host it on campus cloud.


## Day Nr. 14 - [19/06/2025]

- ✅ What I worked on today:

Today I finalized the styling and fixed a few bugs, such as resolving the id of an updated lap, so the user gets redirected to the right url afterwards.

Once I was finished with the styling, I went onto my laptop to see if the styling is somewhat maintained. Overall it wasn’t too bad but there was definitely more style finetuning needed (for laptop). While I was at it, I also added a default avatar for users.

Once I was done with the styling, I adjusted some settings, mainly replacing [localhost](http://localhost) with the cc url, for me to able to host the project on cc.

- 💡 Biggest learning:

Finetuning the stylings on the last day is stressful and took longer than expected. I’m aware that we still have a week to finish the project, but I wanted to get this done before the presentation day.

- ❌ Biggest mistake/blocker:

Campus Cloud. I should have tried to host it once I was done with all the functionalities and when only styling was missing. I could have simply added the styling afterwards without having to worry about getting the hosting to work. Because I started so late with it, I had to stay awake late into the night until it worked.

(Also anchoring the footer to the bottom of the page, even when the content is small, took me way too long)

- 📌 Notes for tomorrow:

Enjoy the day :)


## Final Personal Reflection

🌟 What worked well for you during the CCL?

I think the whole project went well. There weren’t many struggles that blocked me from progressing for too long. But I still had to invest a lot of time into it because I had so many things planned, which I managed to get them to work in the end!

🧩 What were your biggest challenges or struggles?

The limited time I’d say. Despite having a little over 2 weeks time, I spent most of my time working on the project. I’d come into the FH at 8:50, leave around 2 pm and then at home I kept working until close to midnight. I could have made things easier by reducing functionalities and only focus on the core ones, but that wouldn’t have satisfied me.

🔍 What did you manage to understand better during these two weeks?

I better understood how frontend and backend work together. How I can retrieve data from the backend, put it into one state in the frontend, and then accessing the needed data from that state to display it in the frontend. I already had a rough understanding how these things work, but due to intensively working with them throughout these 2 weeks, I refined my understanding.

Also, the authentication is something that I understand better now as well. Not only do I now get how to authenticate a user, but also how to protect the user from other users. So that other users aren’t able to simply change the id in the url during profile editing and then overwrite or delete the data of the changed id, for example.

🕳️ What do you still struggle with?

Cleaning up the code. In some files, there is a lot of messy code. Some parts are never used, some are redundant, some are a bit confusing and proper documentation/commenting is missing.
I’m worried that I would accidentally delete code, that was actually doing something. So I would have to test a lot while cleaning up.
I’m aware that this part is optional, but I have high expectations of myself and therefore want to deliver higher code quality than what I have now (after presentations, before cleanup).

🚀 Looking back to the start of the semester: Did you think you’d be able to build the app you delivered? Why or why not?

No, I didn’t think I would be able to. Throughout the semester I struggled to understand what we were doing during the lessons. I thought this CCL was going to be more difficult than last and I wasn’t sure if I could overcome it. But once we started working on our own projects and especially after the code reviews I was a lot more confident. I was sure I can make it, I was only unsure about how much I would actually be able to manage time-wise. This also gave me confidence while creating the mockup. I already knew how I would implement most of the things I designed, but even then, I learned a lot during the CCL.
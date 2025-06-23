const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const socket = require('./services/socket');
const io = socket.init(server); // initializes and attaches socket.io
const port = process.env.PORT || 3000;

const db = require('./services/database');
// const ws = require('./services/websockets');

const path = require("path");
//
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "ejs");

const cors = require('cors');
app.use(cors({
    // origin: 'http://localhost:5173',
    origin: 'https://cc241018-10785.node.fhstp.cc',
    credentials: true
}))


app.use(express.static(path.join(__dirname, "public")));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// app.use(express.static('public'));
// app.use('/images', express.static('public/images'));

const cookieParser = require("cookie-parser");
app.use(cookieParser());

const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: true}));

const indexRouter = require("./routes/index");
const userRouter = require("./routes/user");
const trackRouter = require("./routes/track");
const lapRouter = require("./routes/lap");
const commentRouter = require("./routes/comment");

// app.use("/", indexRouter);
// app.use("/users", userRouter);
// app.use("/tracks", trackRouter);
// app.use("/laps", lapRouter);
// app.use("/", commentRouter);

app.use("/api", indexRouter);
app.use("/api/users", userRouter);
app.use("/api/tracks", trackRouter);
app.use("/api/laps", lapRouter);
app.use("/api", commentRouter);

// function errorHandler(error, req, res, next) {
//     res.render("error", {error: error})
// }

// app.use(errorHandler);

// app.listen(port, () => {
//     console.log(`Example app listening at http://localhost:${port}`);
// });

// app.use(express.static(path.join(__dirname, '../frontend/dist')))
//
// app.use((req, res) => {
//     res.sendFile(path.join(__dirname, "../frontend/dist", "index.html"))
// })

server.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

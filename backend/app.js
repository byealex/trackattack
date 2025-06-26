const express = require('express');
const http = require('http');
const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 3000;

const socket = require('./services/socket');
const io = socket.init(server); // initializes and attaches socket.io

const path = require("path");
const cors = require('cors');
const bodyParser = require('body-parser');

// Middleware
app.use(cors({
    // origin: 'http://localhost:5173',
    origin: 'https://cc241018-10785.node.fhstp.cc',
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, "public")));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routers
const indexRouter = require("./routes/index");
const userRouter = require("./routes/user");
const trackRouter = require("./routes/track");
const lapRouter = require("./routes/lap");
const commentRouter = require("./routes/comment");

app.use("/api", indexRouter);
app.use("/api/users", userRouter);
app.use("/api/tracks", trackRouter);
app.use("/api/laps", lapRouter);
app.use("/api", commentRouter);

// Start server
server.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});

const express = require("express"); // Import express
const connectDB = require("./config/db");
const { requestLogger, errorLogger } = require('./middlewares/logger');
const cors = require("cors");
require("dotenv").config();
const apiRouter = require('./routes/apiRouter');
const http = require('http');

// Configuring Server
const app = express(); // Initialize an Express application
const server = http.createServer(app);  // Create an HTTP server with Express

connectDB();

// Middleware
app.use(express.json());

  
  app.use(cors({
    origin: '*',
    credentials: true,  // Allow credentials (cookies)
  }));
app.use(requestLogger);

app.use("/api", apiRouter);

app.get("/",(req,res) => {
    res.send("Welcome to the Movie Streaming API!");
});
app.use(errorLogger);

// Listening to the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

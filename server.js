const express = require("express");
const http = require("http");
const path = require("path");
const socketIo = require("socket.io");

const port = 9000;
const app = express();
const server = http.createServer(app);

//serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));

// Setup the websocket.
const io = socketIo(server);

io.on("connection", function(socket) {
    // When a connection is received, emit a "confirm
    // connection" event to the client.
    socket.emit("confirm connection", "Connected...");
    socket.on("request", function(msg) {
        // When a message is received from a client, log it
        // on the console and emit a response.
        console.log("Received: " + msg);
        socket.emit("response", "Hello from the server");
    });

    //exercise 2 handler
    socket.on("send message", function(msg){
        socket.broadcast.emit("receive message", msg);
    })
});

server.listen(port, () => {
    console.log("Listening on " + port);
});

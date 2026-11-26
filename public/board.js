$(function () {
    // Connect to the websocket
    const socket = io("http://localhost:9000");

    // Message received from another client
    socket.on("receive message", function (msg) {
        $("#board").append($("<p>").addClass("message").text(msg));
    });

    // Send button clicked
    $("#send").on("click", function () {
        const msg = $("#msg").val();

        // Emit through the socket
        socket.emit("send message", msg);

        // Show own message on the board
        $("#board").append($("<p>").addClass("message sent").text(msg));

        // Clear the input
        $("#msg").val("");
    });
});
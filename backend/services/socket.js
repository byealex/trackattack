let io = null;

module.exports = {
    //  // Initialize socket.io with CORS configuration
    init: (server) => {
        io = require('socket.io')(server, {
            cors: {
                origin: 'https://cc241018-10773.node.fhstp.cc',
                methods: ['GET', 'POST', 'PUT', 'DELETE']
            }
        });

        // Handle client connection
        io.on('connection', (socket) => {
            console.log('Client connected via WebSocket');

            socket.on('disconnect', () => {
                console.log('Client disconnected');
            });
        });

        return io; // Return the initialized socket instance
    },

    // Exposes the initialized socket.io instance to other files
    getIO: () => {
        if (!io) {
            throw new Error('Socket.io not initialized!');
        }
        return io;
    }
};

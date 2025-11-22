const http = require("http");
const app = require("./app");

const PORT = 3002;

// Create HTTP server
const server = http.createServer(app);

// Start server
server.listen(PORT, () => {
  console.log(`User Service is running on port ${PORT}`);
});

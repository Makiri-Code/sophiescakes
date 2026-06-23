const http = require("http");
const app = require("./app");
require("dotenv").config("../.env");

const { connectToMongo } = require("./services/mongo");

const server = http.createServer(app);

const PORT = process.env.PORT || 8000;

async function startServer() {
  await connectToMongo();

  server.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`);
  });
}

startServer();

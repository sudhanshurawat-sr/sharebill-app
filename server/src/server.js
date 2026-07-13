import dotenv from "dotenv";
dotenv.config();

import http from "http";
import app from "./app.js";
import { Server } from "socket.io";
import { connectDB } from "./config/db.config.js";
import { socketConfig } from "./config/socket.config.js";
import { socketService } from "./services/socket.service.js";
import { registerNotificationHandlers } from "./sockets/notification.socket.js";
import { registerExpenseHandlers } from "./sockets/expense.socket.js";

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, socketConfig);

socketService.init(io);

io.on("connection", (socket) => {
  console.log(`Socket client connectied: ${socket.id}`);

  registerNotificationHandlers(io, socket);
  registerExpenseHandlers(io, socket);

  socket.on("disconnect", () => {
    console.log(`Socket client disconnected: ${socket.id}`);
  });
});

const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      console.log(`Server is listen on port : ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed", error.message);
  }
};
startServer();

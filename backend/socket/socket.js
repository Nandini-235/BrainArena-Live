let io;

export const initSocket = async (server) => {
  io = new (await import("socket.io")).Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);

    socket.on("joinQuiz", (quizId) => {
      socket.join(quizId);
      console.log(`Joined quiz room: ${quizId}`);
    });

    socket.on("startQuiz", ({ quizId, duration }) => {
      io.to(quizId).emit("quizStarted", {
        quizId,
        duration,
        startTime: Date.now(),
      });
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });
  });
};

export const getIO = () => io;

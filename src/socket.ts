import { io, Socket } from "socket.io-client";

export const socket: Socket = io(import.meta.env.VITE_API_URL!, {
  autoConnect: false,
});

// export const socket: Socket = io("http://localhost:3000", {
//   autoConnect: false,
// });

import express from "express";
import "dotenv/config";
import cors from "cors";
import http from "http";
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import {Server} from "socket.io";

//create express app and http server
const app = express();
const server = http.createServer(app) //socket io supports this

//initialize socket.io server
export const io = new Server(server, {
    cors: {origin: "*"}
})

//store online users
export const userSocketMap = {}; //{userId: socketID}

//Socket.io connection handler
io.on("connection" , (socket)=>{
    const userId = socket.handshake.query.userId;
    console.log("User Connected" , userId);

    if(userId) userSocketMap[userId] = socket.id;

    //Emit online users to all connected clients
    io.emit("getOnlineUsers" , Object.keys(userSocketMap));

    socket.on("disconnect", ()=>{
        console.log("User Disconnected" , userId);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
})



//Middleware setup
app.use(express.json({limit: "4mb"})); //upload the images upto 4mb
app.use(cors()); //it allows all the urls to connect with backend

//routes
app.use("/api/status", (req,res)=>res.send("Server is live"));
app.use("/api/user", userRouter);
app.use("/api/messages", messageRouter);

//Connnect to mongo db
await connectDB(); 

if(process.env.NODE_ENV !== "production"){
    const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=> console.log("Server is running on PORT:" + PORT));
}

//export server for vercel
export default server;



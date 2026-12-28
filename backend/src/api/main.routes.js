import express from "express"; // import express module

//import chatRpouter
import chatRouter from "./chat/chat.routes.js"
const mainRouter = express.Router(); //Create router

mainRouter.use("/chat", chatRouter);

export default mainRouter; // Export the router

import express from "express";
import authRoutes from "./routes/auth.routes.js";
import todosRoutes from "./routes/todos.routes.js";
import { connectDB } from "./connections/db.js";
import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

connectDB();

const app = express();


app.use(express.json());

app.use((req, res, next) => {
    console.log("Request received at: " + new Date().toISOString());
    console.log("Method: " + req.method);
    console.log("URL: " + req.url);
    next();
});

app.use((err, req, res, next) => {
    console.error("Error occurred:", err);
});

app.use('/auth', authRoutes);
app.use('/todos', todosRoutes);


app.listen(3000, ()=>{
    console.log("server is running");
});



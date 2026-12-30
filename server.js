// Tasks 1, 3, 4, 5 and 6: write your code here
import express from "express";
import bookRoutes from "./routes/bookRoutes.js";
import logger from "./middleware/logger.js";

const app= express();

app.use(express.json());
app.use(logger)
app.use(express.static("public"));


app.get("/",(req,res)=>
{
    res.send("Welcome to the Book Server!!!");
})

//book routes mounting
app.use("/books", bookRoutes);


app.listen(3000, ()=>
{
    console.log("Server listening on Port 3000")
})
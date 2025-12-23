require("dotenv").config();

const express = require("express");
const cors = require("cors");

// DB Connection
require("./config/db")

const app = express();

//Require Routes

const bookRoutes = require("./routes/bookRoutes");
const userRoutes = require("./routes/userRoutes");


// Port
const port = process.env.PORT || 5000;

// Middleware

app.use(express.json());

app.use(cors());

//Route

app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);

app.listen(port, () => {
    console.log(`Server running on Port ${port}`);
}); 
const express = require('express');
const cors = require('cors');
const contactsRouter = require('./app/routes/contact.route');
const passport = require("./app/utils/passport.config");
const authRouter = require("./app/routes/auth.route");
const ApiError = require("./app/api-error");   

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3001",
    credentials: true,
}));
app.use(express.json());
app.use(passport.initialize());
app.use("/api/contacts", contactsRouter);
app.use("/api/auth", authRouter);

app.use((req, res, next) => {
    return next(new ApiError(404, "Resource not found"));
});

app.use((error, req, res, next) => {
    return res.status(error.statusCode || 500).json({
        message: error.message || "Internal Server Error",
    });
});

app.get('/', (req, res) => {
    res.json({message: "Welcome to contact book application."});
});

module.exports = app;
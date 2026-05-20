const express = require("express");

const mongoose = require("mongoose");

const dotenv = require("dotenv");

const session = require("express-session");

const flash = require("connect-flash");

const path = require("path");

dotenv.config();

const app = express();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use(session({
    secret: "studentsecret",
    resave: false,
    saveUninitialized: true
}));

app.use(flash());

app.use((req, res, next) => {

    res.locals.success = req.flash("success");

    res.locals.error = req.flash("error");

    next();
});

const studentRoutes = require("./routes/studentRoutes");

app.use("/", studentRoutes);

app.get("/", (req, res) => {
    res.redirect("/students");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
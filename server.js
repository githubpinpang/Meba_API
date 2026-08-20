const express = require("express");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.post("/register", (req, res) => {

    console.log(req.body);

    // Save to database here if needed

    res.redirect("/delivery");
});

app.get("/delivery", (req, res) => {
    res.sendFile(path.join(__dirname, "delivery.html"));
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});

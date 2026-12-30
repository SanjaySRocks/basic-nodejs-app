const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("Server is running!");
});

app.get("/home", (req, res) => {
    res.send("This is home route");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
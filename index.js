const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello Devops! My first Docker & Github Actions App is running");
});

app.listen(PORT, () => {
  console.log("Server is running on port ${PORT}");
});

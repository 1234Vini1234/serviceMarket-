const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json('Hello World!');
});

app.listen(port, () => {
  console.log(`Service is running on http://localhost:${port}`);
});
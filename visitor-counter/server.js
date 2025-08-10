const express = require("express");
const fs = require("fs");

const app = express();

// Load counter value from file if exists
let count = 0;
if (fs.existsSync("count.txt")) {
  count = parseInt(fs.readFileSync("count.txt", "utf-8"), 10);
}

app.get("/count.svg", (req, res) => {
  count++;
  fs.writeFileSync("count.txt", count.toString());

  res.setHeader("Content-Type", "image/svg+xml");
  res.send(`
    <svg xmlns="http://www.w3.org/2000/svg" width="150" height="20">
      <text x="0" y="15" font-size="15">Visitors: ${count}</text>
    </svg>
  `);
});

// Bind to Render's provided PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Counter running on port ${PORT}`);
});

// test file for visitor-counter module server.js

const request = require("supertest");
const express = require("express");
const fs = require("fs");
const app = express();
const server = require("./server"); // Import the server module
const path = require("path");
const countFilePath = path.join(__dirname, "count.txt");
const visitorCounter = require("./visitor-counter"); // Import the visitor-counter module
const port = 3000;
const visitorCounter = new visitorCounter(countFilePath); // Create a new instance of the visitor-counter modul
// Test the visitor-counter module
describe("Visitor Counter Module", () => {
  it("should increment the count when a visitor visits", async () => {
    // Create a test route
    app.get("/test", (req, res) => {
      visitorCounter.incrementCount();
      res.send("Count incremented");
    });
    // Make a request to the test route
    const response = await request(app).get("/test");
    expect(response.text).toBe("Count incremented");
    // Check if the count file has been updated
    const count = visitorCounter.getCount();
    expect(count).toBe(1);
    // Clean up the count file
    fs.unlinkSync(countFilePath);
  });
  }); 
// Test the server
describe("Server", () => {
  it("should start the server on port 3000", async () => {
    // Start the server
    const serverInstance = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
    // Make a request to the server
    const response = await request(app).get("/count.svg");
    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toBe("image/svg+xml");
    // Check if the count has been incremented
    const count = parseInt(fs.readFileSync(countFilePath, "utf-8"), 10);
    expect(count).toBeGreaterThan(0);
    // Clean up the count file and close the server
    fs.unlinkSync(countFilePath);
    serverInstance.close();
  }
  );
});
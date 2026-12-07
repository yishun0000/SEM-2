/*
Steps
1. Write the import statement and create the express app
2. Use the router imported at root path ('/')
3. Declare the port as a variable -> 3000 or 3001
4. Start the app -> .listen (?)
*/

// 1. Write the import statement and create the express app
const express = require("express");
const router = require("./routes/route");
const app = express();

// 2. Use the router imported at root path ('/')
app.use("/", router);

// 3. Declare the port as a variable -> 3000 or 3001
const port = 3000;

// 4. Start the app -> .listen (?)
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

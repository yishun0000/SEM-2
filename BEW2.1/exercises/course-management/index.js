const express = require("express");
const mongoose = require("mongoose");
const instructor_routes = require("./routes/instructor_routes");

const app = express();
const PORT = 3000;

app.use("/instructor", instructor_routes);

// app.post("/instructor", (req, res) => {
//     console.log(req.body)
//     res.json(req.body)
// })

mongoose
  .connect(
    "mongodb+srv://yishunnigel26n_db_user:gsVsmXl16Rh3NTwg@b-19-shun.e5yoaxr.mongodb.net/course-management",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, async () => {
      console.log(`Server is listening at http://localhost:${PORT}`);
    });
  })
  .catch((e) => console.log(e));

const express = require("express");
const mongoose = require("mongoose");

const showRoutes = require("./routes/shows_routes");

const app = express();
const PORT = 3000;

app.use("/shows", showRoutes);
mongoose
  .connect(
    "mongodb+srv://yishunnigel26n_db_user:gsVsmXl16Rh3NTwg@b-19-shun.e5yoaxr.mongodb.net/netflix",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Server is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));

// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/auth", require("./routes/auth.routes"));
// app.use("/api/profile", require("./routes/profile.routes"));

// module.exports = app;
const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

module.exports = app;

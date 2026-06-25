require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB =
  require("./config/db");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(
  "/api/users",
  require("./routes/userRoutes")
);

app.use(
  "/api/books",
  require("./routes/bookRoutes")
);

app.use(
  "/api/issues",
  require("./routes/issueRoutes")
);

app.use(
  "/api/members",
  require("./routes/memberRoutes")
);

app.get("/", (req, res) => {
  res.send("Library API Running");
});

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});
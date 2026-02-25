require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const contactRouter = require("./route/contactRoute");

const app = express();

/* ======================
   MIDDLEWARE
====================== */

// JSON parser
app.use(express.json());

// ✅ Proper CORS config
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// ✅ Handle preflight explicitly
app.options("*", cors());

/* ======================
   ROUTES
====================== */

app.use("/", contactRouter);

/* ======================
   PRODUCTION
====================== */

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "client", "build")));

  app.get("*", (req, res) => {
    res.sendFile(
      path.join(__dirname, "client", "build", "index.html")
    );
  });
}

/* ======================
   SERVER
====================== */

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server listening on port ${PORT} only`);
});
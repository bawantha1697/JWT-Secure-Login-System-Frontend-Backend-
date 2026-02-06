const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = 5000;

/* =====================
   MIDDLEWARE
===================== */
app.use(cors());
app.use(express.json());

/* =====================
   TEMP USER (DB naththi nisa)
===================== */
const USER = {
  id: 1,
  username: "admin",
  password: "1234"
};

/* =====================
   JWT SECRET
===================== */
const JWT_SECRET = "mysecretkey";

/* =====================
   TEST ROUTE
===================== */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* =====================
   LOGIN ROUTE
===================== */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username !== USER.username || password !== USER.password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: USER.id, username: USER.username },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token
  });
});

/* =====================
   JWT VERIFY MIDDLEWARE
===================== */
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(403).json({ message: "Token missing" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }

    req.user = user;
    next();
  });
}

/* =====================
   PROTECTED ROUTE
===================== */
app.get("/profile", verifyToken, (req, res) => {
  res.json({
    message: "Protected data accessed",
    user: req.user
  });
});

/* =====================
   START SERVER
===================== */
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

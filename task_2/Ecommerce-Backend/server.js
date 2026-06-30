const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const usersFile = path.join(__dirname, "users.json");
const ordersFile = path.join(__dirname, "orders.json");

// Load Users
let users = [];
if (fs.existsSync(usersFile)) {
  try {
    users = JSON.parse(fs.readFileSync(usersFile, "utf8"));
  } catch {
    users = [];
  }
}

// Load Orders
let orders = [];
if (fs.existsSync(ordersFile)) {
  try {
    orders = JSON.parse(fs.readFileSync(ordersFile, "utf8"));
  } catch {
    orders = [];
  }
}

// Home Route
app.get("/", (req, res) => {
  res.send("Ecommerce Backend Running");
});

// Register
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = users.find(
    (user) => user.email === email
  );

  if (existingUser) {
    return res.json({
      success: false,
      message: "Email Already Registered"
    });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password
  };

  users.push(newUser);

  fs.writeFileSync(
    usersFile,
    JSON.stringify(users, null, 2)
  );

  res.json({
    success: true,
    message: "User Registered Successfully"
  });
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) =>
      u.email === email &&
      u.password === password
  );

  if (user) {
    res.json({
      success: true,
      message: "Login Successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } else {
    res.json({
      success: false,
      message: "Invalid Credentials"
    });
  }
});

// Place Order
app.post("/order", (req, res) => {
  const order = {
    id: Date.now(),
    ...req.body
  };

  orders.push(order);

  fs.writeFileSync(
    ordersFile,
    JSON.stringify(orders, null, 2)
  );

  res.json({
    success: true,
    message: "Order Placed Successfully"
  });
});

// Get Users
app.get("/users", (req, res) => {
  res.json(users);
});

// Get Orders
app.get("/orders", (req, res) => {
  res.json(orders);
});

app.listen(5000, () => {
  console.log("🚀 Server Running On Port 5000");
});
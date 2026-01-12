const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
require("dotenv").config();

exports.register = (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Step 1: Check if email already exists
  User.findByEmail(email, (err, users) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (users.length > 0) {
      return res.status(409).json({ message: "Your email ID is already registered" });
    }

    // Step 2: Hash password and create new user
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
        console.error("Error in bcrypt.hash:", err);
        return res.status(500).json({ message: "Error hashing password" });
      }

      User.create(name, email, hashedPassword, role || "customer", (err, result) => {
        if (err) {
          console.error("DB Error:", err);
          return res.status(500).json({ message: "Database error" });
        }

        res.status(201).json({ message: "User registration successful" });
      });
    });
  });
};



exports.login = (req, res) => {
    const { email, password } = req.body;
  
    User.findByEmail(email, (error, results) => {
      if (error || results.length === 0) return res.status(401).json({ message: "Invalid email or password" });
  
      const user = results[0];
  
      // Compare Password
      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err || !isMatch) return res.status(401).json({ message: "Invalid email or password" });
  
        // Generate JWT Token
        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  
        res.json({ message: "Login successful", token });
      });
    });
  };
  
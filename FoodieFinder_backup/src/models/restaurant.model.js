const db = require("../config/db");

const Restaurant = {
  getAll: (callback) => {
    db.query("SELECT * FROM restaurants", callback);
  },

  getById: (id, callback) => {
    db.query("SELECT * FROM restaurants WHERE id = ?", [id], callback);
  },

  create: (name, address, city, cuisine, rating, callback) => {
    db.query(
      "INSERT INTO restaurants (name, address, city, cuisine, rating) VALUES (?, ?, ?, ?, ?)",
      [name, address, city, cuisine, rating],
      callback
    );
  },
};

module.exports = Restaurant;

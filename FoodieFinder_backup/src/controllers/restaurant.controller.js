const Restaurant = require("../models/restaurant.model");

// ✅ Get All Restaurants
exports.getRestaurants = (req, res) => {
  Restaurant.getAll((error, results) => {
    if (error) return res.status(500).json({ message: "Error fetching restaurants" });

    res.json(results);
  });
};

// ✅ Get Restaurant by ID
exports.getRestaurantById = (req, res) => {
  const { id } = req.params;
  Restaurant.getById(id, (error, results) => {
    if (error || results.length === 0) return res.status(404).json({ message: "Restaurant not found" });

    res.json(results[0]);
  });
};

// ✅ Add a New Restaurant
exports.addRestaurant = (req, res) => {
  const { name, address, city, cuisine, rating } = req.body;
  
  if (!name || !address || !city || !cuisine) {
    return res.status(400).json({ message: "All fields are required" });
  }

  Restaurant.create(name, address, city, cuisine, rating || 0, (error, result) => {
    if (error) return res.status(500).json({ message: "Error adding restaurant" });

    res.status(201).json({ message: "Restaurant added successfully" });
  });
};

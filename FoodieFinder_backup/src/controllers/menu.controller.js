const MenuItem = require("../models/menu.model");

// Get all menu items of a restaurant
exports.getMenuByRestaurant = (req, res) => {
    const { restaurantId } = req.params;
    MenuItem.getAllByRestaurant(restaurantId, (error, results) => {
        if(error)
            return  res.status(500).json({message: "Error fetching menu items"});
        res.json(results);
    });
};

// Get a single menu item
exports.getMenuItemById = (req, res) => {
    const { id } = req.params;
    MenuItem.getById(id, (error, results) => {
        if(error || results.length === 0)
            return res.status(404).json({message:"Menu items not Found"});
        res.json(results[0]);
    });
};

// Add a New Menu Item
exports.addMenuItem = (req, res) => {
    const { restaurantId, name, description, price, category } = req.params;
        
        if(!restaurantId || !name || !price){
            return res.status(400).json({message:"Restaurants ID, name, and Price are require"});
        }

    MenuItem.create(restaurantId, name, description, price, category, (error, results) => {
        if(error)
            return res.status(500).json({message:"Error adding menu item"});
        res.status(201).json({message:"Menu item added successfully"});
    });
};

// Delete a Menu Item
exports.deleteMenuItem = (req, res) => {
    const { id } = req.params;

    MenuItem.delete(id, (error, results) => {
        if(error)
            return res.status(500).json({message:"Error deleting menu items"});
        res.json({message:"Menu item deleted successfully"});
    });
};
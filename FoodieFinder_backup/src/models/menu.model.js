const db = require("../config/db");
const { getById } = require("./restaurant.model");

const MenuItem = {
    getAllByRestaurant: (restaurantId, callback) => {
            db.query("Select * from menu_items WHERE restaurant_id = ?", [restaurantId], callback);

    },

    getById: (id, callback) => {
        db.query("Select * from menu_items WHERE id = ?", [id], callback);
    },

    create: (restaurantId, name, description, price, category, callback) => {
        db.query(
            "INSERT INTO menu_items (restaurant_id, name, description, price, category) VALUES (?, ?, ?, ?, ?)",
            [restaurantId, name, description, price, category],
            callback
          );
    },

    delete: (id, callback) => {
        db.query("DELETE from menu_items WHERE id = ?", [id], callback);
    },
};

module.exports = MenuItem;
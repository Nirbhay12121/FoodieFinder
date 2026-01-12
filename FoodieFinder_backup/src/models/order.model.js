const db = require("../config/db");
const Restaurant = require("./restaurant.model");

const Order = {
    create: (userId, restaurantId, totalAmount, callback ) => {
        db.query("insert into orders (userId, restaurantId, totalAmount) values (?, ?, ?)", [userId, restaurantId, totalAmount],callback)
    },

    addOrderItem: (orderId, menuItemId, quantity, price, callback) => {
        db.query("insert into order_items (order_id, menu_item_id, quantity, price) values (?, ?, ?, ?)", [orderId, menuItemId, quantity, price], callback);
    },

    getUserOrders: (orderId, callback) => {
        db.query("select * from orders where user_id = ?", [orderId], callback);
    },

    updateOrderStatus: (orderId, status, callback) => {
        db.query("update orders set status = ? where id = ?", [orderId, status], callback);
    },

};

module.exports = Order;
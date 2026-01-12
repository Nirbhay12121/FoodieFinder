const Order = require('../models/order.model');

exports.placeOrder = (req, res) => {
    const {userId, restaurantId, items} = req.body;

    if(!userId || !restaurantId || !items || !items.length === 0) {
        return res.status(400).json({message: "Invalid order data"});
    }

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    Order.create(userId, restaurantId, totalAmount, (error, result) => {
        if(error){
            return res.status(500).json({message: "Order placement failed"});
        }

        const orderId = result.insertId;

        items.forEach((item) => {
            Order.addOrderItem(orderId, item.menuItemId, item.quantity, item.price, (err) => {
                    if(err){
                        return res.status(500).json({message: "Error adding order items"});
                    }
            });
        });

        res.status(201).json({message: "Order placed successfully", orderId});
    });

}

exports.getUserOrders = (req, res) => {
    const {userId} = req.params;
    Order.getUserOrders(userId, (error, results) => {
        if(error){
            return res.status(500).json({message:" Error fetching orders"})
        }

        res.json(results);
    });
}


exports.updateOrderStatus = (req, res) => {
    const {orderId} = req.params;
    const {status} = req.body;

    Order.updateOrderStatus(orderId, status, (error) => {
        if(error){
            return res.status(500).json({message:" Error updating order status"});
        }

        res.json({message:"Order status updating successfully"});
    });
}
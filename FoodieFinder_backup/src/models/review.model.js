const db = require("../config/db")


const Review = {
    addReview: (userId, restaurantId, rating, comment, callback) => {
        const query = "INSERT INTO reviews (user_id, restaurant_id, rating, comment) VALUES (?, ?, ?, ?)";
        db.query(query, [userId, restaurantId, rating, comment], callback);
    },

    getReviewByRestaurant: (restaurantId, callback) => {
        const query = `
            SELECT r.id, r.rating, r.comment, r.created_at, u.name AS user_name 
            FROM reviews r
            JOIN users u ON r.user_id = u.id
            WHERE r.restaurant_id = ?
            ORDER BY r.created_at DESC
        `;
        db.query(query, [restaurantId], callback);
    },
};

module.exports = Review;
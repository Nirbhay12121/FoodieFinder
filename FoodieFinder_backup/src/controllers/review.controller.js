const Review = require('../models/review.model')

exports.addReview = (req, res) => {
    const {userId, restaurantId, rating, comment} = req.body;

    if(!userId || !restaurantId || !rating){
        return res.statue(400).json({message: "Invalid review data"});
    }

    if(rating < 1 || rating > 5){
        return res.status(400).json({message: "Rating must be between 1 to 5"});
    }

    Review.addReview(userId, restaurantId, rating, comment, (error, result) => {
        if(error){
            return res.status(500).json({message: "Error adding review"});
        }

        res.status(201).json({message: "Review adding successfuly"})
        
    });
}

exports.getReview = (req, res) => {
    const {restaurantId} = req.params;

    Review.getReviewByRestaurant(restaurantId, (error, result) => {
        if(error){
            return res.status(500).json({message: "Error fetching review"});
        }

        res.json(result);
    });
}
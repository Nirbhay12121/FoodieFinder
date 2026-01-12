import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../services/api";

function Reviews() {
  const { restaurantId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  useEffect(() => {
    api.get(`/restaurants/${restaurantId}/reviews`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.error("Error fetching reviews", err));
  }, [restaurantId]);

  const submitReview = async () => {
    try {
      await api.post(`/restaurants/${restaurantId}/reviews`, {
        userId: localStorage.getItem("userId"),
        rating,
        comment,
      });
      alert("Review submitted!");
      setReviews([...reviews, { rating, comment }]);
    } catch (error) {
      console.error("Review submission failed", error.response.data);
    }
  };

  return (
    <div>
      <h2>Reviews</h2>
      {reviews.map((review, index) => (
        <div key={index}>
          <p>⭐ {review.rating}/5</p>
          <p>{review.comment}</p>
        </div>
      ))}
      <h3>Leave a Review</h3>
      <input type="number" min="1" max="5" placeholder="Rating" onChange={(e) => setRating(e.target.value)} />
      <textarea placeholder="Comment" onChange={(e) => setComment(e.target.value)} />
      <button onClick={submitReview}>Submit</button>
    </div>
  );
}

export default Reviews;

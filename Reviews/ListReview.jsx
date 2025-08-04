import React from "react";
import StarRatings from "react-star-ratings";
function ListReview({ reviews })
{
    return(
        <>
        <div class="reviews w-75">
      <h3>Other's Reviews:</h3>
      <hr />
      {reviews?.map((review)=>( <div class="review-card my-3">
        <div class="row" key={review?._id}>
          <div class="col-1">
            <img
            src={review?.user?.avatar?.url ? review.user.avatar.url : "../images/default_avatar.jpg"}

              alt="User Name"
              width="50"
              height="50"
              class="rounded-circle"
            />
          </div>
          <div class="col-11">
          <StarRatings
  rating={review?.rating}         // 👍 Correct
  starRatedColor="orange"
  numberOfStars={5}
  name="rating"
  starDimension="26px"
  starSpacing="1px"
/>
            <p class="review_user">{review.user?.name}</p>
            <p class="review_comment">{review?.comment}</p>
          </div>
        </div>
        <hr />
      </div>))}
     
     
    </div>
        </>
    )
}
export default ListReview;
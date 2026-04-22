import express from 'express'
import { listReviews, insertReview, updateReview, listReviewsByMovieId, deleteReview } from '../controllers/reviewController.js'

const reviewRouter = express.Router()

reviewRouter.get("/reviews", listReviews)
reviewRouter.get("/reviews/:movieId", listReviewsByMovieId)
reviewRouter.post("/reviews", insertReview)
reviewRouter.put("/reviews/:id", updateReview)
reviewRouter.delete("/reviews/:id", deleteReview)


export default reviewRouter;
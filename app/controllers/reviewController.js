import { movies, reviews } from '../app.js'


function listReviews(req, res) {
    return res.status(200).json(reviews)
}

// Ler todas as reviews de um filme específico
function listReviewsByMovieId(req, res) {
    const movieId = parseInt(req.params.movieId)
    const movieReviews = reviews.filter(review => review.movieId === movieId)

    try {
        if (movieReviews.length === 0) {
            return res.status(404).json({ message: "No reviews found for this movie" })
        }

        return res.status(200).json(movieReviews)
    } catch (error) {
        return res.status(500).json({ message: "An error occurred while fetching reviews" })
    }
}


function insertReview(req, res) {
    const { movieId, rating, review } = req.body
    const newReview = {
        id: reviews.length + 1,
        movieId,
        rating,
        review
    }

    try {
        if (movies[movieId - 1].id !== movieId) {
            return res.status(404).json({ message: "Movie not found" })
        }

        reviews.push(newReview)
        return res.status(201).json(newReview)
    } catch (error) {
        return res.status(404).json({ message: "Movie not found" })
    }
}


function updateReview(req, res) {
    const { movieId, rating, review } = req.body

    const id = parseInt(req.params.id)

    if (movies.find(movie => movie.id === movieId) === undefined) {
        return res.status(404).json({ message: "Movie not found" })
    }

    const newReview = {
        movieId,
        rating,
        review
    }

    reviews[id - 1] = newReview
    return res.status(200).json(newReview)
}

//Deletar reviews indesejadas 🗑️
function deleteReview(req, res) {
    const id = parseInt(req.params.id)

    try {
        // if (reviews[id - 1].id !== id) {
        //     return res.status(404).json({ message: "Review not found" })
        // }

        reviews.pop(id - 1)
        return res.status(204).send("Review deleted successfully")
    } catch (error) {
        return res.status(404).json({ message: "Review not found" })
    }

}


export { listReviews, insertReview, updateReview, deleteReview, listReviewsByMovieId }
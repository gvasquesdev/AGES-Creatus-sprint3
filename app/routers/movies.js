import express from 'express'
import { listMovies, insertMovie, updateMovie, deleteMovie } from '../controllers/movieController.js'

const movieRouter = express.Router()

movieRouter.get("/movies", listMovies)
movieRouter.post("/movies", insertMovie)
movieRouter.put("/movies/:id", updateMovie)
movieRouter.delete("/movies/:id", deleteMovie)
    

export default movieRouter;
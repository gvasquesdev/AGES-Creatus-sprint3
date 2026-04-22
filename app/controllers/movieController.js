import { movies } from '../app.js'

function listMovies(req, res) {
    return res.status(200).json(movies)
}

function insertMovie(req, res) {
    const { title, description, director, releaseYear, genre } = req.body
    const newMovie = {
        id: movies.length + 1,
        title,
        description,
        director,
        releaseYear,
        genre
    }
    movies.push(newMovie)
    return res.status(201).json(newMovie)
}


function updateMovie(req, res) {
    const { title, description, director, releaseYear, genre } = req.body
    const id = parseInt(req.params.id)

    const newMovie = {
        title,
        description,
        director,
        releaseYear,
        genre
    }

    if (movies[id-1].id !== id) {
        return res.status(404).json({ message: "Movie not found" })
    }
    
    movies[id-1] = newMovie
    return res.status(200).json(newMovie)
}

function deleteMovie(req, res) {
    const id = parseInt(req.params.id)

    movies.pop(id-1)
    return res.status(204).send("Movie deleted successfully")
}


export { listMovies, insertMovie, updateMovie, deleteMovie }
import express from 'express'
import cors from 'cors'
import movieRouter from './routers/movies.js';
import reviewRouter from './routers/reviews.js';


const app = express()
const PORT = 3000


app.use(cors());
app.use(express.json());


app.use(movieRouter)
app.use(reviewRouter)


let movies = [
    { id: 1, title: 'Project Hail Mary', description: 'Movie about space travelling', director: 'Phil Lord', releaseYear: 2026, genre: 'Sci-fi'},
]

let reviews = [
    { id: 1, movieId: 1, rating: 5, review: "Good movie, I loved that rocket scene"},
]

app.get('/', (req,res) => {
    res.send('Hello World!')
})


app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})

export { movies, reviews }


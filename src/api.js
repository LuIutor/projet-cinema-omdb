const API_KEY = 'b9d968be'; // REMPLACE PAR TA CLÉ OMDB

export async function getMovies(query, page = 1) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=${page}`);
    return res.json();
}

export async function getMovieDetails(id) {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);
    return res.json();
}
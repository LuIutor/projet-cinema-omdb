import { getMovieDetails } from './api.js';

const id = new URLSearchParams(window.location.search).get('id');

if (id) {
    getMovieDetails(id).then(movie => {
        const dateFr = movie.Released !== 'N/A' ? new Date(movie.Released).toLocaleDateString('fr-FR') : 'Inconnue';
        document.getElementById('movie-content').innerHTML = `
            <h1>${movie.Title}</h1>
            <img src="${movie.Poster}">
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>Acteurs:</strong> ${movie.Actors}</p>
            <p><strong>Résumé:</strong> ${movie.Plot}</p>
            <p><strong>Note:</strong> ⭐ ${movie.imdbRating}</p>
            <p><strong>Sortie:</strong> ${dateFr}</p>
        `;
    });
}
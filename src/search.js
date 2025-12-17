import { getMovies } from './api.js';

const input = document.getElementById('search-input');
const results = document.getElementById('results');
let timeout;

input.oninput = () => {
    clearTimeout(timeout);
    timeout = setTimeout(async () => {
        if (input.value.length > 2) {
            const data = await getMovies(input.value);
            results.innerHTML = data.Search ? data.Search.map(m => `
                <div class="card">
                    <img src="${m.Poster}">
                    <h3>${m.Title}</h3>
                    <a href="movie.html?id=${m.imdbID}">Voir</a>
                </div>
            `).join('') : '<p>Aucun film trouvé</p>';
        }
    }, 500);
};
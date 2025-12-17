import { getMovies } from './api.js';

let page = 1;
const container = document.getElementById('trending-container');
const loadMoreBtn = document.getElementById('load-more');

async function loadTrending(p) {
    // On recherche 'Avengers' par défaut pour les tendances
    const data = await getMovies('Avengers', p);
    
    if (data.Response === "True") {
        data.Search.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster'}" alt="${movie.Title}">
                <h3>${movie.Title}</h3>
                <a href="movie.html?id=${movie.imdbID}">En savoir plus</a>
            `;
            container.appendChild(card);
        });
    } else {
        console.error("Erreur API:", data.Error);
    }
}

loadMoreBtn.onclick = () => {
    page++;
    loadTrending(page);
};

// Lancement au chargement
loadTrending(page);
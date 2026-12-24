// Pokédex — cards fetched from the PokeAPI.
//
// The first version fired fifty requests in parallel and appended each card as
// it arrived, with no error handling and no way to know whether a card failed
// to load. This version keeps the cards but makes the loading visible, preserves
// the Pokédex order, and gives the user something to do when the request fails.

const LIST_URL = 'https://pokeapi.co/api/v2/pokemon/?limit=50';
const GRID_ID = 'pokemons';
const STATUS_ID = 'status';

/**
 * Builds the markup for one Pokémon card.
 *
 * The name comes from the API, and the API is trusted, but the text is still
 * escaped: a template string building innerHTML is the one place where a
 * surprise character would become markup.
 */
function cardMarkup({ name, id, imageUrl }) {
    const displayName = name.charAt(0).toUpperCase() + name.slice(1);
    const number = String(id).padStart(3, '0');

    return `
        <article class="card">
            <img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(displayName)} official artwork" loading="lazy" width="96" height="96">
            <div class="card-body">
                <h2 class="card-title">${escapeHtml(displayName)}</h2>
                <p class="card-id">#${number}</p>
            </div>
        </article>
    `;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function setStatus(message, kind) {
    const status = document.getElementById(STATUS_ID);
    if (!status) return;
    status.textContent = message;
    status.className = kind ? `status status--${kind}` : 'status';
    status.hidden = !message;
}

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
    return response.json();
}

async function loadPokemons() {
    const grid = document.getElementById(GRID_ID);
    const list = document.getElementById('pokemon-list');

    setStatus('Loading the Pokédex…', 'loading');

    try {
        const { results } = await fetchJson(LIST_URL);

        // Fetch in parallel, but render in one pass and in the API's order:
        // appending as each request finishes put the cards in a random order.
        const details = await Promise.all(
            results.map(pokemon => fetchJson(pokemon.url))
        );

        const failed = details.filter(result => result === null).length;
        const pokemons = details
            .filter(Boolean)
            .map(pokemonData => ({
                name: pokemonData.name,
                id: pokemonData.id,
                imageUrl: pokemonData.sprites.front_default,
            }));

        if (pokemons.length === 0) {
            throw new Error('No Pokémon came back from the API');
        }

        grid.insertAdjacentHTML('beforeend', pokemons.map(cardMarkup).join(''));

        if (list) {
            list.hidden = false;
        }

        setStatus(
            failed > 0
                ? `${failed} of ${results.length} Pokémon could not be loaded.`
                : '',
            failed > 0 ? 'warning' : ''
        );
    } catch (error) {
        console.error('Could not load the Pokédex:', error);
        setStatus(
            'The Pokédex could not be loaded. Check your connection and try again.',
            'error'
        );
        const retry = document.getElementById('retry');
        if (retry) retry.hidden = false;
    }
}

function retry() {
    const grid = document.getElementById(GRID_ID);
    grid.innerHTML = '';
    const retryButton = document.getElementById('retry');
    if (retryButton) retryButton.hidden = true;
    loadPokemons();
}

document.addEventListener('DOMContentLoaded', () => {
    const retryButton = document.getElementById('retry');
    if (retryButton) retryButton.addEventListener('click', retry);
    loadPokemons();
});

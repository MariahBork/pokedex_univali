const getPokemons = function () {
    // Primeiro fetch: obter lista de pokémons
    fetch('https://pokeapi.co/api/v2/pokemon/?limit=50')
        .then(response => response.json())
        .then(data => {
            const pokemonsList = data.results;
            const cards = document.getElementById('pokemons');

            // Segundo fetch: para cada pokémon, buscar detalhes individuais
            pokemonsList.forEach(pokemon => {
                fetch(pokemon.url)
                    .then(response => response.json())
                    .then(pokemonData => {
                        // Extrair dados necessários
                        const name = pokemonData.name;
                        const id = pokemonData.id;
                        const imageUrl = pokemonData.sprites.front_default;

                        // Criar card do pokémon
                        const card = document.createElement('div');
                        card.className = 'card';
                        
                        card.innerHTML = `
                            <img src="${imageUrl}" alt="${name}">
                            <div class="card-body">
                                <h2 class="card-title">${name}</h2>
                                <p class="card-id">#${id.toString().padStart(3, '0')}</p>
                            </div>
                        `;

                        cards.appendChild(card);
                    })
                    .catch(error => console.error('Erro ao buscar detalhes do pokémon:', error));
            });
        })
        .catch(error => console.error('Erro ao buscar lista de pokémons:', error));
}

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', getPokemons);
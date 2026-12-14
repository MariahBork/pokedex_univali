# Pokédex

Pokédex que lista pokémons consumindo a [PokeAPI](https://pokeapi.co/), feita em
**JavaScript puro** — sem framework, sem build, sem dependências. Basta abrir o arquivo
no navegador.

## O que faz

Ao carregar a página, o script busca a primeira lista de pokémons na API, faz uma
requisição por pokémon para pegar os detalhes e monta um card para cada um, com sprite,
nome e número formatado (`#001`, `#025`). O layout usa flexbox e os cards têm uma leve
animação ao passar o mouse.

## Como executar

Não precisa instalar nada. Clone o repositório e abra o `pokemon.html` no navegador:

```bash
git clone https://github.com/MariahBork/pokedex_univali.git
cd pokedex_univali
```

Se o navegador bloquear as requisições por causa da política de CORS ao abrir o arquivo
direto (`file://`), sirva a pasta com um servidor local:

```bash
python3 -m http.server 8000
# abra http://localhost:8000/pokemon.html
```

## Estrutura

```
pokedex_univali/
├── pokemon.html   estrutura da página
├── pokemon.css    estilos dos cards e do layout
└── pokemon.js     requisições à PokeAPI e criação dos cards
```

## Como o JavaScript funciona

O fluxo tem duas etapas de `fetch`:

1. **Lista:** `GET https://pokeapi.co/api/v2/pokemon/?limit=50` devolve apenas nomes e
   URLs, não os dados completos.
2. **Detalhes:** para cada item da lista, um segundo `fetch` na URL do pokémon traz o
   `sprites.front_default` e o `id`.

O card é criado com `document.createElement` e o conteúdo entra via `innerHTML`,
usando os dados da resposta. Cada `fetch` tem seu próprio `.catch`, então a falha de um
pokémon não derruba a lista inteira.

## O que eu aprenderia fazendo de novo

- **`Promise.all` no lugar de `forEach`.** Hoje as 50 requisições saem em paralelo sem
  controle e cada card aparece quando fica pronto, fora de ordem. Com
  `await Promise.all(...)` os cards sairiam todos juntos, na ordem da lista.
- **Tratamento de erro visível.** O erro só vai para o console; quem está usando a
  página não vê nada. Faltaria uma mensagem na tela e um botão de tentar de novo.
- **Paginação.** O limite está fixado em 50 pokémons, sem forma de carregar mais.

## Tecnologias

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

**Autora:** Mariah Bork · Ciência da Computação, Univali

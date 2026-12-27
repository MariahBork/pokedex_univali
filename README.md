# Pokédex

A Pokédex that lists pokémon from the [PokeAPI](https://pokeapi.co/), built in **vanilla
JavaScript** — no framework, no build step, no dependencies. Open the file in a browser and
it works.

## What it does

On load, the script fetches the first page of pokémon from the API, requests each one
individually for its details, and builds a card per pokémon with its sprite, name and
formatted number (`#001`, `#025`). The layout uses flexbox and the cards lift slightly on
hover.

## How to run

Nothing to install. Clone the repository and open `pokemon.html` in the browser:

```bash
git clone https://github.com/MariahBork/pokedex_univali.git
cd pokedex_univali
```

If the browser blocks the requests because of the CORS policy when opening the file
directly (`file://`), serve the folder instead:

```bash
python3 -m http.server 8000
# open http://localhost:8000/pokemon.html
```

## Structure

```
pokedex_univali/
├── pokemon.html   page structure
├── pokemon.css    card and layout styles
└── pokemon.js     PokeAPI requests and card creation
```

## How the JavaScript works

The flow takes two `fetch` steps:

1. **List:** `GET https://pokeapi.co/api/v2/pokemon/?limit=50` returns names and URLs only,
   not the full data.
2. **Details:** for each item in that list, a second `fetch` on the pokémon's URL brings
   back `sprites.front_default` and the `id`.

Each card is created with `document.createElement` and filled through `innerHTML` using the
response data. Every `fetch` has its own `.catch`, so one failed pokémon does not take down
the whole list.

## What I would do differently

- **`Promise.all` instead of `forEach`.** The 50 requests fire in parallel today without
  coordination, and each card appears when it is ready, out of order. With
  `await Promise.all(...)` the cards would appear together, in list order.
- **Visible error handling.** Errors go only to the console, so nothing tells the person on
  the page that something failed. The fix is a message on screen and a retry button.
- **Pagination.** The limit is fixed at 50 pokémon with no way to load more.

## Tech

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

**Author:** Mariah Bork · Computer Science, Univali

## Live demo

> **Open the Pokédex:** https://mariahbork.github.io/pokedex_univali/

### Search

The page loads fifty Pokémon from the PokeAPI on open. Typing in the field filters the
list already in memory — no extra request per keystroke, which would be one round trip per
letter. Clearing the field restores all fifty.

### Fixed after the original version

**Invalid list markup.** The cards were `<article>` elements placed directly inside a
`<ul>`, and a list only accepts `<li>`. It renders, but it is invalid HTML and it stops a
screen reader from counting the items. Each card is now wrapped in an `<li>`, and the
visual card stayed an `<article>` inside it.
